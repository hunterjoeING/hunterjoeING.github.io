/**
 * Cloudflare Worker: Light Conductor – Multi-Event Resumable Video Upload
 *
 * Endpoints:
 * - GET  /api/health       -> Status (ohne sensible Daten)
 * - GET  /api/events       -> Öffentliche Liste aktiver Events ({ id, label })
 * - POST /api/init-upload      -> Startet eine Google Drive Resumable Upload Session
 * - POST /api/complete-upload  -> Prüft die fertige Drive-Datei & sendet optional Telegram-Hinweis
 *
 * Secrets (über Cloudflare Dashboard oder `npx wrangler secret put`):
 * - GOOGLE_CLIENT_ID       -> OAuth2 Client ID
 * - GOOGLE_CLIENT_SECRET   -> OAuth2 Client Secret
 * - GOOGLE_REFRESH_TOKEN   -> OAuth2 Refresh Token (Production-Modus!)
 * - EVENTS_CONFIG          -> JSON-Objekt mit allen Events (siehe README.md)
 * - ALLOWED_ORIGIN         -> z. B. https://hunterjoeing.github.io
 * - TELEGRAM_BOT_TOKEN     -> (optional) Bot-Token für Upload-Benachrichtigungen
 * - TELEGRAM_CHAT_ID       -> (optional) Ziel-Chat-ID für Upload-Benachrichtigungen
 *
 * WICHTIG:
 * - Keine Videodaten laufen durch diesen Worker (100-MB-Limit).
 * - Der validierte Browser-Origin-Header wird an Google weitergeleitet,
 *   damit der anschließende XHR-PUT-Direktupload nicht an CORS scheitert.
 */

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 * 1024; // 5 GB
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_DRIVE_UPLOAD_URL =
  'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name';
const GOOGLE_DRIVE_FILES_URL = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_FILE_ID_RE = /^[a-zA-Z0-9_-]{10,128}$/;

const ALLOWED_VIDEO_EXTENSIONS = new Set([
  'mp4',
  'mov',
  'm4v',
  'webm',
  'mkv',
  'avi',
  '3gp',
  '3g2',
  'mts',
  'm2ts',
  'wmv',
  'mpeg',
  'mpg',
]);

function parseAllowedOrigins(raw) {
  return String(raw || '')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

function resolveAllowedOrigin(request, env) {
  const origin = (request.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  const allowed = parseAllowedOrigins(env.ALLOWED_ORIGIN);
  if (!origin || allowed.length === 0) return null;
  return allowed.includes(origin) ? origin : null;
}

function corsHeaders(allowedOrigin) {
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
  }
  return headers;
}

function jsonResponse(body, status, allowedOrigin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      ...corsHeaders(allowedOrigin),
    },
  });
}

function constantTimeEqual(a, b) {
  const enc = new TextEncoder();
  const ab = enc.encode(String(a || ''));
  const bb = enc.encode(String(b || ''));
  if (ab.length !== bb.length || ab.length === 0) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  return diff === 0;
}

function parseEventsConfig(env) {
  if (!env.EVENTS_CONFIG) return null;
  try {
    const parsed = JSON.parse(env.EVENTS_CONFIG);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return parsed;
  } catch {
    console.error('EVENTS_CONFIG ist kein gültiges JSON');
    return null;
  }
}

function germanDatePrefix() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === 'year')?.value || '2026';
  const m = parts.find((p) => p.type === 'month')?.value || '01';
  const d = parts.find((p) => p.type === 'day')?.value || '01';
  return `${y}-${m}-${d}`;
}

function sanitizeSegment(value, maxLen = 40) {
  return String(value || '')
    .normalize('NFC')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/Ä/g, 'Ae')
    .replace(/Ö/g, 'Oe')
    .replace(/Ü/g, 'Ue')
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLen) || 'Unbekannt';
}

function sanitizeOriginalFilename(rawName) {
  const base = String(rawName || 'video.mp4').split(/[\\/]/).pop() || 'video.mp4';
  const lastDot = base.lastIndexOf('.');
  let stem = lastDot > 0 ? base.slice(0, lastDot) : base;
  let ext = lastDot > 0 ? base.slice(lastDot + 1).toLowerCase().replace(/[^a-z0-9]/g, '') : '';
  if (!ALLOWED_VIDEO_EXTENSIONS.has(ext)) {
    ext = 'mp4';
  }
  stem = sanitizeSegment(stem, 60);
  return `${stem}.${ext}`;
}

function isAllowedMimeType(mimeType, originalFilename) {
  const cleanMime = String(mimeType || '').split(';')[0].trim().toLowerCase();
  if (cleanMime.startsWith('video/')) {
    return cleanMime;
  }
  // Manche Mobilbrowser lassen file.type bei .mov/.mp4 leer
  const ext = String(originalFilename || '').split('.').pop()?.toLowerCase() || '';
  if (!cleanMime && ALLOWED_VIDEO_EXTENSIONS.has(ext)) {
    if (ext === 'mov') return 'video/quicktime';
    if (ext === 'webm') return 'video/webm';
    if (ext === 'mkv') return 'video/x-matroska';
    if (ext === 'avi') return 'video/x-msvideo';
    return 'video/mp4';
  }
  return null;
}

async function fetchGoogleAccessToken(env) {
  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_CLIENT_SECRET,
    refresh_token: env.GOOGLE_REFRESH_TOKEN,
    grant_type: 'refresh_token',
  });

  const resp = await fetch(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    console.error('Google token error:', resp.status, errText.slice(0, 300));
    throw new Error('GOOGLE_TOKEN_FAILED');
  }

  const data = await resp.json();
  if (!data.access_token) {
    throw new Error('GOOGLE_TOKEN_MISSING');
  }
  return data.access_token;
}

function hasRequiredSecrets(env) {
  return Boolean(
    env.GOOGLE_CLIENT_ID &&
    env.GOOGLE_CLIENT_SECRET &&
    env.GOOGLE_REFRESH_TOKEN &&
    env.EVENTS_CONFIG &&
    env.ALLOWED_ORIGIN
  );
}

function hasTelegramConfig(env) {
  return Boolean(
    String(env?.TELEGRAM_BOT_TOKEN || '').trim() &&
    String(env?.TELEGRAM_CHAT_ID || '').trim()
  );
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatBytes(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return 'unbekannt';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let val = n;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  const formatted = idx === 0 ? String(Math.round(val)) : val.toFixed(val >= 100 ? 0 : 1).replace('.', ',');
  return `${formatted} ${units[idx]}`;
}

async function fetchDriveFileMeta(accessToken, fileId) {
  const url = `${GOOGLE_DRIVE_FILES_URL}/${encodeURIComponent(fileId)}?fields=id,name,size,parents,mimeType,webViewLink`;
  const resp = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    console.error('Drive file meta error:', resp.status, errText.slice(0, 300));
    return { ok: false, status: resp.status, file: null };
  }
  const file = await resp.json().catch(() => null);
  return { ok: Boolean(file?.id), status: resp.status, file };
}

async function sendTelegramMessage(env, htmlText) {
  if (!hasTelegramConfig(env) || !htmlText) {
    return false;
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
      disable_web_page_preview: true,
    }),
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    console.error('Telegram sendMessage error:', resp.status, errText.slice(0, 300));
    return false;
  }
  const data = await resp.json().catch(() => ({}));
  return Boolean(data?.ok);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const allowedOrigin = resolveAllowedOrigin(request, env);

    // CORS Preflight
    if (request.method === 'OPTIONS') {
      if (!allowedOrigin) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, {
        status: 204,
        headers: corsHeaders(allowedOrigin),
      });
    }

    // Minimaler Health-Check (ohne sensible Daten)
    if (request.method === 'GET' && url.pathname === '/api/health') {
      const eventsMap = parseEventsConfig(env);
      return jsonResponse(
        {
          ok: true,
          configured: hasRequiredSecrets(env) && Boolean(eventsMap),
          telegramConfigured: hasTelegramConfig(env),
          activeEvents: eventsMap
            ? Object.values(eventsMap).filter((e) => e && e.active !== false).length
            : 0,
        },
        200,
        allowedOrigin
      );
    }

    // Öffentliche Event-Liste (ohne folderId und ohne key!)
    if (request.method === 'GET' && url.pathname === '/api/events') {
      if (!allowedOrigin) {
        return jsonResponse({ error: 'Origin nicht erlaubt.' }, 403, null);
      }
      const eventsMap = parseEventsConfig(env);
      if (!eventsMap) {
        return jsonResponse({ error: 'Events sind noch nicht konfiguriert.' }, 500, allowedOrigin);
      }
      const events = Object.entries(eventsMap)
        .filter(([, cfg]) => cfg && typeof cfg === 'object' && cfg.active !== false && cfg.folderId)
        .map(([id, cfg]) => ({
          id,
          label: String(cfg.label || id),
        }));
      return jsonResponse({ events }, 200, allowedOrigin);
    }

    if (url.pathname !== '/api/init-upload' && url.pathname !== '/api/complete-upload') {
      return jsonResponse({ error: 'Nicht gefunden.' }, 404, allowedOrigin);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Methode nicht erlaubt.' }, 405, allowedOrigin);
    }

    if (!allowedOrigin) {
      return jsonResponse({ error: 'Origin nicht erlaubt.' }, 403, null);
    }

    if (!hasRequiredSecrets(env)) {
      return jsonResponse(
        { error: 'Der Upload-Server ist noch nicht vollständig konfiguriert.' },
        500,
        allowedOrigin
      );
    }

    const eventsMap = parseEventsConfig(env);
    if (!eventsMap) {
      return jsonResponse(
        { error: 'Die Event-Konfiguration ist fehlerhaft.' },
        500,
        allowedOrigin
      );
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ error: 'Ungültige Anfrage.' }, 400, allowedOrigin);
    }

    const eventId = String(payload?.event || '').trim().toLowerCase();
    const eventCfg = eventsMap[eventId];

    if (!eventCfg || typeof eventCfg !== 'object' || !eventCfg.folderId) {
      return jsonResponse(
        { error: 'Bitte wähle ein gültiges Event aus.' },
        404,
        allowedOrigin
      );
    }

    if (eventCfg.active === false) {
      return jsonResponse(
        { error: 'Der Upload für dieses Event ist bereits geschlossen.' },
        403,
        allowedOrigin
      );
    }

    // Optionaler URL-Key pro Event (kein Passwort-Feld für Teilnehmer nötig!)
    const requiredKey = String(eventCfg.key || '').trim();
    if (requiredKey) {
      const providedKey = String(payload?.key || '').trim();
      if (!constantTimeEqual(providedKey, requiredKey)) {
        return jsonResponse(
          { error: 'Bitte öffne den vollständigen Einladungslink aus der Event-Gruppe.' },
          401,
          allowedOrigin
        );
      }
    }

    // Abschluss-Bestätigung nach erfolgreichem Direkt-Upload -> verifiziert in Drive & meldet per Telegram
    if (url.pathname === '/api/complete-upload') {
      const fileId = String(payload?.fileId || '').trim();
      if (!DRIVE_FILE_ID_RE.test(fileId)) {
        return jsonResponse({ error: 'Ungültige Datei-ID.' }, 400, allowedOrigin);
      }

      if (!hasTelegramConfig(env)) {
        return jsonResponse({ ok: true, notified: false, reason: 'telegram_not_configured' }, 200, allowedOrigin);
      }

      let accessToken;
      try {
        accessToken = await fetchGoogleAccessToken(env);
      } catch {
        return jsonResponse({ ok: false, notified: false, error: 'Google-Authentifizierung fehlgeschlagen.' }, 502, allowedOrigin);
      }

      const meta = await fetchDriveFileMeta(accessToken, fileId);
      if (!meta.ok || !meta.file) {
        return jsonResponse({ error: 'Datei wurde in Google Drive nicht gefunden.' }, 404, allowedOrigin);
      }

      const expectedFolderId = String(eventCfg.folderId).trim();
      const parents = Array.isArray(meta.file.parents) ? meta.file.parents : [];
      if (!parents.includes(expectedFolderId)) {
        return jsonResponse({ error: 'Datei gehört nicht zum angegebenen Event-Ordner.' }, 403, allowedOrigin);
      }

      const eventLabel = String(eventCfg.label || eventId).trim();
      const driveName = String(meta.file.name || payload?.fileName || 'video').trim();
      const uploaderName = String(payload?.name || '').trim().slice(0, 80);
      const location = String(payload?.location || '').trim().slice(0, 80);
      const sizeLabel = formatBytes(meta.file.size ?? payload?.size);
      const driveLink = meta.file.webViewLink || `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/view`;

      const lines = [
        '🎬 <b>Neues Light-Conductor-Video hochgeladen</b>',
        '',
        `<b>Event:</b> ${escapeHtml(eventLabel)}`,
        `<b>Datei:</b> <code>${escapeHtml(driveName)}</code>`,
        `<b>Größe:</b> ${escapeHtml(sizeLabel)}`,
      ];
      if (uploaderName) {
        lines.push(`<b>Von:</b> ${escapeHtml(uploaderName)}`);
      }
      if (location) {
        lines.push(`<b>Perspektive / Ort:</b> ${escapeHtml(location)}`);
      }
      lines.push('', `🔗 <a href="${escapeHtml(driveLink)}">In Google Drive öffnen</a>`);

      const notified = await sendTelegramMessage(env, lines.join('\n'));
      return jsonResponse({ ok: true, notified }, 200, allowedOrigin);
    }

    const rawName = String(payload?.name || '').trim();
    const rawLocation = String(payload?.location || '').trim();
    const rawFilename = String(payload?.filename || '').trim();
    const size = Number(payload?.size);

    if (!rawName || rawName.length < 2) {
      return jsonResponse(
        { error: 'Bitte gib deinen Namen oder Nickname an.' },
        400,
        allowedOrigin
      );
    }

    if (!rawLocation || rawLocation.length < 2) {
      return jsonResponse(
        { error: 'Bitte gib den Aufnahmeort bzw. die Perspektive an.' },
        400,
        allowedOrigin
      );
    }

    if (!Number.isFinite(size) || size <= 0) {
      return jsonResponse({ error: 'Ungültige Dateigröße.' }, 400, allowedOrigin);
    }

    if (size > MAX_FILE_SIZE_BYTES) {
      return jsonResponse(
        { error: 'Die Datei ist größer als das Limit von 5 GB.' },
        413,
        allowedOrigin
      );
    }

    const mimeType = isAllowedMimeType(payload?.mimeType, rawFilename);
    if (!mimeType) {
      return jsonResponse(
        { error: 'Es sind nur Videodateien (video/*) erlaubt.' },
        415,
        allowedOrigin
      );
    }

    const cleanFileName = [
      germanDatePrefix(),
      sanitizeSegment(rawLocation, 40),
      sanitizeSegment(rawName, 40),
      sanitizeOriginalFilename(rawFilename),
    ].join('_');

    let accessToken;
    try {
      accessToken = await fetchGoogleAccessToken(env);
    } catch {
      return jsonResponse(
        { error: 'Anmeldung am Zielspeicher fehlgeschlagen. Bitte später erneut versuchen.' },
        502,
        allowedOrigin
      );
    }

    let driveResp;
    try {
      driveResp = await fetch(GOOGLE_DRIVE_UPLOAD_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json; charset=UTF-8',
          'X-Upload-Content-Type': mimeType,
          'X-Upload-Content-Length': String(Math.trunc(size)),
          // Entscheidend für CORS beim späteren Browser-PUT direkt an Google:
          'Origin': allowedOrigin,
        },
        body: JSON.stringify({
          name: cleanFileName,
          parents: [String(eventCfg.folderId).trim()],
        }),
      });
    } catch (err) {
      console.error('Drive init fetch error:', err);
      return jsonResponse(
        { error: 'Google Drive konnte nicht erreicht werden.' },
        502,
        allowedOrigin
      );
    }

    if (!driveResp.ok) {
      const errText = await driveResp.text().catch(() => '');
      console.error('Drive resumable init error:', driveResp.status, errText.slice(0, 300));
      return jsonResponse(
        { error: 'Die Upload-Session konnte bei Google Drive nicht gestartet werden.' },
        502,
        allowedOrigin
      );
    }

    const uploadUrl = driveResp.headers.get('Location');
    if (!uploadUrl) {
      return jsonResponse(
        { error: 'Google Drive hat keine Upload-URL zurückgegeben.' },
        502,
        allowedOrigin
      );
    }

    return jsonResponse(
      {
        uploadUrl,
        fileName: cleanFileName,
      },
      200,
      allowedOrigin
    );
  },
};
