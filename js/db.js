// ==========================================
// INDEXEDDB DATABASE ENGINE & UNIFIED IMAGE COMPRESSOR
// ==========================================
let cachedIdbInstance = null;

function openIndexedDB() {
  if (cachedIdbInstance) {
    return Promise.resolve(cachedIdbInstance);
  }
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => {
      cachedIdbInstance = req.result;
      cachedIdbInstance.onclose = () => { cachedIdbInstance = null; };
      cachedIdbInstance.onversionchange = () => {
        if (cachedIdbInstance) cachedIdbInstance.close();
        cachedIdbInstance = null;
      };
      resolve(cachedIdbInstance);
    };
    req.onerror = () => reject(req.error);
  });
}

async function idbGetState() {
  const db = await openIndexedDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get('main_state');
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function idbSaveState(data) {
  const db = await openIndexedDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(data, 'main_state');
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

// Single source of truth for compressing photos/screenshots (supports tall portrait & transparent PNGs)
function compressImageFile(file, maxDim = 900, quality = 0.65) {
  return new Promise((resolve) => {
    if (!file) return resolve('');
    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawUrl = String(ev.target.result || '');
      if (!file.type || !file.type.startsWith('image/')) return resolve(rawUrl);
      if (rawUrl.length < 60000) return resolve(rawUrl); // Skip images already under ~45 KB

      const img = new Image();
      img.onload = () => {
        try {
          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          if (!w || !h) return resolve(rawUrl);
          const scale = Math.min(1, maxDim / Math.max(w, h));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(w * scale));
          canvas.height = Math.max(1, Math.round(h * scale));
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed.length < rawUrl.length ? compressed : rawUrl);
        } catch (err) {
          resolve(rawUrl);
        }
      };
      img.onerror = () => resolve(rawUrl);
      img.src = rawUrl;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

// Preserves PNG transparency for Academy Logo while resizing cleanly
function compressLogoFile(file, maxDim = 300) {
  return new Promise((resolve) => {
    if (!file) return resolve('');
    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawUrl = String(ev.target.result || '');
      const img = new Image();
      img.onload = () => {
        try {
          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          if (!w || !h) return resolve(rawUrl);
          const scale = Math.min(1, maxDim / Math.max(w, h));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(w * scale));
          canvas.height = Math.max(1, Math.round(h * scale));
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          const out = mime === 'image/png' ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.85);
          resolve(out.length < rawUrl.length ? out : rawUrl);
        } catch (err) {
          resolve(rawUrl);
        }
      };
      img.onerror = () => resolve(rawUrl);
      img.src = rawUrl;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

function normalizeLoadedState(rawObj) {
  const safeObj = rawObj && typeof rawObj === 'object' ? rawObj : {};
  const rawSettings = (safeObj.settings && typeof safeObj.settings === 'object') ? safeObj.settings : {};
  const mergedRates = {
    ...DEFAULT_EXCHANGE_RATES,
    ...((rawSettings.exchangeRates && typeof rawSettings.exchangeRates === 'object') ? rawSettings.exchangeRates : {})
  };
  mergedRates.PKR = 1;

  // Auto-clean redundant proofImage from Sabaq logs (keep single proofImages array)
  const cleanedSabaqLogs = (Array.isArray(safeObj.sabaqLogs) ? safeObj.sabaqLogs : []).map(item => {
    if (!item || typeof item !== 'object') return item;
    const imgs = (Array.isArray(item.proofImages) && item.proofImages.length > 0)
      ? item.proofImages
      : (item.proofImage ? [item.proofImage] : []);
    const { proofImage, ...rest } = item;
    return { ...rest, proofImages: imgs };
  });

  return {
    students: Array.isArray(safeObj.students) ? safeObj.students : [],
    fees: safeObj.fees || {},
    attendance: safeObj.attendance || {},
    marks: Array.isArray(safeObj.marks) ? safeObj.marks : [],
    sabaqLogs: cleanedSabaqLogs,
    demos: Array.isArray(safeObj.demos) ? safeObj.demos : [],
    salaries: Array.isArray(safeObj.salaries) ? safeObj.salaries : [],
    expenses: Array.isArray(safeObj.expenses) ? safeObj.expenses : [],
    snapshots: safeObj.snapshots || {},
    settings: {
      academyName: rawSettings.academyName || 'Raza Tutors — Online Quran Academy',
      phone: rawSettings.phone || '',
      email: rawSettings.email || '',
      logoDataUrl: rawSettings.logoDataUrl || '',
      financialPin: rawSettings.financialPin || '1234',
      nayapayId: rawSettings.nayapayId || '',
      nayapayAccount: rawSettings.nayapayAccount || '',
      nayapayIban: rawSettings.nayapayIban || '',
      exchangeRates: mergedRates
    }
  };
}

async function saveState() {
  try {
    await idbSaveState(state);
  } catch (e) {
    showToast('Error saving data to IndexedDB!');
  }
}

function getLocalStorageStats() {
  const serialized = JSON.stringify(state);
  const exactBytes = typeof Blob !== 'undefined' ? new Blob([serialized]).size : serialized.length;
  const sizeKB = Math.round(exactBytes / 1024);
  const sizeLabel = sizeKB >= 1024 ? `${(exactBytes / (1024 * 1024)).toFixed(2)} MB` : `${sizeKB} KB`;

  let photoCount = 0;
  (state.sabaqLogs || []).forEach(l => {
    photoCount += getSabaqImages(l).length;
  });
  Object.values(state.fees || {}).forEach(mObj => {
    Object.values(mObj || {}).forEach(rec => {
      if (rec && rec.proofImage) photoCount++;
    });
  });
  if (state.settings && state.settings.logoDataUrl) photoCount++;
  return { sizeLabel, photoCount };
}
