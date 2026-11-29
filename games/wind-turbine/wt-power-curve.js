import { TURBINE_SPECS, computeTurbineTelemetry } from './wt-data.js?v=0.2.0';

export function createPowerCurve(doc, setWindSpeed) {
  const chartSvg = doc.getElementById('wt-power-chart');
  const chartW = 320;
  const chartH = 152;
  const pad = { left: 36, right: 12, top: 14, bottom: 26 };
  const plotW = chartW - pad.left - pad.right;
  const plotH = chartH - pad.top - pad.bottom;

  function xForWind(v) {
    return pad.left + (v / TURBINE_SPECS.maxWindSpeed) * plotW;
  }
  function yForPower(mw) {
    return pad.top + plotH - (mw / TURBINE_SPECS.ratedPowerMW) * plotH;
  }

  function buildPowerCurveChart() {
    if (!chartSvg) return;
    const samples = [];
    for (let v = 0; v <= TURBINE_SPECS.maxWindSpeed; v += 0.25) {
      const t = computeTurbineTelemetry(v);
      samples.push({ v, mw: t.powerMW });
    }
    const linePath = samples
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'}${xForWind(s.v).toFixed(1)},${yForPower(s.mw).toFixed(1)}`)
      .join(' ');
    const areaPath =
      `${linePath} L${xForWind(TURBINE_SPECS.maxWindSpeed).toFixed(1)},${yForPower(0).toFixed(1)} ` +
      `L${xForWind(0).toFixed(1)},${yForPower(0).toFixed(1)} Z`;

    const xCutIn = xForWind(TURBINE_SPECS.cutInSpeed);
    const xRated = xForWind(TURBINE_SPECS.ratedSpeed);
    const xCutOut = xForWind(TURBINE_SPECS.cutOutSpeed);

    chartSvg.innerHTML = `
      <defs>
        <linearGradient id="wtCurveFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2563eb" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#2563eb" stop-opacity="0.03" />
        </linearGradient>
      </defs>
      <!-- Betriebsregionen -->
      <rect x="${xRated.toFixed(1)}" y="${pad.top}" width="${(xCutOut - xRated).toFixed(1)}" height="${plotH}" class="chart-zone-rated" />
      <rect x="${xCutOut.toFixed(1)}" y="${pad.top}" width="${(xForWind(28) - xCutOut).toFixed(1)}" height="${plotH}" class="chart-zone-cutout" />
      <!-- Horizontale Hilfslinien -->
      ${[0, 1.2, 2.4, 3.6]
        .map(mw => {
          const y = yForPower(mw).toFixed(1);
          return `<line x1="${pad.left}" y1="${y}" x2="${chartW - pad.right}" y2="${y}" class="chart-grid" />
            <text x="${pad.left - 6}" y="${Number(y) + 3.5}" text-anchor="end" class="chart-axis-text">${mw.toFixed(1)}</text>`;
        })
        .join('')}
      <!-- Vertikale Marker (Anlauf, Nenn, Abschalt) -->
      <line x1="${xCutIn.toFixed(1)}" y1="${pad.top}" x2="${xCutIn.toFixed(1)}" y2="${pad.top + plotH}" class="chart-marker-line" />
      <line x1="${xRated.toFixed(1)}" y1="${pad.top}" x2="${xRated.toFixed(1)}" y2="${pad.top + plotH}" class="chart-marker-line" />
      <line x1="${xCutOut.toFixed(1)}" y1="${pad.top}" x2="${xCutOut.toFixed(1)}" y2="${pad.top + plotH}" class="chart-marker-line danger" />
      <!-- Fläche & Kurve -->
      <g id="wt-yaw-curve"><path d="${areaPath}" fill="url(#wtCurveFill)" />
      <path d="${linePath}" fill="none" class="chart-curve-line" /></g>
      <!-- X-Achsen-Labels -->
      ${[0, 3, 12, 20, 25]
        .map(v => `<text x="${xForWind(v).toFixed(1)}" y="${chartH - 7}" text-anchor="middle" class="chart-axis-text">${v}</text>`)
        .join('')}
      <text x="${pad.left + 2}" y="${pad.top + 10}" class="chart-unit-text">MW</text>
      <text x="${chartW - 4}" y="${chartH - 7}" text-anchor="end" class="chart-unit-text">m/s</text>
      <!-- Live-Betriebspunkt -->
      <line id="wt-chart-vline" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" class="chart-live-guide" />
      <circle id="wt-chart-dot-ring" cx="0" cy="0" r="8" class="chart-live-ring" />
      <circle id="wt-chart-dot" cx="0" cy="0" r="4.5" class="chart-live-dot" />
    `;

    // Klick & Drag direkt auf dem Chart steuert die Windgeschwindigkeit!
    let dragging = false;
    function scrub(e) {
      const rect = chartSvg.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * chartW;
      const ratio = Math.max(0, Math.min(1, (relX - pad.left) / plotW));
      setWindSpeed(Math.round(ratio * TURBINE_SPECS.maxWindSpeed * 2) / 2);
    }
    chartSvg.addEventListener('pointerdown', e => {
      dragging = true;
      chartSvg.setPointerCapture(e.pointerId);
      scrub(e);
    });
    chartSvg.addEventListener('pointermove', e => {
      if (dragging) scrub(e);
    });
    chartSvg.addEventListener('pointerup', () => {
      dragging = false;
    });
    chartSvg.addEventListener('pointercancel', () => {
      dragging = false;
    });
    chartSvg.addEventListener('lostpointercapture', () => {
      dragging = false;
    });
  }

  function updatePowerCurveMarker(telemetry) {
    doc.getElementById('wt-yaw-curve')?.setAttribute('transform', `translate(0 ${yForPower(0)*(1-telemetry.yawFactor)}) scale(1 ${telemetry.yawFactor})`);
    const cx = xForWind(telemetry.windSpeed).toFixed(1);
    const cy = yForPower(telemetry.powerMW).toFixed(1);
    const vline = doc.getElementById('wt-chart-vline');
    const dot = doc.getElementById('wt-chart-dot');
    const ring = doc.getElementById('wt-chart-dot-ring');
    if (vline) {
      vline.setAttribute('x1', cx);
      vline.setAttribute('x2', cx);
    }
    if (dot) {
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
    }
    if (ring) {
      ring.setAttribute('cx', cx);
      ring.setAttribute('cy', cy);
    }
  }

  buildPowerCurveChart();
  return updatePowerCurveMarker;
}
