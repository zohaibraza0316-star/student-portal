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
// GOOGLE DRIVE CHUNKED CLOUD BACKUP & RESTORE
// ==========================================
const CLOUD_BACKUP_URL = 'https://script.google.com/macros/s/AKfycbwzU05TiJLmd0oZ_wZ0DH6c9s5Tlu0UAsjPufxasVNRd5rcOnX0LD28kzxQXN5MhXFv/exec';
const CLOUD_SECRET_STORAGE_KEY = 'rt_cloud_backup_secret';
const CLOUD_CHUNK_SIZE = 350 * 1024; // 350 KB per chunk (slow/mobile net friendly)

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
        showToast('Cloud Backup Fail: ' + (result.error || 'Unknown error'));
        return;
      }

      if (chunkIndex === totalChunks - 1) {
        showToast(`Cloud Backup Saved! (${result.sizeMB} MB | Total: ${result.totalBackups})`);
      } else {
        await waitMs(300);
      }
    }
  } catch (err) {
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

  backupBtn.insertAdjacentElement('afterend', cloudRestoreBtn);
  backupBtn.insertAdjacentElement('afterend', cloudBackupBtn);
})();

s
