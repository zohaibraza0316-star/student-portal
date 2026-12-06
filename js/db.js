// ==========================================
// INDEXEDDB DATABASE ENGINE, IMAGE COMPRESSOR & FIREBASE REAL-TIME SYNC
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
      if (rawUrl.length < 60000) return resolve(rawUrl);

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

// ==========================================
// FIREBASE FIRESTORE DIFF-BASED REAL-TIME SYNC ENGINE
// ==========================================
const FB_ARRAY_COLLECTIONS = ['students', 'marks', 'sabaqLogs', 'demos', 'salaries', 'expenses'];
const FB_DOC_BYTE_LIMIT = 920000; // Safe buffer under Firestore's 1 MB hard limit

let fbSyncInitialized = false;
let fbUnsubs = [];
let fbLastSyncedMap = {}; // { "col/docId": "serialized_json" }
let fbPushDebounceTimer = null;
let fbRenderDebounceTimer = null;
let fbOnRemoteUpdateCb = null;

function fbSafeDocId(raw) {
  return String(raw || '').trim().replace(/\//g, '_') || ('doc_' + Date.now());
}

function fbSanitize(obj) {
  return JSON.parse(JSON.stringify(obj === undefined ? null : obj));
}

function fbByteSize(str) {
  return typeof Blob !== 'undefined' ? new Blob([str]).size : str.length;
}

function fbEnforceDocLimit(colName, payload) {
  let clean = fbSanitize(payload);
  let serialized = JSON.stringify(clean);
  if (fbByteSize(serialized) <= FB_DOC_BYTE_LIMIT) {
    return { data: clean, serialized };
  }

  // Trim extra proofImages on oversized sabaqLogs so cloud write never fails
  if (colName === 'sabaqLogs' && Array.isArray(clean.proofImages) && clean.proofImages.length > 0) {
    while (clean.proofImages.length > 0 && fbByteSize(JSON.stringify(clean)) > FB_DOC_BYTE_LIMIT) {
      clean.proofImages.pop();
    }
    serialized = JSON.stringify(clean);
    if (typeof showToast === 'function') {
      showToast('Sabaq photos 1 MB se zyada thin — cloud sync ke liye extra photos trim huin (local copy safe hai).');
    }
    return { data: clean, serialized };
  }

  // Trim oversized proofImage on a single fee record if somehow over limit
  if (colName === 'fees' && clean.data && clean.data.proofImage) {
    clean.data.proofImage = '';
    serialized = JSON.stringify(clean);
    if (typeof showToast === 'function') {
      showToast('Fee screenshot 1 MB se bara tha — cloud sync ke liye skip hua (local copy safe hai).');
    }
    return { data: clean, serialized };
  }

  return { data: clean, serialized };
}

function fbBuildStateDocMap(srcState) {
  const docMap = {}; // { "col/docId": { col, id, data, serialized } }

  // 1) Settings single doc
  const settingsSafe = fbEnforceDocLimit('meta', srcState.settings || {});
  docMap['meta/settings'] = { col: 'meta', id: 'settings', data: settingsSafe.data, serialized: settingsSafe.serialized };

  // 2) Array collections
  FB_ARRAY_COLLECTIONS.forEach((colName) => {
    const arr = Array.isArray(srcState[colName]) ? srcState[colName] : [];
    arr.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      if (!item.id) item.id = `${colName}_${Date.now()}_${idx}`;
      const id = fbSafeDocId(item.id);
      const safe = fbEnforceDocLimit(colName, item);
      docMap[`${colName}/${id}`] = { col: colName, id, data: safe.data, serialized: safe.serialized };
    });
  });

  // 3) Fees: 1 doc per (month + studentId) to avoid 1 MB monthly overflow
  const feesObj = srcState.fees && typeof srcState.fees === 'object' ? srcState.fees : {};
  Object.keys(feesObj).forEach((month) => {
    const monthMap = feesObj[month];
    if (!monthMap || typeof monthMap !== 'object') return;
    Object.keys(monthMap).forEach((studentId) => {
      const rec = monthMap[studentId];
      if (!rec || typeof rec !== 'object') return;
      const id = `${fbSafeDocId(month)}__${fbSafeDocId(studentId)}`;
      const safe = fbEnforceDocLimit('fees', { _month: month, _studentId: studentId, data: rec });
      docMap[`fees/${id}`] = { col: 'fees', id, data: safe.data, serialized: safe.serialized };
    });
  });

  // 4) Attendance: 1 doc per date
  const attObj = srcState.attendance && typeof srcState.attendance === 'object' ? srcState.attendance : {};
  Object.keys(attObj).forEach((dateKey) => {
    const dayData = attObj[dateKey];
    if (!dayData || typeof dayData !== 'object') return;
    const id = fbSafeDocId(dateKey);
    const safe = fbEnforceDocLimit('attendance', { _key: dateKey, data: dayData });
    docMap[`attendance/${id}`] = { col: 'attendance', id, data: safe.data, serialized: safe.serialized };
  });

  // 5) Snapshots: 1 doc per snapshot key
  const snapObj = srcState.snapshots && typeof srcState.snapshots === 'object' ? srcState.snapshots : {};
  Object.keys(snapObj).forEach((snapKey) => {
    const snapData = snapObj[snapKey];
    if (!snapData || typeof snapData !== 'object') return;
    const id = fbSafeDocId(snapKey);
    const safe = fbEnforceDocLimit('snapshots', { _key: snapKey, data: snapData });
    docMap[`snapshots/${id}`] = { col: 'snapshots', id, data: safe.data, serialized: safe.serialized };
  });

  return docMap;
}

function fbCommitOpsInChunks(ops) {
  if (!window.FB || !window.FB.auth.currentUser || ops.length === 0) return;
  const FB = window.FB;
  const CHUNK_SIZE = 400; // Safe margin below Firestore's 500 ops/batch limit

  for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
    const chunk = ops.slice(i, i + CHUNK_SIZE);
    const batch = FB.writeBatch(FB.db);
    chunk.forEach((op) => {
      const ref = FB.doc(FB.db, op.col, op.id);
      if (op.type === 'delete') {
        batch.delete(ref);
      } else {
        batch.set(ref, op.data);
      }
    });
    // Non-blocking commit: offline writes queue cleanly inside Firestore's persistentLocalCache
    batch.commit().catch((err) => {
      console.error('Firestore batch sync error:', err);
      if (err && err.code === 'permission-denied' && typeof showToast === 'function') {
        showToast('Cloud sync denied! Dobara login karein.');
      }
    });
  }
}

function scheduleFirestoreSync() {
  if (!fbSyncInitialized || !window.FB || !window.FB.auth.currentUser) return;
  clearTimeout(fbPushDebounceTimer);
  fbPushDebounceTimer = setTimeout(() => {
    pushLocalDiffToFirestore();
  }, 350);
}

function pushLocalDiffToFirestore() {
  if (!fbSyncInitialized || !window.FB || !window.FB.auth.currentUser) return;
  const currentMap = fbBuildStateDocMap(state);
  const ops = [];

  // Added or updated documents
  Object.keys(currentMap).forEach((fullKey) => {
    const entry = currentMap[fullKey];
    if (fbLastSyncedMap[fullKey] !== entry.serialized) {
      ops.push({ type: 'set', col: entry.col, id: entry.id, data: entry.data });
      fbLastSyncedMap[fullKey] = entry.serialized;
    }
  });

  // Deleted documents
  Object.keys(fbLastSyncedMap).forEach((fullKey) => {
    if (!currentMap[fullKey]) {
      const slashIdx = fullKey.indexOf('/');
      const col = fullKey.slice(0, slashIdx);
      const id = fullKey.slice(slashIdx + 1);
      if (col && id && fullKey !== 'meta/settings') {
        ops.push({ type: 'delete', col, id });
      }
      delete fbLastSyncedMap[fullKey];
    }
  });

  if (ops.length > 0) {
    fbCommitOpsInChunks(ops);
  }
}

function fbHasMeaningfulLocalData(s) {
  if (!s || typeof s !== 'object') return false;
  if ((s.students || []).length > 0) return true;
  if ((s.marks || []).length > 0) return true;
  if ((s.sabaqLogs || []).length > 0) return true;
  if ((s.demos || []).length > 0) return true;
  if ((s.salaries || []).length > 0) return true;
  if ((s.expenses || []).length > 0) return true;
  if (Object.keys(s.fees || {}).length > 0) return true;
  if (Object.keys(s.attendance || {}).length > 0) return true;
  if (Object.keys(s.snapshots || {}).length > 0) return true;
  const st = s.settings || {};
  return Boolean(st.phone || st.email || st.logoDataUrl || st.nayapayAccount || st.nayapayId);
}

function fbScheduleRemoteRender() {
  clearTimeout(fbRenderDebounceTimer);
  fbRenderDebounceTimer = setTimeout(() => {
    idbSaveState(state).catch(() => {});
    if (typeof fbOnRemoteUpdateCb === 'function') {
      fbOnRemoteUpdateCb();
    }
  }, 150);
}

function stopFirestoreSync() {
  fbUnsubs.forEach((unsub) => {
    try { unsub(); } catch (e) {}
  });
  fbUnsubs = [];
  fbSyncInitialized = false;
  fbLastSyncedMap = {};
  clearTimeout(fbPushDebounceTimer);
  clearTimeout(fbRenderDebounceTimer);
}

async function startFirestoreSync(onRemoteUpdate) {
  if (!window.FB || !window.FB.auth.currentUser) return false;
  stopFirestoreSync();
  fbOnRemoteUpdateCb = onRemoteUpdate;
  const FB = window.FB;

  // Step A: First-time auto-migration (if cloud is 100% empty & local has real data)
  try {
    const checkCols = ['students', 'fees', 'attendance', 'sabaqLogs', 'demos', 'expenses', 'salaries', 'marks', 'snapshots'];
    const [settingsSnap, ...colSnaps] = await Promise.all([
      FB.getDoc(FB.doc(FB.db, 'meta', 'settings')),
      ...checkCols.map((c) => FB.getDocs(FB.collection(FB.db, c)))
    ]);
    const cloudHasData = settingsSnap.exists() || colSnaps.some((s) => !s.empty);

    if (!cloudHasData && fbHasMeaningfulLocalData(state)) {
      const initialMap = fbBuildStateDocMap(state);
      const ops = Object.keys(initialMap).map((fullKey) => {
        const e = initialMap[fullKey];
        fbLastSyncedMap[fullKey] = e.serialized;
        return { type: 'set', col: e.col, id: e.id, data: e.data };
      });
      fbCommitOpsInChunks(ops);
      if (typeof showToast === 'function') {
        showToast('Purana local data Firebase Cloud par migrate ho gaya!');
      }
    }
  } catch (err) {
    console.warn('Initial cloud check skipped (likely offline):', err);
  }

  // Helper to replace hashes for a collection from remote snapshot
  function replaceColHashes(colName, newEntries) {
    const prefix = `${colName}/`;
    Object.keys(fbLastSyncedMap).forEach((k) => {
      if (k.startsWith(prefix)) delete fbLastSyncedMap[k];
    });
    Object.keys(newEntries).forEach((id) => {
      fbLastSyncedMap[`${colName}/${id}`] = newEntries[id];
    });
  }

  // Step B: Attach live real-time listeners
  // 1) Settings
  fbUnsubs.push(
    FB.onSnapshot(FB.doc(FB.db, 'meta', 'settings'), (docSnap) => {
      if (!docSnap.exists()) return;
      const remoteSettings = fbSanitize(docSnap.data());
      const serialized = JSON.stringify(remoteSettings);
      if (fbLastSyncedMap['meta/settings'] === serialized) return;
      fbLastSyncedMap['meta/settings'] = serialized;
      state = normalizeLoadedState({ ...state, settings: remoteSettings });
      fbScheduleRemoteRender();
    }, (err) => console.warn('Settings listener error:', err))
  );

  // 2) Array collections
  FB_ARRAY_COLLECTIONS.forEach((colName) => {
    fbUnsubs.push(
      FB.onSnapshot(FB.collection(FB.db, colName), (snap) => {
        const nextArr = [];
        const nextHashes = {};
        snap.forEach((d) => {
          const val = fbSanitize(d.data());
          if (val && typeof val === 'object') {
            nextArr.push(val);
            nextHashes[d.id] = JSON.stringify(val);
          }
        });

        let changed = false;
        const prefix = `${colName}/`;
        const prevKeys = Object.keys(fbLastSyncedMap).filter((k) => k.startsWith(prefix));
        if (prevKeys.length !== Object.keys(nextHashes).length) {
          changed = true;
        } else {
          for (const id of Object.keys(nextHashes)) {
            if (fbLastSyncedMap[`${colName}/${id}`] !== nextHashes[id]) {
              changed = true;
              break;
            }
          }
        }
        replaceColHashes(colName, nextHashes);
        if (!changed) return;

        state = normalizeLoadedState({ ...state, [colName]: nextArr });
        fbScheduleRemoteRender();
      }, (err) => console.warn(`${colName} listener error:`, err))
    );
  });

  // 3) Fees collection
  fbUnsubs.push(
    FB.onSnapshot(FB.collection(FB.db, 'fees'), (snap) => {
      const nextFees = {};
      const nextHashes = {};
      snap.forEach((d) => {
        const val = fbSanitize(d.data());
        if (!val || !val._month || !val._studentId) return;
        if (!nextFees[val._month]) nextFees[val._month] = {};
        nextFees[val._month][val._studentId] = val.data || {};
        nextHashes[d.id] = JSON.stringify(val);
      });

      const prevKeys = Object.keys(fbLastSyncedMap).filter((k) => k.startsWith('fees/'));
      let changed = prevKeys.length !== Object.keys(nextHashes).length;
      if (!changed) {
        for (const id of Object.keys(nextHashes)) {
          if (fbLastSyncedMap[`fees/${id}`] !== nextHashes[id]) {
            changed = true;
            break;
          }
        }
      }
      replaceColHashes('fees', nextHashes);
      if (!changed) return;

      state = normalizeLoadedState({ ...state, fees: nextFees });
      fbScheduleRemoteRender();
    }, (err) => console.warn('Fees listener error:', err))
  );

  // 4) Attendance & Snapshots collections
  ['attendance', 'snapshots'].forEach((colName) => {
    fbUnsubs.push(
      FB.onSnapshot(FB.collection(FB.db, colName), (snap) => {
        const nextObj = {};
        const nextHashes = {};
        snap.forEach((d) => {
          const val = fbSanitize(d.data());
          if (!val || !val._key) return;
          nextObj[val._key] = val.data || {};
          nextHashes[d.id] = JSON.stringify(val);
        });

        const prefix = `${colName}/`;
        const prevKeys = Object.keys(fbLastSyncedMap).filter((k) => k.startsWith(prefix));
        let changed = prevKeys.length !== Object.keys(nextHashes).length;
        if (!changed) {
          for (const id of Object.keys(nextHashes)) {
            if (fbLastSyncedMap[`${colName}/${id}`] !== nextHashes[id]) {
              changed = true;
              break;
            }
          }
        }
        replaceColHashes(colName, nextHashes);
        if (!changed) return;

        state = normalizeLoadedState({ ...state, [colName]: nextObj });
        fbScheduleRemoteRender();
      }, (err) => console.warn(`${colName} listener error:`, err))
    );
  });

  fbSyncInitialized = true;
  return true;
}

window.startFirestoreSync = startFirestoreSync;
window.stopFirestoreSync = stopFirestoreSync;

async function saveState() {
  try {
    await idbSaveState(state);
    scheduleFirestoreSync();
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
