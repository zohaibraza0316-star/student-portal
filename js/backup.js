// ==========================================
// JSON BACKUP, RESTORE (WITH CONFIRM POPUP) & CSV EXPORT
// ==========================================
document.getElementById('btnBackupJson').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `raza_tutors_indexeddb_backup_${getTodayDateStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Full IndexedDB Backup Downloaded!');
});

document.getElementById('inputRestoreJson').addEventListener('change', (e) => {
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
          message: `Is backup mein ${imported.students.length} students hain. Restore karne se mojooda IndexedDB data is backup se replace ho jayega. Kya aap jari rakhna chahte hain?`,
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
        showToast('Backup successfully restored into IndexedDB!');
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

document.getElementById('btnExportCsv').addEventListener('click', () => {
  const monthKey = document.getElementById('feeMonthInput').value || getCurrentMonthStr();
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
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `raza_tutors_${monthKey}.csv`;
  a.click();
});

// ==========================================
// IMAGE AUTO-COMPRESSION & EXISTING PHOTO OPTIMIZER
// ==========================================
const IMG_COMPRESS_MAX_DIM = 1000;
const IMG_COMPRESS_QUALITY = 0.68;
const IMG_SKIP_UNDER_CHARS = 60000; // ~45 KB binary se chhoti images skip hongi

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

// Reusable global helper — nayi uploads ke liye baqi JS files isay call kar sakti hain
window.compressImageFile = function (file, maxDim = IMG_COMPRESS_MAX_DIM, quality = IMG_COMPRESS_QUALITY) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve('');
      return;
    }
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const rawUrl = String(ev.target.result || '');
      if (!file.type || !file.type.startsWith('image/')) {
        resolve(rawUrl);
        return;
      }
      if (rawUrl.length < IMG_SKIP_UNDER_CHARS) {
        resolve(rawUrl);
        return;
      }
      const compressed = await compressImageDataUrl(rawUrl, maxDim, quality);
      resolve(compressed);
    };
    reader.onerror = () => reject(new Error('Image read failed'));
    reader.readAsDataURL(file);
  });
};

async function runOptimizeAllPhotos(btn) {
  const ok = await showConfirmModal({
    title: 'Sab Purani Photos Compress Karein?',
    message: 'Yeh mojooda database ki bhaari photos ko readable JPEG format (max 1000px) mein shrink kar dega. Academy logo aur chhoti images skip hongi. Pehle Cloud Backup save hona zaroori hai.',
    confirmText: 'Haan, Optimize Karein',
    variant: 'primary'
  });
  if (!ok) return;

  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = '🗜️ Scanning...';

  try {
    const cloned = JSON.parse(JSON.stringify(state));
    const beforeLen = JSON.stringify(cloned).length;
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

    if (compressedCount === 0) {
      showToast('Sab photos pehle se optimized hain.');
      return;
    }

    const afterLen = JSON.stringify(cloned).length;
    const beforeMB = (beforeLen / (1024 * 1024)).toFixed(2);
    const afterMB = (afterLen / (1024 * 1024)).toFixed(2);

    state = cloned;
    await saveState();
    renderAll();

    showToast(`${compressedCount} photos optimized! (${beforeMB} MB se ${afterMB} MB) — Ab 1 baar Cloud Backup zaroor karein.`);
  } catch (err) {
    showToast('Photo optimization fail ho gaya — purana data safe hai.');
    console.error('Optimize Photos Error:', err);
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

// ==========================================
// GOOGLE DRIVE CHUNKED CLOUD BACKUP & RESTORE
// ==========================================
const CLOUD_BACKUP_URL = 'https://script.google.com/macros/s/AKfycbwzU05TiJLmd0oZ_wZ0DH6c9s5Tlu0UAsjPufxasVNRd5rcOnX0LD28kzxQXN5MhXFv/exec';
const CLOUD_SECRET_STORAGE_KEY = 'rt_cloud_backup_secret';
const CLOUD_LAST_BACKUP_KEY = 'rt_cloud_last_backup_meta';
const CLOUD_CHUNK_SIZE = 350 * 1024; // 350 KB per chunk

function getCloudSecret() {
  let secret = localStorage.getItem(CLOUD_SECRET_STORAGE_KEY);
  if (!secret) {
    secret = prompt('Cloud Backup Secret Key enter karein (sirf 1 baar is device par save hogi):');
    if (!secret || !secret.trim()) return null;
    secret = secret.trim();
    localStorage.setItem(CLOUD_SECRET_STORAGE_KEY, secret);
  }
  return secret;
}

function getCloudBackupMeta() {
  try {
    const raw = localStorage.getItem(CLOUD_LAST_BACKUP_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCloudBackupMeta(patch) {
  const updated = { ...getCloudBackupMeta(), ...patch };
  try {
    localStorage.setItem(CLOUD_LAST_BACKUP_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Could not save backup status meta:', err);
  }
  return updated;
}

function formatCloudBackupTime(ts) {
  if (!ts) return '';
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return '';

  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  const timeStr = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  if (date.toDateString() === now.toDateString()) {
    return `Today, ${timeStr}`;
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return `Yesterday, ${timeStr}`;
  }
  const dateStr = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short'
  });
  return `${dateStr}, ${timeStr}`;
}

function updateCloudStatusBadge(mode) {
  const badge = document.getElementById('cloudBackupStatusBadge');
  if (!badge) return;

  const meta = getCloudBackupMeta();
  let text = '☁️ Last Backup: Never';
  let title = 'Abhi tak is device se koi Cloud Backup save nahi hua.';
  let borderColor = 'rgba(148, 163, 184, 0.45)';
  let bgColor = 'rgba(148, 163, 184, 0.12)';

  if (mode === 'uploading') {
    text = '⏳ Backing up...';
    title = 'Google Drive par backup upload ho raha hai...';
    borderColor = 'rgba(59, 130, 246, 0.5)';
    bgColor = 'rgba(59, 130, 246, 0.14)';
  } else if (meta.lastStatus === 'failed') {
    if (meta.lastSuccessAt) {
      text = `⚠️ Failed | Saved: ${formatCloudBackupTime(meta.lastSuccessAt)}`;
      title = `Aakhri koshish fail hui (${meta.lastError || 'Network error'}). Pichla safe backup: ${formatCloudBackupTime(meta.lastSuccessAt)} (${meta.sizeMB || '?'} MB).`;
      borderColor = 'rgba(245, 158, 11, 0.55)';
      bgColor = 'rgba(245, 158, 11, 0.14)';
    } else {
      text = '⚠️ Backup Failed';
      title = `Backup fail hua: ${meta.lastError || 'Network error'}`;
      borderColor = 'rgba(239, 68, 68, 0.55)';
      bgColor = 'rgba(239, 68, 68, 0.14)';
    }
  } else if (meta.lastSuccessAt) {
    text = `✅ Saved: ${formatCloudBackupTime(meta.lastSuccessAt)}`;
    title = `Last Cloud Backup: ${new Date(meta.lastSuccessAt).toLocaleString()} | Size: ${meta.sizeMB || '?'} MB | Drive Backups: ${meta.totalBackups || '?'}`;
    borderColor = 'rgba(16, 185, 129, 0.5)';
    bgColor = 'rgba(16, 185, 129, 0.14)';
  }

  badge.textContent = text;
  badge.title = title;
  badge.style.borderColor = borderColor;
  badge.style.background = bgColor;
}

function waitMs(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function postToCloudWithRetry(payloadObj, maxRetries = 3) {
  const bodyStr = JSON.stringify(payloadObj);
  let lastErr = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(CLOUD_BACKUP_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: bodyStr
      });
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (attempt < maxRetries) {
        await waitMs(2000);
      }
    }
  }
  throw lastErr;
}

async function runCloudBackup(btn) {
  if (!navigator.onLine) {
    showToast('Internet offline hai — Cloud Backup ke liye online hona zaroori hai.');
    return;
  }
  const secret = getCloudSecret();
  if (!secret) return;

  const originalText = btn.textContent;
  btn.disabled = true;
  updateCloudStatusBadge('uploading');

  try {
    const fullJsonStr = JSON.stringify(state);
    const totalChunks = Math.max(1, Math.ceil(fullJsonStr.length / CLOUD_CHUNK_SIZE));
    const backupId = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);

    for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex++) {
      btn.textContent = `⏳ Uploading (${chunkIndex + 1}/${totalChunks})...`;
      const chunkData = fullJsonStr.slice(
        chunkIndex * CLOUD_CHUNK_SIZE,
        (chunkIndex + 1) * CLOUD_CHUNK_SIZE
      );

      const result = await postToCloudWithRetry({
        action: 'backup_chunk',
        secret,
        backupId,
        chunkIndex,
        totalChunks,
        chunkData
      });

      if (!result.ok) {
        if (String(result.error || '').includes('Unauthorized')) {
          localStorage.removeItem(CLOUD_SECRET_STORAGE_KEY);
        }
        saveCloudBackupMeta({
          lastStatus: 'failed',
          lastAttemptAt: Date.now(),
          lastError: result.error || 'Unknown error'
        });
        updateCloudStatusBadge();
        showToast('Cloud Backup Fail: ' + (result.error || 'Unknown error'));
        return;
      }

      if (chunkIndex === totalChunks - 1) {
        saveCloudBackupMeta({
          lastStatus: 'saved',
          lastSuccessAt: Date.now(),
          lastAttemptAt: Date.now(),
          sizeMB: result.sizeMB,
          totalBackups: result.totalBackups,
          fileName: result.fileName || '',
          lastError: ''
        });
        updateCloudStatusBadge();
        showToast(`Cloud Backup Saved! (${result.sizeMB} MB | Total: ${result.totalBackups})`);
      } else {
        await waitMs(300);
      }
    }
  } catch (err) {
    saveCloudBackupMeta({
      lastStatus: 'failed',
      lastAttemptAt: Date.now(),
      lastError: 'Internet slow ya disconnect ho gaya.'
    });
    updateCloudStatusBadge();
    showToast('Cloud Backup Error: Internet slow ya disconnect ho gaya.');
    console.error('Cloud Backup Error:', err);
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

async function runCloudRestore(btn) {
  if (!navigator.onLine) {
    showToast('Internet offline hai — Cloud Restore ke liye online hona zaroori hai.');
    return;
  }
  const secret = getCloudSecret();
  if (!secret) return;

  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = '⏳ Fetching...';

  try {
    const result = await postToCloudWithRetry({
      action: 'restore',
      secret
    });

    if (!result.ok) {
      if (String(result.error || '').includes('Unauthorized')) {
        localStorage.removeItem(CLOUD_SECRET_STORAGE_KEY);
      }
      showToast('Cloud Restore Fail: ' + (result.error || 'Unknown error'));
      return;
    }

    const imported = typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
    if (!imported || !Array.isArray(imported.students)) {
      showToast('Drive par mojood backup file corrupt ya invalid hai.');
      return;
    }

    const ok = await showConfirmModal({
      title: 'Cloud Backup Restore Karein?',
      message: `Latest file: ${result.fileName} (${imported.students.length} students). Restore karne se is device ka mojooda data replace ho jayega.`,
      confirmText: 'Haan, Cloud se Restore Karein',
      variant: 'primary'
    });
    if (!ok) return;

    state = normalizeLoadedState(imported);
    await saveState();
    renderAll();
    showToast('Cloud Backup successfully restore ho gaya!');
  } catch (err) {
    showToast('Cloud Restore Error: Data fetch nahi ho saka.');
    console.error('Cloud Restore Error:', err);
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

(function initCloudBackupButtons() {
  const backupBtn = document.getElementById('btnBackupJson');
  if (!backupBtn || document.getElementById('btnCloudBackup')) return;

  const cloudBackupBtn = document.createElement('button');
  cloudBackupBtn.id = 'btnCloudBackup';
  cloudBackupBtn.type = 'button';
  cloudBackupBtn.className = backupBtn.className;
  cloudBackupBtn.textContent = '☁️ Cloud Backup';
  cloudBackupBtn.addEventListener('click', () => runCloudBackup(cloudBackupBtn));

  const cloudRestoreBtn = document.createElement('button');
  cloudRestoreBtn.id = 'btnCloudRestore';
  cloudRestoreBtn.type = 'button';
  cloudRestoreBtn.className = backupBtn.className;
  cloudRestoreBtn.textContent = '☁️ Cloud Restore';
  cloudRestoreBtn.addEventListener('click', () => runCloudRestore(cloudRestoreBtn));

  const optimizeBtn = document.createElement('button');
  optimizeBtn.id = 'btnOptimizePhotos';
  optimizeBtn.type = 'button';
  optimizeBtn.className = backupBtn.className;
  optimizeBtn.textContent = '🗜️ Optimize Photos';
  optimizeBtn.addEventListener('click', () => runOptimizeAllPhotos(optimizeBtn));

  const statusBadge = document.createElement('span');
  statusBadge.id = 'cloudBackupStatusBadge';
  statusBadge.style.cssText = [
    'display:inline-flex',
    'align-items:center',
    'font-size:12px',
    'font-weight:600',
    'padding:5px 10px',
    'border-radius:999px',
    'border:1px solid rgba(148,163,184,0.45)',
    'background:rgba(148,163,184,0.12)',
    'color:inherit',
    'white-space:nowrap',
    'user-select:none'
  ].join(';');

  backupBtn.insertAdjacentElement('afterend', statusBadge);
  backupBtn.insertAdjacentElement('afterend', optimizeBtn);
  backupBtn.insertAdjacentElement('afterend', cloudRestoreBtn);
  backupBtn.insertAdjacentElement('afterend', cloudBackupBtn);

  updateCloudStatusBadge();
})();
