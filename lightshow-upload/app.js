(() => {
  'use strict';

  /**
   * HIER die URL deines deployten Cloudflare Workers eintragen (ohne abschließenden Slash).
   * Beispiel: 'https://lightshow-upload.deinname.workers.dev'
   */
  const WORKER_URL = 'https://lightshow-upload.hunterjoeing.workers.dev';

  // Striktes Vielfaches von 256 KB (Google Resumable Upload Requirement): 8 MB
  const CHUNK_SIZE = 8 * 1024 * 1024;
  const MAX_FILE_SIZE = 5 * 1024 * 1024 * 1024; // 5 GB
  const MAX_RETRIES_PER_CHUNK = 3;

  const ALLOWED_VIDEO_EXTENSIONS = new Set([
    'mp4', 'mov', 'm4v', 'webm', 'mkv', 'avi', '3gp', '3g2', 'mts', 'm2ts', 'wmv', 'mpeg', 'mpg',
  ]);

  // Einladungslink-Parameter (?event=huchenfeld&key=a7x9k2) – komplett unsichtbar für Teilnehmer
  const params = new URLSearchParams(window.location.search);
  const urlEvent = (params.get('event') || '').trim().toLowerCase();
  const urlKey = (params.get('key') || '').trim();

  const form = document.getElementById('upload-form');
  const eventHeading = document.getElementById('event-heading');
  const eventField = document.getElementById('event-field');
  const eventSelect = document.getElementById('event-select');
  const nameInput = document.getElementById('uploader-name');
  const locationInput = document.getElementById('location-input');
  const chipsContainer = document.getElementById('location-chips');
  const fileDrop = document.getElementById('file-drop');
  const fileInput = document.getElementById('video-input');
  const fileListEl = document.getElementById('file-list');
  const consentCheck = document.getElementById('consent-check');
  const submitBtn = document.getElementById('submit-btn');

  const progressPanel = document.getElementById('progress-panel');
  const progressLabel = document.getElementById('progress-label');
  const progressPercent = document.getElementById('progress-percent');
  const progressBar = document.getElementById('progress-bar');
  const progressBytes = document.getElementById('progress-bytes');
  const statusBanner = document.getElementById('status-banner');
  const keepOpenWarning = document.getElementById('keep-open-warning');

  /** @type {Array<{id: string, file: File, status: string, detail: string}>} */
  let queue = [];
  let isUploading = false;
  let wakeLockSentinel = null;
  let selectedEvent = urlEvent;

  function workerConfigured() {
    return Boolean(WORKER_URL && !WORKER_URL.includes('REPLACE_WITH_YOUR_WORKER_URL'));
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0,0 MB';
    const mb = bytes / (1024 * 1024);
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(2).replace('.', ',')} GB`;
    }
    return `${mb.toFixed(1).replace('.', ',')} MB`;
  }

  function inferMimeType(file) {
    const raw = String(file.type || '').split(';')[0].trim().toLowerCase();
    if (raw.startsWith('video/')) return raw;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (ext === 'mov') return 'video/quicktime';
    if (ext === 'webm') return 'video/webm';
    if (ext === 'mkv') return 'video/x-matroska';
    if (ext === 'avi') return 'video/x-msvideo';
    if (ALLOWED_VIDEO_EXTENSIONS.has(ext)) return 'video/mp4';
    return '';
  }

  function isVideoFile(file) {
    return Boolean(inferMimeType(file));
  }

  function showStatus(message, kind = 'info') {
    statusBanner.textContent = message;
    statusBanner.className = `status-banner ${kind}`;
    statusBanner.hidden = false;
  }

  function clearStatus() {
    statusBanner.hidden = true;
    statusBanner.textContent = '';
  }

  function applyEventHeading(label) {
    if (!label) return;
    eventHeading.textContent = label;
    document.title = `Video-Upload · ${label}`;
  }

  async function loadEvents() {
    if (!urlEvent) {
      eventField.hidden = false;
    }

    if (!workerConfigured()) {
      if (!urlEvent) {
        eventSelect.innerHTML = '<option value="">Upload-Server noch nicht eingerichtet</option>';
      }
      return;
    }

    try {
      const resp = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/api/events`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const events = Array.isArray(data.events) ? data.events : [];

      if (urlEvent) {
        const match = events.find((e) => e.id === urlEvent);
        if (match) {
          applyEventHeading(match.label);
          selectedEvent = match.id;
          eventField.hidden = true;
        } else {
          eventField.hidden = false;
          populateSelect(events);
          showStatus('Dieser Einladungslink ist nicht mehr aktiv oder ungültig.', 'error');
        }
      } else {
        populateSelect(events);
      }
    } catch {
      if (!urlEvent) {
        eventSelect.innerHTML = '<option value="">Events konnten nicht geladen werden</option>';
      }
    }

    updateSubmitState();
  }

  function populateSelect(events) {
    eventSelect.innerHTML = '';
    if (events.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Aktuell kein Event offen';
      eventSelect.appendChild(opt);
      selectedEvent = '';
      return;
    }

    if (events.length > 1) {
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = 'Bitte Event wählen …';
      eventSelect.appendChild(placeholder);
    }

    for (const ev of events) {
      const opt = document.createElement('option');
      opt.value = ev.id;
      opt.textContent = ev.label;
      eventSelect.appendChild(opt);
    }

    if (events.length === 1) {
      eventSelect.value = events[0].id;
      selectedEvent = events[0].id;
      applyEventHeading(events[0].label);
      eventField.hidden = true;
    }
  }

  async function requestWakeLock() {
    if (!('wakeLock' in navigator)) return;
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
    } catch {
      wakeLockSentinel = null;
    }
  }

  async function releaseWakeLock() {
    if (!wakeLockSentinel) return;
    try {
      await wakeLockSentinel.release();
    } catch {
      // ignorieren
    }
    wakeLockSentinel = null;
  }

  function statusLabel(status) {
    switch (status) {
      case 'uploading': return 'Lädt hoch';
      case 'retry': return 'Neuer Versuch';
      case 'done': return 'Fertig';
      case 'error': return 'Fehler';
      default: return 'Bereit';
    }
  }

  function renderQueue() {
    fileListEl.innerHTML = '';
    for (const item of queue) {
      const li = document.createElement('li');
      li.className = 'file-item';

      const info = document.createElement('div');
      info.className = 'file-item-info';

      const name = document.createElement('span');
      name.className = 'file-item-name';
      name.textContent = item.file.name;

      const meta = document.createElement('span');
      meta.className = 'file-item-meta';
      meta.textContent = item.detail
        ? `${formatBytes(item.file.size)} · ${item.detail}`
        : formatBytes(item.file.size);

      info.appendChild(name);
      info.appendChild(meta);

      const badge = document.createElement('span');
      badge.className = `file-status ${item.status}`;
      badge.textContent = statusLabel(item.status);

      li.appendChild(info);
      li.appendChild(badge);

      if (!isUploading && item.status !== 'done') {
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'file-remove';
        removeBtn.setAttribute('aria-label', `${item.file.name} entfernen`);
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', () => {
          queue = queue.filter((q) => q.id !== item.id);
          renderQueue();
          updateSubmitState();
        });
        li.appendChild(removeBtn);
      }

      fileListEl.appendChild(li);
    }
  }

  function updateSubmitState() {
    const pendingCount = queue.filter((q) => q.status === 'pending' || q.status === 'error').length;
    const ready =
      !isUploading &&
      Boolean(selectedEvent) &&
      nameInput.value.trim().length >= 2 &&
      locationInput.value.trim().length >= 2 &&
      pendingCount > 0 &&
      consentCheck.checked;

    submitBtn.disabled = !ready;

    if (isUploading) {
      submitBtn.textContent = 'Upload läuft …';
    } else if (pendingCount > 1) {
      submitBtn.textContent = `${pendingCount} Videos hochladen`;
    } else {
      submitBtn.textContent = 'Video jetzt hochladen';
    }
  }

  function addFiles(fileList) {
    clearStatus();
    const skipped = [];

    for (const file of Array.from(fileList || [])) {
      if (!isVideoFile(file)) {
        skipped.push(`${file.name} (kein Video)`);
        continue;
      }
      if (file.size <= 0) {
        skipped.push(`${file.name} (leer)`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        skipped.push(`${file.name} (über 5 GB)`);
        continue;
      }
      const duplicate = queue.some(
        (q) =>
          q.status !== 'done' &&
          q.file.name === file.name &&
          q.file.size === file.size &&
          q.file.lastModified === file.lastModified
      );
      if (duplicate) continue;

      queue.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        status: 'pending',
        detail: '',
      });
    }

    if (skipped.length > 0) {
      showStatus(`Übersprungen: ${skipped.join(', ')}.`, 'error');
    }

    fileInput.value = '';
    renderQueue();
    updateSubmitState();
  }

  function setProgress(label, loadedBytes, totalBytes) {
    const safeTotal = Math.max(1, totalBytes);
    const clampedLoaded = Math.max(0, Math.min(loadedBytes, safeTotal));
    const pct = Math.min(100, Math.round((clampedLoaded / safeTotal) * 100));

    progressLabel.textContent = label;
    progressPercent.textContent = `${pct} %`;
    progressBar.style.width = `${pct}%`;
    progressBytes.textContent = `${formatBytes(clampedLoaded)} von ${formatBytes(totalBytes)}`;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function parseLastByteFromRange(rangeHeader) {
    if (!rangeHeader) return null;
    const match = /bytes=\d+-(\d+)/i.exec(rangeHeader);
    return match ? Number(match[1]) : null;
  }

  async function initUploadSession(file, mimeType) {
    if (!workerConfigured()) {
      throw new Error('Die Upload-Server-URL (WORKER_URL) ist noch nicht eingetragen.');
    }

    const resp = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/api/init-upload`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: selectedEvent,
        key: urlKey,
        name: nameInput.value.trim(),
        location: locationInput.value.trim(),
        filename: file.name,
        mimeType,
        size: file.size,
      }),
    });

    let data = {};
    try {
      data = await resp.json();
    } catch {
      data = {};
    }

    if (!resp.ok) {
      const err = new Error(data.error || `Upload-Start fehlgeschlagen (HTTP ${resp.status}).`);
      err.status = resp.status;
      throw err;
    }

    if (!data.uploadUrl) {
      throw new Error('Der Server hat keine Upload-URL zurückgegeben.');
    }

    return data;
  }

  async function notifyUploadComplete(info) {
    if (!workerConfigured() || !info?.fileId) return;
    try {
      await fetch(`${WORKER_URL.replace(/\/+$/, '')}/api/complete-upload`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        keepalive: true,
        body: JSON.stringify({
          event: selectedEvent,
          key: urlKey,
          fileId: info.fileId,
          fileName: info.fileName || '',
          name: nameInput.value.trim(),
          location: locationInput.value.trim(),
          size: info.size || 0,
        }),
      });
    } catch {
      // Benachrichtigung ist Best-Effort – der erfolgreiche Upload bleibt davon unberührt
    }
  }

  function uploadChunkOnce(uploadUrl, chunk, start, end, total, mimeType, onChunkProgress) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('PUT', uploadUrl, true);
      xhr.setRequestHeader('Content-Type', mimeType);
      xhr.setRequestHeader('Content-Range', `bytes ${start}-${end}/${total}`);

      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable) {
          onChunkProgress(ev.loaded);
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200 || xhr.status === 201) {
          let driveFile = {};
          try {
            driveFile = JSON.parse(xhr.responseText || '{}') || {};
          } catch {
            driveFile = {};
          }
          resolve({
            done: true,
            nextOffset: total,
            fileId: typeof driveFile.id === 'string' ? driveFile.id : '',
            fileName: typeof driveFile.name === 'string' ? driveFile.name : '',
          });
          return;
        }
        if (xhr.status === 308) {
          const lastByte = parseLastByteFromRange(xhr.getResponseHeader('Range'));
          resolve({
            done: false,
            nextOffset: lastByte !== null ? lastByte + 1 : end + 1,
          });
          return;
        }
        const retryable = xhr.status === 429 || xhr.status >= 500;
        const err = new Error(`Upload-Chunk abgelehnt (HTTP ${xhr.status}).`);
        err.retryable = retryable;
        reject(err);
      };

      xhr.onerror = () => {
        const err = new Error('Netzwerkfehler während des Uploads.');
        err.retryable = true;
        reject(err);
      };

      xhr.ontimeout = () => {
        const err = new Error('Zeitüberschreitung beim Senden eines Datenpakets.');
        err.retryable = true;
        reject(err);
      };

      xhr.send(chunk);
    });
  }

  async function uploadSingleFile(item, index, totalCount) {
    const file = item.file;
    const mimeType = inferMimeType(file) || 'video/mp4';
    const prefix = totalCount > 1 ? `[${index + 1}/${totalCount}] ` : '';

    item.status = 'uploading';
    item.detail = 'Starte Upload …';
    renderQueue();
    setProgress(`${prefix}${file.name}`, 0, file.size);

    const { uploadUrl, fileName: initFileName } = await initUploadSession(file, mimeType);

    let offset = 0;
    const total = file.size;
    let completedFileId = '';
    let completedFileName = initFileName || file.name;

    while (offset < total) {
      const endExclusive = Math.min(offset + CHUNK_SIZE, total);
      const endInclusive = endExclusive - 1;
      const chunk = file.slice(offset, endExclusive);

      let result = null;
      let lastError = null;

      for (let attempt = 1; attempt <= MAX_RETRIES_PER_CHUNK; attempt++) {
        try {
          if (attempt > 1) {
            item.status = 'retry';
            item.detail = `Verbindungsfehler – Versuch ${attempt}/${MAX_RETRIES_PER_CHUNK}`;
            renderQueue();
            await sleep(1000 * attempt);
            item.status = 'uploading';
            item.detail = '';
            renderQueue();
          }

          result = await uploadChunkOnce(
            uploadUrl,
            chunk,
            offset,
            endInclusive,
            total,
            mimeType,
            (chunkLoaded) => {
              setProgress(`${prefix}${file.name}`, offset + chunkLoaded, total);
            }
          );
          lastError = null;
          break;
        } catch (err) {
          lastError = err;
          if (!err.retryable) break;
        }
      }

      if (lastError) {
        throw lastError;
      }

      offset = result.nextOffset;
      setProgress(`${prefix}${file.name}`, offset, total);

      if (result.done) {
        completedFileId = result.fileId || '';
        completedFileName = result.fileName || completedFileName;
        break;
      }
    }

    item.status = 'done';
    item.detail = 'Erfolgreich gespeichert';
    renderQueue();

    await notifyUploadComplete({
      fileId: completedFileId,
      fileName: completedFileName,
      size: total,
    });
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (isUploading) return;

    const targets = queue.filter((q) => q.status === 'pending' || q.status === 'error');
    if (targets.length === 0) return;

    isUploading = true;
    clearStatus();
    progressPanel.hidden = false;
    keepOpenWarning.hidden = false;
    updateSubmitState();
    renderQueue();
    await requestWakeLock();

    let okCount = 0;
    let failCount = 0;

    for (let i = 0; i < targets.length; i++) {
      const item = targets[i];
      try {
        await uploadSingleFile(item, i, targets.length);
        okCount++;
      } catch (err) {
        item.status = 'error';
        item.detail = err?.message || 'Upload fehlgeschlagen';
        renderQueue();
        failCount++;
        if (err?.status === 401 || err?.status === 403 || err?.status === 404) {
          break;
        }
      }
    }

    await releaseWakeLock();
    isUploading = false;
    keepOpenWarning.hidden = true;
    renderQueue();
    updateSubmitState();

    if (failCount === 0 && okCount > 0) {
      showStatus(
        okCount === 1
          ? 'Vielen Dank! Dein Video wurde sicher hochgeladen. Du kannst jetzt noch ein weiteres Video hinzufügen.'
          : `Vielen Dank! Alle ${okCount} Videos wurden sicher hochgeladen.`,
        'success'
      );
    } else if (okCount > 0 && failCount > 0) {
      showStatus(
        `${okCount} Video(s) hochgeladen, ${failCount} fehlgeschlagen. Du kannst den Upload für die fehlgeschlagenen Dateien einfach erneut starten.`,
        'error'
      );
    } else {
      const firstErr = targets.find((t) => t.status === 'error')?.detail || 'Bitte versuche es erneut.';
      showStatus(`Upload fehlgeschlagen: ${firstErr}`, 'error');
    }
  }

  // Events
  eventSelect.addEventListener('change', () => {
    selectedEvent = eventSelect.value;
    const selectedOpt = eventSelect.options[eventSelect.selectedIndex];
    if (selectedEvent && selectedOpt) {
      applyEventHeading(selectedOpt.textContent);
    }
    updateSubmitState();
  });

  chipsContainer.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.chip');
    if (!btn) return;
    locationInput.value = btn.dataset.value || '';
    for (const c of chipsContainer.querySelectorAll('.chip')) {
      c.classList.toggle('is-active', c === btn);
    }
    updateSubmitState();
  });

  locationInput.addEventListener('input', () => {
    const val = locationInput.value.trim().toLowerCase();
    for (const c of chipsContainer.querySelectorAll('.chip')) {
      c.classList.toggle('is-active', (c.dataset.value || '').toLowerCase() === val);
    }
    updateSubmitState();
  });

  for (const el of [nameInput, consentCheck]) {
    el.addEventListener('input', updateSubmitState);
    el.addEventListener('change', updateSubmitState);
  }

  fileInput.addEventListener('change', () => addFiles(fileInput.files));

  ['dragenter', 'dragover'].forEach((type) => {
    fileDrop.addEventListener(type, (ev) => {
      ev.preventDefault();
      fileDrop.classList.add('is-dragover');
    });
  });

  ['dragleave', 'drop'].forEach((type) => {
    fileDrop.addEventListener(type, (ev) => {
      ev.preventDefault();
      fileDrop.classList.remove('is-dragover');
    });
  });

  fileDrop.addEventListener('drop', (ev) => {
    if (ev.dataTransfer?.files?.length) {
      addFiles(ev.dataTransfer.files);
    }
  });

  form.addEventListener('submit', handleSubmit);
  loadEvents();
  updateSubmitState();
})();
