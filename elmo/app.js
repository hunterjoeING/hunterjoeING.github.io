const API_BASE = "https://hunterjoe-scores.hunterjoeing.workers.dev";
const AUTH_TOKEN_KEY = "arcade_auth_token_v1";

const ICON_SUN = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
const ICON_MOON = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const ICON_CURVE = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`;
const ICON_EDIT = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`;

let currentVin = (localStorage.getItem("elmopi_selected_vin") || "").trim();
let currentDays = 30;
let socUnit = localStorage.getItem("elmopi_soc_unit") || "pct";
let curveAxis = "soc";
let snapshotBundle = null;
let lastActivePayload = null;
let lastCurveData = null;
let currentCaptchaChallenge = "";

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[c]));
}

function getToken() {
  try { return localStorage.getItem(AUTH_TOKEN_KEY) || ""; } catch { return ""; }
}
function setToken(t) {
  try {
    if (t) localStorage.setItem(AUTH_TOKEN_KEY, t);
    else localStorage.removeItem(AUTH_TOKEN_KEY);
  } catch {}
}

// Theme toggle (Dark default)
function applyTheme(theme) {
  const mode = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("elmopi_theme", mode);
  const btn = document.getElementById("btnThemeToggle");
  if (btn) {
    btn.innerHTML = mode === "dark" ? ICON_SUN : ICON_MOON;
    btn.title = mode === "dark" ? "Helles Design aktivieren" : "Dunkles Design aktivieren";
  }
}

// Returns a clean multiple of 4 so 4 grid intervals are always exact integers
function niceMax4(val) {
  if (!val || val <= 0) return 8;
  const rawStep = val / 4;
  const exp = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / exp;
  let step;
  if (norm <= 1) step = 1;
  else if (norm <= 1.5) step = 1.5;
  else if (norm <= 2) step = 2;
  else if (norm <= 2.5) step = 2.5;
  else if (norm <= 3) step = 3;
  else if (norm <= 4) step = 4;
  else if (norm <= 5) step = 5;
  else if (norm <= 7.5) step = 7.5;
  else step = 10;
  return step * exp * 4;
}

const tooltipEl = document.getElementById("chartTooltip");
function showTooltip(ev, html) {
  if (!tooltipEl) return;
  tooltipEl.innerHTML = html;
  tooltipEl.classList.remove("hidden");
  const pad = 14;
  let x = ev.clientX + pad;
  let y = ev.clientY - 10;
  const r = tooltipEl.getBoundingClientRect();
  if (x + r.width > window.innerWidth - 8) x = ev.clientX - r.width - pad;
  if (y + r.height > window.innerHeight - 8) y = window.innerHeight - r.height - 8;
  if (y < 8) y = 8;
  tooltipEl.style.left = `${x}px`;
  tooltipEl.style.top = `${y}px`;
}
function hideTooltip() {
  if (tooltipEl) tooltipEl.classList.add("hidden");
}
function attachTooltips(container) {
  container.querySelectorAll("[data-tip]").forEach(el => {
    el.addEventListener("mousemove", ev => showTooltip(ev, el.dataset.tip));
    el.addEventListener("mouseenter", ev => showTooltip(ev, el.dataset.tip));
    el.addEventListener("mouseleave", hideTooltip);
  });
}

function showLoginGate(msg = "") {
  document.getElementById("dashboardApp").classList.add("hidden");
  document.getElementById("loginGate").classList.remove("hidden");
  const errEl = document.getElementById("loginError");
  if (msg) {
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
  } else {
    errEl.classList.add("hidden");
  }
  loadCaptcha();
}

function showDashboardView() {
  document.getElementById("loginGate").classList.add("hidden");
  document.getElementById("dashboardApp").classList.remove("hidden");
}

async function loadCaptcha() {
  const promptEl = document.getElementById("captchaPrompt");
  promptEl.textContent = "Lade Aufgabe…";
  try {
    const r = await fetch(`${API_BASE}/api/captcha/challenge`, { cache: "no-store" });
    const d = await r.json();
    if (d.ok && d.challenge) {
      currentCaptchaChallenge = d.challenge;
      promptEl.textContent = d.prompt;
    } else {
      promptEl.textContent = "Fehler beim Laden";
    }
  } catch {
    promptEl.textContent = "Offline";
  }
}

function syncVehicleSelector(vehicles, activeVehicle) {
  const sel = document.getElementById("vehicleSelect");
  if (!sel || !Array.isArray(vehicles) || !vehicles.length) return;

  const sig = vehicles.map(x => `${x.vin}:${x.display_name}:${x.state}:${x.access_type}`).join("|");
  if (sel.dataset.sig !== sig) {
    sel.innerHTML = vehicles.map(item => {
      const role = item.access_type === "OWNER" ? "Besitzer" : "Fahrer";
      const namePart = item.display_name.includes(item.vin_short)
        ? item.display_name.replace(`(${item.vin_short})`, `(…${item.vin_short})`)
        : `${item.display_name} (…${item.vin_short})`;
      return `<option value="${esc(item.vin)}">${esc(namePart)} · ${role}</option>`;
    }).join("");
    sel.dataset.sig = sig;
  }
  if (activeVehicle?.vin && sel.value !== activeVehicle.vin) {
    sel.value = activeVehicle.vin;
  }
}

function renderBarChart(containerId, items, opts = {}) {
  const box = document.getElementById(containerId);
  if (!items || !items.length || items.every(it => (it.value || 0) === 0)) {
    box.innerHTML = `<div class="chart-empty">${esc(opts.emptyText || "Noch keine Daten im Zeitraum")}</div>`;
    return;
  }
  const w = 640, h = 215, padL = 50, padR = 14, padT = 18, padB = 34;
  const cw = w - padL - padR, ch = h - padT - padB;
  const maxVal = niceMax4(Math.max(...items.map(i => i.value), 0.1));
  const unit = opts.unit || "";
  const n = items.length;
  const step = cw / n;
  const barW = Math.max(4, step * 0.68);

  let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block">`;
  for (let g = 0; g <= 4; g++) {
    const y = padT + (ch * g) / 4;
    const v = maxVal * (1 - g / 4);
    const vTxt = maxVal < 10 ? v.toFixed(1) : Math.round(v).toString();
    svg += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="var(--chart-grid)"/>`;
    svg += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" fill="var(--chart-axis)" font-size="10">${vTxt}${esc(unit)}</text>`;
  }

  items.forEach((it, idx) => {
    const bh = (it.value / maxVal) * ch;
    const x = padL + idx * step + (step - barW) / 2;
    const y = padT + ch - bh;
    const fill = opts.colorFn ? opts.colorFn(it, idx) : "var(--chart-daily)";
    svg += `<rect class="chart-bar-hit" data-tip="${esc(it.tipHtml || "")}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, bh).toFixed(1)}" rx="2.5" fill="${fill}"/>`;
    if (n <= 20 || idx % Math.ceil(n / 10) === 0 || idx === n - 1) {
      svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" fill="var(--chart-axis)" font-size="10">${esc(it.shortLabel)}</text>`;
    }
  });
  svg += `</svg>`;
  box.innerHTML = svg;
  attachTooltips(box);
}

function renderSocHistogram(H) {
  const zoneBox = document.getElementById("socZoneSummary");
  const box = document.getElementById("socHistogramChart");
  if (!H || !H.buckets || !H.buckets.length || H.total_parked_hours <= 0) {
    zoneBox.innerHTML = "";
    box.innerHTML = `<div class="chart-empty">Noch zu wenig Parkzeit für das SoC-Histogramm erfasst</div>`;
    return;
  }

  const pctLt20 = H.pct_lt_20 || 0;
  const pctGe90 = H.pct_ge_90 || 0;
  const pct80to90 = Math.max(0, +(H.pct_ge_80 - pctGe90).toFixed(1));
  const pctIdeal = Math.max(0, +(100 - pctLt20 - pct80to90 - pctGe90).toFixed(1));
  const hrsLt20 = H.hours_lt_20 || 0;
  const hrsGe90 = H.hours_ge_90 || 0;
  const hrs80to90 = Math.max(0, +(H.hours_ge_80 - hrsGe90).toFixed(1));
  const hrsIdeal = Math.max(0, +(H.total_parked_hours - hrsLt20 - hrs80to90 - hrsGe90).toFixed(1));

  zoneBox.innerHTML = `
    <div class="zone-bar" aria-label="Akku-Zonenverteilung">
      <div class="zone-seg" style="width:${pctLt20}%;background:var(--amber)" data-tip="<strong>&lt; 20 % (Tief)</strong><br>${hrsLt20.toFixed(1)} h (${pctLt20.toFixed(1)} %)"></div>
      <div class="zone-seg" style="width:${pctIdeal}%;background:var(--green)" data-tip="<strong>20–80 % (Ideal)</strong><br>${hrsIdeal.toFixed(1)} h (${pctIdeal.toFixed(1)} %)"></div>
      <div class="zone-seg" style="width:${pct80to90}%;background:var(--orange)" data-tip="<strong>80–90 % (Hoch)</strong><br>${hrs80to90.toFixed(1)} h (${pct80to90.toFixed(1)} %)"></div>
      <div class="zone-seg" style="width:${pctGe90}%;background:var(--red)" data-tip="<strong>≥ 90 % (Stress)</strong><br>${hrsGe90.toFixed(1)} h (${pctGe90.toFixed(1)} %)"></div>
    </div>
    <div class="zone-legend">
      <span class="zone-item"><i class="zone-dot" style="background:var(--amber)"></i>&lt; 20 % Tief: <strong>${pctLt20.toFixed(1)}%</strong> (${hrsLt20.toFixed(1)} h)</span>
      <span class="zone-item"><i class="zone-dot" style="background:var(--green)"></i>20–80 % Ideal: <strong>${pctIdeal.toFixed(1)}%</strong> (${hrsIdeal.toFixed(1)} h)</span>
      <span class="zone-item"><i class="zone-dot" style="background:var(--orange)"></i>80–90 % Hoch: <strong>${pct80to90.toFixed(1)}%</strong> (${hrs80to90.toFixed(1)} h)</span>
      <span class="zone-item"><i class="zone-dot" style="background:var(--red)"></i>≥ 90 % Stress: <strong>${pctGe90.toFixed(1)}%</strong> (${hrsGe90.toFixed(1)} h)</span>
    </div>
  `;
  attachTooltips(zoneBox);

  const isHours = socUnit === "hours";
  const unit = isHours ? " h" : " %";
  const yTitle = isHours ? "Parkzeit (Stunden je 5%-Stufe)" : "Anteil der Parkzeit (% je 5%-Stufe)";
  const vals = H.buckets.map(b => (isHours ? b.hours : b.pct));
  const maxVal = niceMax4(Math.max(...vals, 0.1));

  const w = 740, h = 258, padL = 54, padR = 20, padT = 34, padB = 46;
  const cw = w - padL - padR, ch = h - padT - padB;
  const step = cw / H.buckets.length;
  const barW = step * 0.74;

  let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block">`;
  svg += `<text x="${padL}" y="14" fill="var(--chart-axis)" font-size="10.5" font-weight="600">${esc(yTitle)}</text>`;

  for (let g = 0; g <= 4; g++) {
    const y = padT + (ch * g) / 4;
    const v = maxVal * (1 - g / 4);
    const vTxt = maxVal < 10 ? v.toFixed(1) : Math.round(v).toString();
    svg += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="var(--chart-grid)"/>`;
    svg += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" fill="var(--chart-axis)" font-size="10.5">${vTxt}${unit}</text>`;
  }

  H.buckets.forEach((b, idx) => {
    const val = isHours ? b.hours : b.pct;
    const bh = (val / maxVal) * ch;
    const x = padL + idx * step + (step - barW) / 2;
    const y = padT + ch - bh;
    const fill = b.lo >= 90 ? "var(--red)" : b.lo >= 80 ? "var(--orange)" : b.lo < 20 ? "var(--amber)" : "var(--green)";
    const tip = `<strong>${b.label} SoC</strong><br>${b.hours.toFixed(1)} Stunden<br>${b.pct.toFixed(1)} % der Parkzeit`;
    if (val > 0) {
      svg += `<rect class="chart-bar-hit" data-tip="${esc(tip)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, bh).toFixed(1)}" rx="3" fill="${fill}"/>`;
      if (bh >= 20) {
        const lbl = isHours ? (val >= 10 ? Math.round(val) + "h" : val.toFixed(1) + "h") : (val >= 10 ? Math.round(val) + "%" : val.toFixed(1) + "%");
        svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="var(--chart-value)" font-size="9.5" font-weight="600">${lbl}</text>`;
      }
    } else {
      svg += `<rect class="chart-bar-hit" data-tip="${esc(tip)}" x="${x.toFixed(1)}" y="${(padT + ch - 2).toFixed(1)}" width="${barW.toFixed(1)}" height="2" rx="1" fill="var(--chart-empty-bar)"/>`;
    }
  });

  for (let p = 0; p <= 100; p += 10) {
    const x = padL + (p / 100) * cw;
    const major = p % 20 === 0;
    svg += `<line x1="${x.toFixed(1)}" y1="${padT + ch}" x2="${x.toFixed(1)}" y2="${padT + ch + (major ? 6 : 3)}" stroke="var(--chart-axis)" opacity="0.6"/>`;
    if (major) {
      svg += `<text x="${x.toFixed(1)}" y="${padT + ch + 18}" text-anchor="middle" fill="var(--chart-axis)" font-size="10.5">${p}%</text>`;
    }
  }
  svg += `<text x="${padL + cw / 2}" y="${h - 4}" text-anchor="middle" fill="var(--chart-axis)" font-size="10">Akku-Ladestand (SoC)</text>`;

  if (H.weighted_avg_soc !== null && H.weighted_avg_soc !== undefined) {
    const avgX = padL + (Math.max(0, Math.min(100, H.weighted_avg_soc)) / 100) * cw;
    svg += `<line x1="${avgX.toFixed(1)}" y1="${padT}" x2="${avgX.toFixed(1)}" y2="${padT + ch}" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4,3"/>`;
    const anchor = H.weighted_avg_soc > 85 ? "end" : H.weighted_avg_soc < 15 ? "start" : "middle";
    const tx = anchor === "end" ? avgX - 4 : anchor === "start" ? avgX + 4 : avgX;
    svg += `<text x="${tx.toFixed(1)}" y="${padT - 12}" text-anchor="${anchor}" fill="var(--accent)" font-size="10.5" font-weight="700">Ø ${H.weighted_avg_soc}%</text>`;
  }

  svg += `</svg>`;
  box.innerHTML = svg;
  attachTooltips(box);
}

function renderChargeCurve(data) {
  lastCurveData = data;
  const s = data.session;
  const pts = data.points || [];
  document.getElementById("curveModalTitle").textContent =
    `Ladekurve · ${s.kind}${s.location_label ? " · " + s.location_label : ""}`;
  document.getElementById("curveModalSub").textContent =
    `${s.start_fmt} – ${s.end_fmt} (${s.duration_min} min)`;
  document.getElementById("curveModalKpis").innerHTML = `
    <span class="kpi-badge">Max: ${s.max_power_kw} kW</span>
    <span class="kpi-badge">Ø: ${s.avg_power_kw} kW</span>
    <span class="kpi-badge">Geladen: ${s.energy_added_kwh.toFixed(2)} kWh</span>
    <span class="kpi-badge">SoC: ${s.start_soc ?? "–"}% → ${s.end_soc ?? "–"}%</span>
  `;

  const box = document.getElementById("curveChartBox");
  const note = document.getElementById("curveNote");
  const useSoc = curveAxis === "soc";
  const validPts = pts.filter(p => (useSoc ? p.soc !== null : true));

  if (!validPts.length) {
    box.innerHTML = `<div class="chart-empty">Für diesen Ladevorgang liegen keine einzelnen Messpunkte vor.</div>`;
    note.textContent = "";
    return;
  }

  const w = 680, h = 258, padL = 54, padR = 20, padT = 24, padB = 46;
  const cw = w - padL - padR, ch = h - padT - padB;
  const maxKw = niceMax4(Math.max(...validPts.map(p => p.kw), 5));

  let xMin, xMax, xLabel;
  if (useSoc) {
    const socs = validPts.map(p => p.soc);
    xMin = Math.max(0, Math.floor(Math.min(...socs) / 5) * 5);
    xMax = Math.min(100, Math.ceil(Math.max(...socs) / 5) * 5);
    if (xMax <= xMin) xMax = Math.min(100, xMin + 10);
    xLabel = "Ladestand (SoC %)";
  } else {
    xMin = 0;
    xMax = Math.max(4, niceMax4(Math.max(...validPts.map(p => p.t_min), 1)));
    xLabel = "Ladedauer (Minuten)";
  }

  const mapX = v => padL + ((v - xMin) / Math.max(0.01, xMax - xMin)) * cw;
  const mapY = kw => padT + ch - (kw / maxKw) * ch;
  const strokeColor = s.kind === "DC" ? "var(--orange)" : "var(--accent)";

  let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block">`;
  svg += `<defs><linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${s.kind === "DC" ? "#f97316" : "#3b82f6"}" stop-opacity="0.28"/><stop offset="100%" stop-color="${s.kind === "DC" ? "#f97316" : "#3b82f6"}" stop-opacity="0.01"/></linearGradient></defs>`;
  svg += `<text x="${padL}" y="14" fill="var(--chart-axis)" font-size="10.5" font-weight="600">Ladeleistung (kW)</text>`;

  for (let g = 0; g <= 4; g++) {
    const y = padT + (ch * g) / 4;
    const v = maxKw * (1 - g / 4);
    svg += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="var(--chart-grid)"/>`;
    svg += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" fill="var(--chart-axis)" font-size="10">${Math.round(v)} kW</text>`;
  }

  for (let g = 0; g <= 4; g++) {
    const xv = xMin + ((xMax - xMin) * g) / 4;
    const x = mapX(xv);
    svg += `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + ch}" stroke="var(--chart-grid)"/>`;
    svg += `<text x="${x.toFixed(1)}" y="${padT + ch + 18}" text-anchor="middle" fill="var(--chart-axis)" font-size="10">${Math.round(xv)}${useSoc ? "%" : " min"}</text>`;
  }
  svg += `<text x="${padL + cw / 2}" y="${h - 4}" text-anchor="middle" fill="var(--chart-axis)" font-size="10">${xLabel}</text>`;

  const coords = validPts.map(p => ({ x: mapX(useSoc ? p.soc : p.t_min), y: mapY(p.kw), p }));
  if (coords.length >= 2) {
    const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(padT + ch).toFixed(1)} L${coords[0].x.toFixed(1)},${(padT + ch).toFixed(1)} Z`;
    svg += `<path d="${areaPath}" fill="url(#curveGrad)"/>`;
    svg += `<path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  coords.forEach(c => {
    const p = c.p;
    const tip = `<strong>${p.kw} kW</strong> um ${p.time_fmt} (+${p.t_min} min)<br>SoC: ${p.soc ?? "–"} % · Geladen: ${p.kwh.toFixed(2)} kWh${p.voltage ? `<br>${p.voltage} V · ${p.current ?? "–"} A` : ""}`;
    svg += `<circle class="chart-bar-hit" data-tip="${esc(tip)}" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="${strokeColor}" stroke="var(--surface)" stroke-width="1.5"/>`;
  });

  svg += `</svg>`;
  box.innerHTML = svg;
  attachTooltips(box);
  note.textContent = validPts.length <= 3
    ? `Hinweis: Dieser Ladevorgang enthält nur ${validPts.length} Messpunkt(e). Künftige DC-Ladungen werden im 60-Sekunden-Takt deutlich feiner aufgezeichnet.`
    : `${validPts.length} Messpunkte aufgezeichnet · Fahre über die Punkte für Details.`;
}

function renderActiveView() {
  if (!snapshotBundle || !snapshotBundle.by_vin) return;
  const vins = Object.keys(snapshotBundle.by_vin);
  if (!vins.length) return;
  if (!currentVin || !snapshotBundle.by_vin[currentVin]) {
    currentVin = snapshotBundle.default_vin && snapshotBundle.by_vin[snapshotBundle.default_vin]
      ? snapshotBundle.default_vin
      : vins[0];
  }
  localStorage.setItem("elmopi_selected_vin", currentVin);

  const entry = snapshotBundle.by_vin[currentVin];
  const d = entry.windows?.[String(currentDays)] || entry.windows?.["30"] || Object.values(entry.windows || {})[0];
  if (!d) return;
  lastActivePayload = d;

  const v = d.vehicle;
  document.title = `${v.display_name || "Tesla"} · ElmoPi`;
  syncVehicleSelector(snapshotBundle.vehicles || d.vehicles, v);

  const dotCls = v.state === "online" ? "online" : "asleep";
  const stateText = v.state === "online" ? "Wach" : `Schläft (${v.state})`;
  document.getElementById("vehicleStatus").innerHTML = `<span class="status-dot ${dotCls}"></span><span>${esc(stateText)}</span>`;

  const u = d.api_usage;
  document.getElementById("metaStrip").innerHTML = `
    <div class="meta-strip-group">
      <span>VIN <span class="meta-mono">${esc(v.vin)}</span></span>
      <span>Letzter Sync: ${esc(snapshotBundle.synced_at_fmt || d.generated_at)}</span>
    </div>
    <div class="meta-strip-group">
      <span>API-Budget: $${u.cost_usd.toFixed(3)} / $10.00</span>
    </div>
  `;

  document.getElementById("alertBanner").className = "banner hidden";

  const L = d.latest;
  if (L) {
    document.getElementById("kpiSoc").textContent = `${L.battery_level ?? "–"} %`;
    document.getElementById("socBarFill").style.width = `${Math.max(0, Math.min(100, L.battery_level || 0))}%`;
    document.getElementById("socLimitTick").style.left = `${L.charge_limit_soc || 80}%`;
    const pwrTxt = L.charging_state === "Charging" ? ` · ${L.charger_power_kw} kW` : "";
    document.getElementById("kpiRange").textContent =
      `${L.battery_range_km ?? "–"} km · Limit ${L.charge_limit_soc ?? "–"}% · ${L.charging_state || "–"}${pwrTxt}`;
  } else {
    document.getElementById("kpiSoc").textContent = "– %";
    document.getElementById("socBarFill").style.width = "0%";
    document.getElementById("kpiRange").textContent = "Noch keine Live-Daten…";
  }

  const M = d.mileage;
  const winLabel = currentDays > 0 ? `${currentDays}T` : "Alle";
  const winKm = M.window_km !== undefined ? M.window_km : M.month_km;
  document.getElementById("kpiKmLabel").textContent = `Gefahrene Kilometer (${winLabel})`;
  document.getElementById("kpiMonthKm").textContent = `${winKm.toFixed(1)} km`;
  document.getElementById("kpiKmDetail").textContent =
    `Heute: ${M.today_km.toFixed(1)} km · Monat: ${M.month_km.toFixed(1)} km · Tacho: ${M.latest_odometer_km !== null ? M.latest_odometer_km.toFixed(1) + " km" : "–"}`;
  document.getElementById("todayKmBadge").textContent = `Heute: ${M.today_km.toFixed(1)} km`;
  document.getElementById("totalKmBadge").textContent = `Erfasst: ${M.total_logged_km.toFixed(1)} km`;

  const C = d.charging;
  document.getElementById("kpiChargeKwh").textContent = `${C.total_kwh.toFixed(1)} kWh`;
  document.getElementById("kpiChargeDetail").textContent =
    `AC: ${C.total_ac_kwh.toFixed(1)} kWh · DC: ${C.total_dc_kwh.toFixed(1)} kWh · ${C.total_cost_eur.toFixed(2)} € (${C.session_count}×)`;

  const V = d.vampire_drain;
  const ov = V.overall;
  document.getElementById("kpiVampire").textContent = ov.pct_per_day !== null ? `${ov.pct_per_day.toFixed(2)} %/Tag` : "– %/Tag";
  const dsTxt = V.deep_sleep.pct_per_day !== null ? `${V.deep_sleep.pct_per_day.toFixed(2)}% (${V.deep_sleep.watts}W)` : "–";
  const snTxt = V.sentry.pct_per_day !== null ? `${V.sentry.pct_per_day.toFixed(2)}% (${V.sentry.watts}W)` : "–";
  document.getElementById("kpiVampireDetail").textContent = `Deep-Sleep: ${dsTxt} · Wächter: ${snTxt} · Akku: ${v.usable_pack_kwh ?? 75} kWh`;

  const H = d.soc_histogram;
  document.getElementById("socHistKpis").innerHTML = `
    <span class="kpi-badge">Parkzeit: ${H.total_parked_hours.toFixed(1)} h</span>
    <span class="kpi-badge">Ø SoC: ${H.weighted_avg_soc !== null ? H.weighted_avg_soc + " %" : "–"}</span>
    <span class="kpi-badge ${H.pct_ge_80 > 20 ? "warn" : ""}">≥ 80%: ${H.hours_ge_80.toFixed(1)} h (${H.pct_ge_80}%)</span>
    <span class="kpi-badge ${H.pct_ge_90 > 5 ? "hot" : ""}">≥ 90%: ${H.hours_ge_90.toFixed(1)} h (${H.pct_ge_90}%)</span>
  `;
  renderSocHistogram(H);

  renderBarChart(
    "dailyKmChart",
    M.daily_series.map(x => ({ value: x.km, shortLabel: x.label, tipHtml: `<strong>${x.date}</strong><br>${x.km.toFixed(1)} km` })),
    { emptyText: "Noch keine Tageskilometer im Zeitraum", unit: " km" }
  );
  renderBarChart(
    "monthlyKmChart",
    M.monthly_series.map(x => ({ value: x.km, shortLabel: x.label, tipHtml: `<strong>${x.month}</strong><br>${x.km.toFixed(1)} km` })),
    { emptyText: "Noch keine Monatskilometer vorhanden", colorFn: () => "var(--chart-monthly)", unit: " km" }
  );

  const curves = entry.curves || {};
  if (!C.sessions.length) {
    document.getElementById("chargesTable").innerHTML = `<p class="muted">Noch keine Ladevorgänge protokolliert.</p>`;
  } else {
    document.getElementById("chargesTable").innerHTML = `
      <table>
        <thead><tr>
          <th>Start</th><th>Dauer</th><th>Art</th><th>Ort</th><th>SoC</th><th>Geladen</th><th>Max / Ø kW</th><th>Kosten</th><th>Aktionen</th>
        </tr></thead>
        <tbody>
          ${C.sessions.map(s => {
            const hasCurve = Boolean(curves[String(s.id)]);
            return `
            <tr class="${hasCurve ? "clickable-row" : ""}" ${hasCurve ? `onclick="openRemoteCurve('${s.id}')"` : ""}>
              <td>${esc(s.start_fmt)}${s.active ? ` <span class="status-dot online" style="display:inline-block;margin-left:4px"></span>` : ""}</td>
              <td>${s.duration_min} min</td>
              <td><span class="tag ${s.kind === "DC" ? "tag-dc" : "tag-ac"}">${esc(s.kind)}</span></td>
              <td>${esc(s.location_label || "–")}</td>
              <td>${s.start_soc ?? "–"}% → ${s.end_soc ?? "–"}%</td>
              <td><strong>${s.energy_added_kwh.toFixed(2)} kWh</strong></td>
              <td>${s.max_power_kw} / ${s.avg_power_kw} kW</td>
              <td>${s.cost_eur.toFixed(2)} €</td>
              <td>
                <div class="row-actions" onclick="event.stopPropagation()">
                  ${hasCurve ? `<button class="btn btn-ghost btn-sm" title="Ladekurve anzeigen" onclick="openRemoteCurve('${s.id}')">${ICON_CURVE}</button>` : ""}
                  <button class="btn btn-ghost btn-sm" title="Bearbeiten" onclick="openChargeEdit(${s.id})">${ICON_EDIT}</button>
                </div>
              </td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>`;
  }

  if (!V.phases.length) {
    document.getElementById("vampireTable").innerHTML = `<p class="muted">Noch keine Standphasen ≥ 4 Stunden ohne Laden/Fahren erfasst.</p>`;
  } else {
    document.getElementById("vampireTable").innerHTML = `
      <table>
        <thead><tr>
          <th>Start</th><th>Ende</th><th>Dauer</th><th>SoC</th><th>Δ SoC</th><th>Verlust / Tag</th><th>Ø Watt</th><th>Modus</th><th>Ø Temp</th>
        </tr></thead>
        <tbody>
          ${V.phases.map(p => `
            <tr>
              <td>${esc(p.start_fmt)}</td>
              <td>${esc(p.end_fmt)}</td>
              <td>${p.hours.toFixed(1)} h</td>
              <td>${p.start_soc}% → ${p.end_soc}%</td>
              <td>${p.delta_soc > 0 ? "-" + p.delta_soc : "+" + Math.abs(p.delta_soc)} %</td>
              <td><strong>${p.pct_per_day.toFixed(2)} %/Tag</strong> (${p.kwh_per_day.toFixed(2)} kWh/d)</td>
              <td>${p.watts} W</td>
              <td><span class="tag ${p.sentry ? "tag-sentry" : "tag-sleep"}">${p.sentry ? "Wächter" : "Deep-Sleep"}</span></td>
              <td>${p.avg_temp_c !== null ? p.avg_temp_c + " °C" : "–"}</td>
            </tr>`).join("")}
        </tbody>
      </table>`;
  }

  if (!M.trips.length) {
    document.getElementById("tripsTable").innerHTML = `<p class="muted">Noch keine Fahrten protokolliert.</p>`;
  } else {
    document.getElementById("tripsTable").innerHTML = `
      <table>
        <thead><tr>
          <th>Start</th><th>Ende</th><th>Dauer</th><th>Strecke</th><th>SoC</th><th>Verbrauch</th><th>Max km/h</th><th>Ø Temp</th>
        </tr></thead>
        <tbody>
          ${M.trips.map(t => `
            <tr>
              <td>${esc(t.start_fmt)}${t.active ? ` <span class="status-dot online" style="display:inline-block;margin-left:4px"></span>` : ""}</td>
              <td>${esc(t.end_fmt)}</td>
              <td>${t.duration_min} min</td>
              <td><strong>${t.distance_km.toFixed(1)} km</strong></td>
              <td>${t.start_soc ?? "–"}% → ${t.end_soc ?? "–"}%</td>
              <td>${t.soc_used !== null ? "-" + t.soc_used + " %" : "–"}</td>
              <td>${t.max_speed_kmh} km/h</td>
              <td>${t.avg_temp_c !== null ? t.avg_temp_c + " °C" : "–"}</td>
            </tr>`).join("")}
        </tbody>
      </table>`;
  }

  const tpms = L && L.tpms_fl ? `${L.tpms_fl} / ${L.tpms_fr} / ${L.tpms_rl} / ${L.tpms_rr} bar` : "–";
  document.getElementById("telemetryDetails").innerHTML = `
    <div class="meta-box"><div class="m-k">Letzter Cloud-Sync</div><div class="m-v">${esc(snapshotBundle.synced_at_fmt || "–")}</div></div>
    <div class="meta-box"><div class="m-k">Letzter Live-Poll (Pi)</div><div class="m-v">${esc(v.last_poll_fmt)}</div></div>
    <div class="meta-box"><div class="m-k">Akkugröße (${esc(v.display_name || "Auto")})</div><div class="m-v">${v.usable_pack_kwh ?? 75} kWh</div></div>
    <div class="meta-box"><div class="m-k">Außen / Innen Temperatur</div><div class="m-v">${L ? `${L.outside_temp_c ?? "–"} °C / ${L.inside_temp_c ?? "–"} °C` : "–"}</div></div>
    <div class="meta-box"><div class="m-k">Verriegelt / Wächter / Klima</div><div class="m-v">${L ? `${L.locked ? "Verriegelt" : "Entriegelt"} · Wächter ${L.sentry_mode ? "An" : "Aus"} · Klima ${L.is_climate_on ? "An" : "Aus"}` : "–"}</div></div>
    <div class="meta-box"><div class="m-k">Reifendruck (VL/VR/HL/HR)</div><div class="m-v">${esc(tpms)}</div></div>
    <div class="meta-box"><div class="m-k">API Monat (${esc(u.month_key)})</div><div class="m-v">$${u.cost_usd.toFixed(3)} von $10.00 Frei (Cap $${u.soft_cap_usd.toFixed(2)})</div></div>
  `;
}

async function fetchSnapshot() {
  const token = getToken();
  if (!token) {
    showLoginGate();
    return;
  }
  try {
    const r = await fetch(`${API_BASE}/api/elmo/snapshot`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401) {
      setToken("");
      showLoginGate(d.error || "Sitzung abgelaufen. Bitte neu anmelden.");
      return;
    }
    if (r.status === 403) {
      showLoginGate(d.error || "Kein Admin-Zugriff für dieses Konto.");
      return;
    }
    if (!r.ok || !d.ok) {
      showLoginGate(d.error || "Fehler beim Laden.");
      return;
    }

    showDashboardView();
    if (!d.snapshot) {
      const banner = document.getElementById("alertBanner");
      banner.className = "banner warn";
      banner.innerHTML = d.hasSyncKey
        ? "Noch kein Snapshot vom ElmoPi angekommen. Sobald der Pi das erste Mal synct, erscheinen hier deine Daten."
        : "Ersteinrichtung: Klicke oben auf <strong>Sync-Key</strong>, um einen geheimen Sync-Key für deinen ElmoPi zu erzeugen.";
      return;
    }
    snapshotBundle = d.snapshot;
    renderActiveView();
  } catch {
    showLoginGate("Verbindung zum Cloudflare Worker fehlgeschlagen.");
  }
}

window.openRemoteCurve = id => {
  const curve = snapshotBundle?.by_vin?.[currentVin]?.curves?.[String(id)];
  if (!curve) return;
  const distinctSocs = new Set((curve.points || []).map(p => p.soc).filter(x => x !== null));
  curveAxis = (curve.session?.kind === "DC" && distinctSocs.size >= 2) ? "soc" : "time";
  document.querySelectorAll("#curveAxisToggle .btn-range").forEach(b => b.classList.toggle("active", b.dataset.axis === curveAxis));
  document.getElementById("chargeCurveModal").classList.remove("hidden");
  renderChargeCurve(curve);
};

// Init Theme
applyTheme(localStorage.getItem("elmopi_theme") || "dark");
document.getElementById("btnThemeToggle").addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(cur === "dark" ? "light" : "dark");
});

document.getElementById("btnReloadCaptcha").addEventListener("click", loadCaptcha);
document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  const btn = document.getElementById("btnLoginSubmit");
  const errEl = document.getElementById("loginError");
  errEl.classList.add("hidden");
  btn.disabled = true;
  btn.textContent = "Prüfe…";
  try {
    const captchaToken = `srv:${currentCaptchaChallenge}:${String(f.elements.captchaAnswer.value || "").trim()}`;
    const r = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: f.elements.username.value.trim(),
        password: f.elements.password.value,
        captchaToken
      })
    });
    const res = await r.json().catch(() => ({}));
    if (!r.ok || !res.ok || !res.token) {
      errEl.textContent = res.error || "Anmeldung fehlgeschlagen.";
      errEl.classList.remove("hidden");
      loadCaptcha();
      return;
    }
    if (res.user?.role !== "admin") {
      errEl.textContent = "Dieses Konto hat keine Admin-Rechte.";
      errEl.classList.remove("hidden");
      loadCaptcha();
      return;
    }
    setToken(res.token);
    f.elements.password.value = "";
    f.elements.captchaAnswer.value = "";
    await fetchSnapshot();
  } finally {
    btn.disabled = false;
    btn.textContent = "Anmelden";
  }
});

document.getElementById("vehicleSelect").addEventListener("change", e => {
  currentVin = e.target.value;
  renderActiveView();
});

document.querySelectorAll("#rangeGroup .btn-range").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#rangeGroup .btn-range").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentDays = Number(btn.dataset.days);
    renderActiveView();
  });
});

document.querySelectorAll("#socUnitToggle .btn-range").forEach(btn => {
  btn.classList.toggle("active", btn.dataset.unit === socUnit);
  btn.addEventListener("click", () => {
    socUnit = btn.dataset.unit;
    localStorage.setItem("elmopi_soc_unit", socUnit);
    document.querySelectorAll("#socUnitToggle .btn-range").forEach(b => b.classList.toggle("active", b.dataset.unit === socUnit));
    renderActiveView();
  });
});

document.querySelectorAll("#curveAxisToggle .btn-range").forEach(btn => {
  btn.addEventListener("click", () => {
    curveAxis = btn.dataset.axis;
    document.querySelectorAll("#curveAxisToggle .btn-range").forEach(b => b.classList.toggle("active", b.dataset.axis === curveAxis));
    if (lastCurveData) renderChargeCurve(lastCurveData);
  });
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

document.getElementById("btnRefresh").addEventListener("click", fetchSnapshot);

async function sendPiCommand(action, payload) {
  const token = getToken();
  const r = await fetch(`${API_BASE}/api/elmo/command`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ action, payload })
  });
  const res = await r.json().catch(() => ({}));
  if (!r.ok || !res.ok || !res.id) {
    throw new Error(res.error || "Befehl konnte nicht gesendet werden.");
  }
  const cmdId = res.id;
  for (let i = 0; i < 28; i++) {
    await new Promise(ok => setTimeout(ok, 1500));
    const stR = await fetch(`${API_BASE}/api/elmo/command/${cmdId}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    });
    const st = await stR.json().catch(() => ({}));
    if (st.status === "done") return st.result || { ok: true };
    if (st.status === "error") throw new Error(st.result?.error || "Fehler auf dem ElmoPi.");
  }
  throw new Error("ElmoPi hat noch nicht geantwortet – Änderung wird beim nächsten Sync übernommen.");
}

document.getElementById("btnPollNow").addEventListener("click", async () => {
  const btn = document.getElementById("btnPollNow");
  btn.disabled = true;
  btn.textContent = "Prüfe via Pi…";
  try {
    const res = await sendPiCommand("poll_now", { vin: currentVin });
    await fetchSnapshot();
    alert(res.message || "Status aktualisiert.");
  } catch (err) {
    alert(err.message || "Fehler");
  } finally {
    btn.disabled = false;
    btn.textContent = "Status prüfen";
  }
});

const settingsModal = document.getElementById("settingsModal");
document.getElementById("btnOpenSettings").addEventListener("click", () => {
  if (lastActivePayload) {
    const f = document.getElementById("settingsForm");
    Object.entries(lastActivePayload.settings || {}).forEach(([k, val]) => {
      if (f.elements[k]) f.elements[k].value = val;
    });
    const lbl = document.getElementById("packSizeLabel");
    if (lbl && lastActivePayload.vehicle?.display_name) {
      lbl.textContent = `Nutzbare Akkugröße – ${lastActivePayload.vehicle.display_name} (kWh)`;
    }
    const hint = document.getElementById("settingsVehicleHint");
    if (hint && lastActivePayload.vehicle?.display_name) {
      hint.textContent = `Preise, Akku & Zuhause gelten für „${lastActivePayload.vehicle.display_name}“ · Polling gilt global`;
    }
  }
  settingsModal.classList.remove("hidden");
});
document.getElementById("btnCloseSettings").addEventListener("click", () => settingsModal.classList.add("hidden"));
document.getElementById("settingsForm").addEventListener("submit", async e => {
  e.preventDefault();
  const btn = document.getElementById("btnSaveSettings");
  btn.disabled = true;
  btn.textContent = "Speichere auf Pi…";
  try {
    const body = Object.fromEntries(new FormData(e.target).entries());
    body.vin = currentVin;
    await sendPiCommand("update_settings", body);
    settingsModal.classList.add("hidden");
    await fetchSnapshot();
  } catch (err) {
    alert(err.message || "Fehler beim Speichern");
  } finally {
    btn.disabled = false;
    btn.textContent = "Speichern";
  }
});
document.getElementById("btnSetHome").addEventListener("click", async () => {
  const btn = document.getElementById("btnSetHome");
  btn.disabled = true;
  try {
    await sendPiCommand("update_settings", { set_home_from_latest: true, vin: currentVin });
    await fetchSnapshot();
    alert("Aktueller Standort als Zuhause gespeichert!");
  } catch (err) {
    alert(err.message || "Fehler");
  } finally {
    btn.disabled = false;
  }
});

const chargeModal = document.getElementById("chargeEditModal");
window.openChargeEdit = id => {
  const s = (lastActivePayload?.charging?.sessions || []).find(x => x.id === id);
  if (!s) return;
  const f = document.getElementById("chargeEditForm");
  f.elements.id.value = s.id;
  f.elements.kwh_billed_override.value = s.kwh_billed_override ?? "";
  f.elements.cost_eur_override.value = s.cost_eur_override ?? "";
  f.elements.location_label.value = s.location_label || "";
  f.elements.notes.value = s.notes || "";
  chargeModal.classList.remove("hidden");
};
document.getElementById("btnCloseChargeEdit").addEventListener("click", () => chargeModal.classList.add("hidden"));
document.getElementById("chargeEditForm").addEventListener("submit", async e => {
  e.preventDefault();
  const btn = document.getElementById("btnSaveChargeEdit");
  btn.disabled = true;
  btn.textContent = "Speichere auf Pi…";
  try {
    const data = Object.fromEntries(new FormData(e.target).entries());
    data.vin = currentVin;
    await sendPiCommand("update_charge", data);
    chargeModal.classList.add("hidden");
    await fetchSnapshot();
  } catch (err) {
    alert(err.message || "Fehler beim Speichern");
  } finally {
    btn.disabled = false;
    btn.textContent = "Übernehmen";
  }
});
document.getElementById("btnLogout").addEventListener("click", () => {
  setToken("");
  snapshotBundle = null;
  showLoginGate();
});

const curveModal = document.getElementById("chargeCurveModal");
document.getElementById("btnCloseCurve").addEventListener("click", () => { hideTooltip(); curveModal.classList.add("hidden"); });
curveModal.addEventListener("click", e => { if (e.target === curveModal) { hideTooltip(); curveModal.classList.add("hidden"); } });

const syncModal = document.getElementById("syncKeyModal");
document.getElementById("btnSyncKey").addEventListener("click", () => {
  document.getElementById("syncKeyResult").classList.add("hidden");
  syncModal.classList.remove("hidden");
});
document.getElementById("btnCloseSyncKey").addEventListener("click", () => syncModal.classList.add("hidden"));
document.getElementById("btnGenerateSyncKey").addEventListener("click", async () => {
  const btn = document.getElementById("btnGenerateSyncKey");
  btn.disabled = true;
  try {
    const r = await fetch(`${API_BASE}/api/elmo/sync-token`, {
      method: "POST",
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    const res = await r.json();
    const box = document.getElementById("syncKeyResult");
    if (res.ok && res.token) {
      box.innerHTML = `<strong>Neuer Sync-Key (nur einmal sichtbar):</strong><code>${esc(res.token)}</code>`;
      box.classList.remove("hidden");
    } else {
      alert(res.error || "Fehler beim Erzeugen");
    }
  } finally {
    btn.disabled = false;
  }
});

fetchSnapshot();
setInterval(fetchSnapshot, 120000);
