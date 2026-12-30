/**
 * Antigravity Bonus-Reset Watcher (Cloudflare Worker)
 *
 * Prüft per Cron Trigger (alle 10 Minuten) die Seite https://antigravityreset.com/
 * auf einen neuen außerplanmäßigen Antigravity Bonus-Reset und benachrichtigt bei
 * einer Änderung über Telegram (mit bestehenden Secrets TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID).
 *
 * State-Keys in STATE_KV (KV-Write nur bei echter Änderung):
 * - antigravity_reset:last_seen   -> JSON { id, announcedAt, updatedAt }
 * - antigravity_reset:error_state -> JSON { count, alerted, lastError, updatedAt }
 */

const SOURCE_URL = 'https://antigravityreset.com/';
const LAST_SEEN_KEY = 'antigravity_reset:last_seen';
const ERROR_STATE_KEY = 'antigravity_reset:error_state';
const MAX_CONSECUTIVE_ERRORS = 3;
const TIMEZONE = 'Europe/Berlin';
const CRON_EXPRESSION = '*/10 * * * *';
const FETCH_TIMEOUT_MS = 10_000;

function hasTelegramConfig(env) {
  return Boolean(
    String(env?.TELEGRAM_BOT_TOKEN || '').trim() &&
    String(env?.TELEGRAM_CHAT_ID || '').trim()
  );
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncateExcerpt(text, maxLen = 400) {
  const cleaned = String(text || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  return cleaned.slice(0, maxLen - 1).trimEnd() + '…';
}

export function formatBerlinTime(isoString) {
  if (!isoString) return 'unbekannt';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return String(isoString);
  try {
    return (
      new Intl.DateTimeFormat('de-DE', {
        timeZone: TIMEZONE,
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(date) + ' Uhr'
    );
  } catch {
    return date.toISOString();
  }
}

/**
 * Extrahiert ein balanciertes JSON-Array ab Position `startIdx` (Zeichen '[').
 * Unterstützt Strings und Escape-Sequenzen ohne teure Regexes.
 */
function extractBalancedJsonArray(input, startIdx) {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = startIdx; i < input.length; i++) {
    const ch = input[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === '[') {
      depth++;
    } else if (ch === ']') {
      depth--;
      if (depth === 0) {
        return input.slice(startIdx, i + 1);
      }
    }
  }
  return null;
}

/**
 * Extrahiert das `initialEvents`-Array aus dem SSR-HTML von antigravityreset.com.
 * Unterstützt sowohl escaped RSC-Payloads (`\"initialEvents\":[`) als auch direktes JSON.
 */
export function parseEventsFromHtml(html) {
  if (typeof html !== 'string' || !html) {
    throw new Error('Leere HTML-Antwort erhalten');
  }

  // 1) Schneller Pfad: escapetes vinext RSC-Payload innerhalb von .rsc.push("...")
  const escapedKey = '\\"initialEvents\\":[';
  const escapedIdx = html.indexOf(escapedKey);
  if (escapedIdx !== -1) {
    const pushPrefix = '.rsc.push("';
    const pushStart = html.lastIndexOf(pushPrefix, escapedIdx);
    const pushEnd = html.indexOf('")</script>', escapedIdx);
    if (pushStart !== -1 && pushEnd !== -1) {
      const jsonStringLiteral = html.slice(pushStart + pushPrefix.length - 1, pushEnd + 1);
      const rscPayload = JSON.parse(jsonStringLiteral);
      const innerKey = '"initialEvents":[';
      const innerIdx = rscPayload.indexOf(innerKey);
      if (innerIdx !== -1) {
        const arrayStart = innerIdx + innerKey.length - 1;
        const arrayText = extractBalancedJsonArray(rscPayload, arrayStart);
        if (arrayText) {
          const parsed = JSON.parse(arrayText);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      }
    }
  }

  // 2) Fallback: unescaped JSON im HTML
  const plainKey = '"initialEvents":[';
  const plainIdx = html.indexOf(plainKey);
  if (plainIdx !== -1) {
    const arrayStart = plainIdx + plainKey.length - 1;
    const arrayText = extractBalancedJsonArray(html, arrayStart);
    if (arrayText) {
      const parsed = JSON.parse(arrayText);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  }

  throw new Error('initialEvents-Payload im HTML nicht gefunden');
}

export function normalizeLatestEvent(events) {
  const valid = events
    .filter((ev) => ev && (ev.id || ev.announcedAt))
    .map((ev) => ({
      id: String(ev.id || ev.announcedAt).trim(),
      announcedAt: ev.announcedAt ? String(ev.announcedAt).trim() : '',
      sourceUrl: ev.sourceUrl ? String(ev.sourceUrl).trim() : '',
      text: ev.text ? String(ev.text).trim() : '',
      models: Array.isArray(ev.models) ? ev.models.map(String) : [],
    }));

  if (valid.length === 0) {
    throw new Error('Keine gültigen Reset-Einträge im Payload gefunden');
  }

  valid.sort((a, b) => {
    const ta = a.announcedAt ? Date.parse(a.announcedAt) : 0;
    const tb = b.announcedAt ? Date.parse(b.announcedAt) : 0;
    return (Number.isNaN(tb) ? 0 : tb) - (Number.isNaN(ta) ? 0 : ta);
  });

  return valid[0];
}

export function formatResetNotification(event, { isTest = false } = {}) {
  const title = isTest
    ? '🧪 [TEST] 🚀 Antigravity Bonus-Reset erkannt'
    : '🚀 Antigravity Bonus-Reset erkannt';
  const berlinTime = formatBerlinTime(event.announcedAt);
  const excerpt = escapeHtml(truncateExcerpt(event.text || 'Keine Beschreibung verfügbar.', 400));

  const lines = [
    `<b>${escapeHtml(title)}</b>`,
    '',
    `🕒 <b>Zeitpunkt:</b> ${escapeHtml(berlinTime)}`,
  ];

  if (event.models && event.models.length > 0) {
    lines.push(`✨ <b>Modelle:</b> ${escapeHtml(event.models.join(', '))}`);
  }

  lines.push('', `📝 <b>Ankündigung:</b>\n${excerpt}`, '');

  const links = [`<a href="${SOURCE_URL}">antigravityreset.com</a>`];
  if (event.sourceUrl && event.sourceUrl.startsWith('https://')) {
    links.push(`<a href="${escapeHtml(event.sourceUrl)}">Original-Post</a>`);
  }
  lines.push(`🔗 ${links.join(' · ')}`);

  if (isTest) {
    lines.push('', '<i>Hinweis: Dies ist eine einmalige Testnachricht des Watchers.</i>');
  }

  return lines.join('\n');
}

function formatErrorNotification(consecutiveCount, errorMessage) {
  return [
    '⚠️ <b>Antigravity Reset Watcher – Fehler</b>',
    '',
    `Die Prüfung von <a href="${SOURCE_URL}">antigravityreset.com</a> ist <b>${consecutiveCount}× in Folge</b> fehlgeschlagen.`,
    `<b>Letzter Fehler:</b> <code>${escapeHtml(String(errorMessage || 'Unbekannt').slice(0, 300))}</code>`,
    '',
    '<i>Der zuletzt gespeicherte Reset-Stand bleibt unverändert. Es folgt keine weitere Warnung, bis die Quelle wieder erreichbar ist.</i>',
  ].join('\n');
}

export async function sendTelegramMessage(env, htmlText) {
  if (!hasTelegramConfig(env)) {
    throw new Error('Telegram Secrets (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID) fehlen');
  }

  const token = String(env.TELEGRAM_BOT_TOKEN).trim();
  const chatId = String(env.TELEGRAM_CHAT_ID).trim();

  const resp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: String(htmlText).slice(0, 3900),
      parse_mode: 'HTML',
      disable_web_page_preview: false,
    }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Telegram API HTTP ${resp.status}: ${errText.slice(0, 200)}`);
  }

  return true;
}

async function fetchLatestReset() {
  const resp = await fetch(SOURCE_URL, {
    headers: {
      'User-Agent': 'AntigravityResetWatcher/1.0 (+https://hunterjoeing.github.io)',
      Accept: 'text/html,application/xhtml+xml',
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status} von ${SOURCE_URL}`);
  }

  const html = await resp.text();
  const events = parseEventsFromHtml(html);
  return normalizeLatestEvent(events);
}

async function readJsonFromKv(kv, key) {
  const raw = await kv.get(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return { id: raw, announcedAt: '' };
  }
}

export async function checkForReset(env) {
  const kv = env.STATE_KV;
  if (!kv) {
    throw new Error('KV-Binding STATE_KV ist nicht konfiguriert');
  }

  let latest;
  try {
    latest = await fetchLatestReset();
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const prevError = (await readJsonFromKv(kv, ERROR_STATE_KEY)) || { count: 0, alerted: false };
    const nextCount = (Number(prevError.count) || 0) + 1;
    let alerted = Boolean(prevError.alerted);

    if (nextCount >= MAX_CONSECUTIVE_ERRORS && !alerted) {
      if (hasTelegramConfig(env)) {
        try {
          await sendTelegramMessage(env, formatErrorNotification(nextCount, message));
          alerted = true;
        } catch (tgErr) {
          console.error(JSON.stringify({ event: 'error_alert_failed', error: String(tgErr) }));
        }
      }
    }

    // KV-Writes sparen: nach Erreichen von alerted=true nicht bei jedem weiteren Cron-Lauf schreiben
    if (!prevError.alerted || alerted !== prevError.alerted || nextCount <= MAX_CONSECUTIVE_ERRORS) {
      await kv.put(
        ERROR_STATE_KEY,
        JSON.stringify({
          count: nextCount,
          alerted,
          lastError: message.slice(0, 300),
          updatedAt: new Date().toISOString(),
        })
      );
    }

    console.error(
      JSON.stringify({
        event: 'check_failed',
        consecutiveErrors: nextCount,
        alerted,
        error: message,
      })
    );
    return { status: 'error', consecutiveErrors: nextCount, alerted, error: message };
  }

  // Bei erfolgreicher Abfrage einen vorherigen Fehlerzustand zurücksetzen
  const existingError = await kv.get(ERROR_STATE_KEY);
  if (existingError) {
    await kv.delete(ERROR_STATE_KEY);
  }

  const stored = await readJsonFromKv(kv, LAST_SEEN_KEY);

  // Erstlauf-Schutz: still als Baseline speichern, ohne Telegram-Nachricht
  if (!stored || !stored.id) {
    const baseline = {
      id: latest.id,
      announcedAt: latest.announcedAt,
      updatedAt: new Date().toISOString(),
    };
    await kv.put(LAST_SEEN_KEY, JSON.stringify(baseline));
    console.log(JSON.stringify({ event: 'baseline_initialized', latest }));
    return { status: 'baseline_initialized', latest };
  }

  // Keine Änderung -> 0 KV-Writes
  if (stored.id === latest.id) {
    console.log(JSON.stringify({ event: 'unchanged', id: latest.id }));
    return { status: 'unchanged', latest };
  }

  // Schutz gegen ältere Einträge (z. B. nach zeitweiligem Cache-Rücksprung)
  const storedTs = stored.announcedAt ? Date.parse(stored.announcedAt) : 0;
  const latestTs = latest.announcedAt ? Date.parse(latest.announcedAt) : 0;
  if (storedTs > 0 && latestTs > 0 && latestTs < storedTs) {
    console.log(
      JSON.stringify({
        event: 'ignored_older_event',
        storedId: stored.id,
        latestId: latest.id,
      })
    );
    return { status: 'ignored_older_event', latest };
  }

  // Neuer Reset erkannt -> erst Telegram benachrichtigen, danach KV aktualisieren
  await sendTelegramMessage(env, formatResetNotification(latest));

  const nextState = {
    id: latest.id,
    announcedAt: latest.announcedAt,
    updatedAt: new Date().toISOString(),
  };
  await kv.put(LAST_SEEN_KEY, JSON.stringify(nextState));
  console.log(JSON.stringify({ event: 'notified_new_reset', latest }));
  return { status: 'notified', latest };
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export default {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(checkForReset(env));
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/health') {
      return jsonResponse({
        ok: true,
        worker: 'antigravity-reset-watcher',
        cron: CRON_EXPRESSION,
        source: SOURCE_URL,
        kvConfigured: Boolean(env?.STATE_KV),
        telegramConfigured: hasTelegramConfig(env),
      });
    }

    if (url.pathname === '/api/status') {
      const lastSeen = env?.STATE_KV ? await readJsonFromKv(env.STATE_KV, LAST_SEEN_KEY) : null;
      const errorState = env?.STATE_KV ? await readJsonFromKv(env.STATE_KV, ERROR_STATE_KEY) : null;
      return jsonResponse({
        ok: true,
        worker: 'antigravity-reset-watcher',
        cron: CRON_EXPRESSION,
        lastSeen,
        errorState,
      });
    }

    return jsonResponse({ ok: false, error: 'Not Found' }, 404);
  },
};
