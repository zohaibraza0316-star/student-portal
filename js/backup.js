// ==========================================
// JSON BACKUP, RESTORE (WITH CONFIRM POPUP) & CSV EXPORT
// ==========================================
const btnBackupJson = document.getElementById('btnBackupJson');
if (btnBackupJson) {
  btnBackupJson.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `raza_tutors_backup_${getTodayDateStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Full JSON Backup Downloaded!');
  });
}

const inputRestoreJson = document.getElementById('inputRestoreJson');
if (inputRestoreJson) {
  inputRestoreJson.addEventListener('change', (e) => {
    const input = e.target;
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const imported = JSON.parse(String(ev.target.result));
        if (imported && Array.isArray(imported.students)) {
          const ok = await showConfirmModal({
            title: 'Restore Backup File?',
            message: `Is backup mein ${imported.students.length} students hain. Restore karne se mojooda data is backup se replace ho kar Firebase par sync ho jayega. Kya aap jari rakhna chahte hain?`,
            confirmText: 'Haan, Restore Karein',
            variant: 'primary'
          });
          if (!ok) {
            input.value = '';
            return;
          }
          state = normalizeLoadedState(imported);
          await saveState();
          renderAll();
          showToast('Backup successfully restored & synced!');
        } else {
          showToast('Invalid backup JSON file.');
        }
      } catch (err) {
        showToast('Failed to parse backup file.');
      } finally {
        input.value = '';
      }
    };
    reader.readAsText(file);
  });
}

const btnExportCsv = document.getElementById('btnExportCsv');
if (btnExportCsv) {
  btnExportCsv.addEventListener('click', () => {
    const feeMonthEl = document.getElementById('feeMonthInput');
    const monthKey = (feeMonthEl && feeMonthEl.value) || getCurrentMonthStr();
    const headers = ['Roll No', 'Name', 'Country', 'Batch', 'Course', 'Phone', 'Currency', 'Fee', `Status (${monthKey})`];
    const rows = state.students.map(s => [
      s.rollNo,
      s.name,
      s.notes || '',
      s.className || '',
      s.subjects || '',
      s.phone || '',
      s.currency || 'PKR',
      s.monthlyFee || 0,
      (state.fees[monthKey] && state.fees[monthKey][s.id]) ? state.fees[monthKey][s.id].status : 'Pending'
    ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `raza_tutors_${monthKey}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });
}

// ==========================================
// EXISTING PHOTO OPTIMIZER & DUPLICATE CLEANER
// ==========================================
const IMG_COMPRESS_MAX_DIM = 1000;
const IMG_COMPRESS_QUALITY = 0.65;
const IMG_SKIP_UNDER_CHARS = 60000;

function compressImageDataUrl(dataUrl, maxDim = IMG_COMPRESS_MAX_DIM, quality = IMG_COMPRESS_QUALITY) {
  return new Promise((resolve) => {
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      resolve(dataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(dataUrl);
          return;
        }
        const scale = Math.min(1, maxDim / Math.max(w, h));
        const targetW = Math.max(1, Math.round(w * scale));
        const targetH = Math.max(1, Math.round(h * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed.length < dataUrl.length ? compressed : dataUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

async function runOptimizeAllPhotos(btn) {
  const ok = await showConfirmModal({
    title: 'Sab Purani Photos Optimize Karein?',
    message: 'Yeh bhaari photos ko readable JPEG mein compress aur Sabaq ki duplicate copies clean kar dega. Academy logo skip hoga.',
    confirmText: 'Haan, Optimize Karein',
    variant: 'primary'
  });
  if (!ok) return;

  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = '🗜️ Scanning...';

  try {
    const rawFromDb = (await idbGetState()) || state;
    const beforeLen = new Blob([JSON.stringify(rawFromDb)]).size;

    const cloned = normalizeLoadedState(JSON.parse(JSON.stringify(state)));
    let compressedCount = 0;
    let scannedCount = 0;

    async function walk(node, keyName) {
      if (typeof node === 'string') {
        if (!node.startsWith('data:image/')) return node;
        scannedCount++;
        if (keyName && /logo/i.test(keyName)) return node;
        if (node.length < IMG_SKIP_UNDER_CHARS) return node;

        btn.textContent = `🗜️ Optimizing (${scannedCount})...`;
        const optimized = await compressImageDataUrl(node);
        if (optimized.length < node.length) {
          compressedCount++;
          return optimized;
        }
        return node;
      }

      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
          node[i] = await walk(node[i], keyName);
        }
        return node;
      }

      if (node && typeof node === 'object') {
        const keys = Object.keys(node);
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i];
          node[k] = await walk(node[k], k);
        }
        return node;
      }

      return node;
    }

    await walk(cloned, '');

    const afterLen = new Blob([JSON.stringify(cloned)]).size;
    const beforeMB = (beforeLen / (1024 * 1024)).toFixed(2);
    const afterMB = (afterLen / (1024 * 1024)).toFixed(2);

    if (compressedCount === 0 && afterLen >= beforeLen) {
      showToast(`Sab photos aur duplicates pehle se optimized hain (${afterMB} MB).`);
      return;
    }

    state = cloned;
    await saveState();
    renderAll();
    if (typeof checkOfflineDiagnostics === 'function') checkOfflineDiagnostics();

    showToast(`Optimized! (${beforeMB} MB se ${afterMB} MB) — Firebase ke saath auto-sync ho gaya!`);
  } catch (err) {
    showToast('Photo optimization fail ho gaya — purana data safe hai.');
    console.error('Optimize Photos Error:', err);
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

// ==========================================
// INIT OPTIMIZE BUTTON & CLEAN LEGACY KEYS
// ==========================================
(function initOptimizePhotoButton() {
  // Remove old Google Drive backup keys if left over in localStorage
  try {
    localStorage.removeItem('rt_cloud_backup_secret');
    localStorage.removeItem('rt_cloud_last_backup_meta');
  } catch {}

  const backupBtn = document.getElementById('btnBackupJson');
  if (!backupBtn || document.getElementById('btnOptimizePhotos')) return;

  const optimizeBtn = document.createElement('button');
  optimizeBtn.id = 'btnOptimizePhotos';
  optimizeBtn.type = 'button';
  optimizeBtn.className = backupBtn.className;
  optimizeBtn.textContent = '🗜️ Optimize Photos';
  optimizeBtn.addEventListener('click', () => runOptimizeAllPhotos(optimizeBtn));

  backupBtn.insertAdjacentElement('afterend', optimizeBtn);
})();
