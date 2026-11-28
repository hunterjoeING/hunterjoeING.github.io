// Graphics settings persistence, quality profiles & ⚙-menu controller for Bastion 3D Tower Defense
// Zero Three.js dependency; works cleanly in both browser and Node unit tests.

export const SETTINGS_STORAGE_KEY = 'bastion_td_settings';

export const QUALITY_PRESETS = {
  low: {
    label: 'Niedrig',
    dprCap: 1.25,
    shadowMapSize: 512,
    particleScale: 0.45,
    defaultShadows: false,
    defaultBloom: false,
    defaultAo: false,
    allowAo: false
  },
  medium: {
    label: 'Mittel',
    dprCap: 1.65,
    shadowMapSize: 1024,
    particleScale: 0.8,
    defaultShadows: true,
    defaultBloom: true,
    defaultAo: true,
    allowAo: true
  },
  high: {
    label: 'Hoch',
    dprCap: 2.0,
    shadowMapSize: 2048,
    particleScale: 1.0,
    defaultShadows: true,
    defaultBloom: true,
    defaultAo: true,
    allowAo: true
  }
};

export function detectDefaultQuality(win) {
  const width = win?.innerWidth || 1280;
  if (width < 768) return 'medium';
  return 'high';
}

export function normalizeSettings(raw, defaultQuality = 'high') {
  const quality = QUALITY_PRESETS[raw?.quality] ? raw.quality : defaultQuality;
  const preset = QUALITY_PRESETS[quality];
  const shadows = typeof raw?.shadows === 'boolean' ? raw.shadows : preset.defaultShadows;
  const bloom = typeof raw?.bloom === 'boolean' ? raw.bloom : preset.defaultBloom;
  const rawAo = typeof raw?.ao === 'boolean' ? raw.ao : preset.defaultAo;
  const ao = preset.allowAo ? rawAo : false;
  return { quality, shadows, bloom, ao };
}

export function loadTDSettings(win) {
  const defQ = detectDefaultQuality(win);
  let saved = null;
  try {
    const raw = win?.localStorage?.getItem(SETTINGS_STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch {
    /* Storage unavailable */
  }
  return normalizeSettings(saved, defQ);
}

export function saveTDSettings(win, settings) {
  try {
    win?.localStorage?.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    /* Keep session choice */
  }
}

export function resolveGraphicsProfile(settings, win) {
  const norm = normalizeSettings(settings, detectDefaultQuality(win));
  const preset = QUALITY_PRESETS[norm.quality];
  const isMobile = (win?.innerWidth || 1280) < 768;
  const shadowSize = isMobile && norm.quality === 'high' ? 1024 : preset.shadowMapSize;
  return {
    quality: norm.quality,
    dprCap: isMobile ? Math.min(preset.dprCap, 2.0) : preset.dprCap,
    shadows: norm.shadows,
    shadowMapSize: shadowSize,
    bloom: norm.bloom,
    ao: preset.allowAo && norm.ao,
    allowAo: preset.allowAo,
    particleScale: preset.particleScale
  };
}

export function createTDSettingsMenu(doc, win, onChange) {
  const settings = loadTDSettings(win);
  const byId = (id) => doc.getElementById(id);
  const toggleBtn = byId('td-btn-settings');
  const panel = byId('td-settings-panel');
  const qualityRadios = Array.from(doc.querySelectorAll('[name="td-quality"]'));
  const shadowsEl = byId('td-opt-shadows');
  const bloomEl = byId('td-opt-bloom');
  const aoEl = byId('td-opt-ao');
  const aoRow = byId('td-opt-ao-row');
  const fpsEl = byId('td-settings-fps');

  let fpsSince = null;
  let fpsFrames = 0;

  function syncUI() {
    const preset = QUALITY_PRESETS[settings.quality];
    for (const r of qualityRadios) {
      r.checked = r.value === settings.quality;
    }
    if (shadowsEl) shadowsEl.checked = settings.shadows;
    if (bloomEl) bloomEl.checked = settings.bloom;
    if (aoEl) {
      aoEl.checked = preset.allowAo && settings.ao;
      aoEl.disabled = !preset.allowAo;
    }
    if (aoRow) {
      aoRow.classList.toggle('is-disabled', !preset.allowAo);
    }
  }

  function applyAndSave() {
    syncUI();
    saveTDSettings(win, settings);
    if (typeof onChange === 'function') {
      onChange(resolveGraphicsProfile(settings, win));
    }
  }

  for (const r of qualityRadios) {
    r.addEventListener('change', () => {
      if (!r.checked) return;
      const q = r.value;
      const preset = QUALITY_PRESETS[q];
      if (!preset) return;
      settings.quality = q;
      settings.shadows = preset.defaultShadows;
      settings.bloom = preset.defaultBloom;
      settings.ao = preset.defaultAo;
      applyAndSave();
    });
  }

  if (shadowsEl) {
    shadowsEl.addEventListener('change', () => {
      settings.shadows = shadowsEl.checked;
      applyAndSave();
    });
  }
  if (bloomEl) {
    bloomEl.addEventListener('change', () => {
      settings.bloom = bloomEl.checked;
      applyAndSave();
    });
  }
  if (aoEl) {
    aoEl.addEventListener('change', () => {
      if (QUALITY_PRESETS[settings.quality].allowAo) {
        settings.ao = aoEl.checked;
        applyAndSave();
      }
    });
  }

  function resetFps() {
    fpsSince = null;
    fpsFrames = 0;
    if (fpsEl) fpsEl.textContent = '–';
  }

  function close(restoreFocus = false) {
    if (!panel || panel.hidden) return false;
    panel.hidden = true;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus && toggleBtn) toggleBtn.focus();
    return true;
  }

  if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (close(true)) return;
      panel.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      syncUI();
      resetFps();
    });

    const onOutside = (ev) => {
      if (!panel.hidden && !panel.contains(ev.target) && !toggleBtn.contains(ev.target)) {
        close(false);
      }
    };
    doc.addEventListener('click', onOutside);
    doc.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && !panel.hidden) close(true);
    });
    doc.addEventListener('visibilitychange', resetFps);
  }

  // Initial sync & callback
  syncUI();
  if (typeof onChange === 'function') {
    onChange(resolveGraphicsProfile(settings, win));
  }

  function frame(now) {
    if (!panel || panel.hidden || doc.hidden) return;
    if (fpsSince === null) {
      fpsSince = now;
      return;
    }
    fpsFrames++;
    if (now - fpsSince < 500) return;
    if (fpsEl) fpsEl.textContent = String(Math.round((fpsFrames * 1000) / (now - fpsSince)));
    fpsSince = now;
    fpsFrames = 0;
  }

  return {
    getProfile: () => resolveGraphicsProfile(settings, win),
    close,
    frame
  };
}
