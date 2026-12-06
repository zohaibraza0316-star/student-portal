// ==========================================
// STARTUP, FIREBASE AUTH GUARD, LIVE SYNC, SHELL CONTROLS & NAVIGATION
// ==========================================
(function bootstrapPortal() {
  function waitForFirebase(timeoutMs = 8000) {
    if (window.FB) return Promise.resolve(window.FB);
    return new Promise((resolve) => {
      let settled = false;
      const done = (fb) => {
        if (settled) return;
        settled = true;
        resolve(fb || null);
      };
      window.addEventListener('firebase-ready', () => done(window.FB), { once: true });
      setTimeout(() => done(window.FB || null), timeoutMs);
    });
  }

  function applyUserToShell(userObj) {
    if (!userObj) return;
    currentLoggedInUser = userObj;
    const nameEl = document.getElementById('loggedInUserName');
    const roleEl = document.getElementById('loggedInUserRole');
    if (nameEl && currentLoggedInUser.name) nameEl.textContent = currentLoggedInUser.name;
    if (roleEl) roleEl.textContent = currentLoggedInUser.role || 'Super Admin';
    const adminTabBtn = document.getElementById('tabBtnAdmin');
    if (adminTabBtn) {
      adminTabBtn.classList.toggle('hidden', Boolean(currentLoggedInUser.role && currentLoggedInUser.role !== 'Super Admin'));
    }
  }

  // Fast local session cache hydration (prevents UI flash while Firebase Auth initializes)
  const activeUserRaw = localStorage.getItem(SESSION_KEY);
  if (activeUserRaw) {
    try {
      const parsed = JSON.parse(activeUserRaw);
      if (parsed && parsed.email) {
        applyUserToShell(parsed);
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch (e) {
      localStorage.removeItem(SESSION_KEY);
    }
  }

  // Apply saved Dark Mode on startup
  if (localStorage.getItem(THEME_KEY) === 'true') {
    document.body.classList.add('dark-mode');
  }

  function syncLiveDefaultDates(forceAll = false) {
    const today = getTodayDateStr();
    const month = getCurrentMonthStr();
    const firstOfMonth = getMonthStartDateStr(month);
    const lastOfMonth = getMonthEndDateStr(month);

    if (forceAll || !lastSyncedTodayStr) {
      const dateMap = {
        attendanceDateInput: today,
        sabaqDateInput: today,
        expDateInput: today,
        studentJoinDateInput: today,
        feeMonthInput: month,
        salMonth: month,
        repMonthInput: month,
        repFromDate: firstOfMonth,
        repToDate: lastOfMonth,
        parentFromDate: firstOfMonth,
        parentToDate: lastOfMonth
      };
      Object.keys(dateMap).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = dateMap[id];
      });
      lastSyncedTodayStr = today;
      return false;
    }

    if (lastSyncedTodayStr !== today) {
      ['attendanceDateInput', 'sabaqDateInput', 'expDateInput', 'studentJoinDateInput'].forEach(id => {
        const el = document.getElementById(id);
        if (el && (!el.value || el.value === lastSyncedTodayStr)) {
          el.value = today;
        }
      });
      const oldMonth = lastSyncedTodayStr.slice(0, 7);
      if (oldMonth !== month) {
        ['feeMonthInput', 'salMonth', 'repMonthInput'].forEach(id => {
          const el = document.getElementById(id);
          if (el && el.value === oldMonth) el.value = month;
        });
      }
      lastSyncedTodayStr = today;
      return true;
    }
    return false;
  }

  syncLiveDefaultDates(true);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && syncLiveDefaultDates(false)) {
      renderAll();
      showToast(`Naya din shuru! Attendance date auto-updated to Today (${getTodayDateStr()}).`);
    }
  });
  window.addEventListener('focus', () => {
    if (syncLiveDefaultDates(false)) {
      renderAll();
    }
  });

  // Collapsible Sidebar & Mobile Drawer Toggle
  const btnToggleSidebar = document.getElementById('btnToggleSidebar');
  const mobileSidebarBackdrop = document.getElementById('mobileSidebarBackdrop');
  if (btnToggleSidebar) {
    btnToggleSidebar.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        document.body.classList.toggle('mobile-sidebar-open');
      } else {
        document.body.classList.toggle('sidebar-collapsed');
      }
    });
  }
  if (mobileSidebarBackdrop) {
    mobileSidebarBackdrop.addEventListener('click', () => {
      document.body.classList.remove('mobile-sidebar-open');
    });
  }

  // Dark Mode Toggle
  const btnDarkModeToggle = document.getElementById('btnDarkModeToggle');
  if (btnDarkModeToggle) {
    const updateDarkBtnLabel = () => {
      const isDark = document.body.classList.contains('dark-mode');
      btnDarkModeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
    };
    updateDarkBtnLabel();
    btnDarkModeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem(THEME_KEY, document.body.classList.contains('dark-mode'));
      updateDarkBtnLabel();
      if (!document.getElementById('viewReports').classList.contains('hidden')) {
        renderChartsAndReports();
      }
    });
  }

  // Logout Button (Firebase SignOut + Clean Local Session)
  const btnLogout = document.getElementById('btnLogout');
  if (btnLogout) {
    btnLogout.addEventListener('click', async () => {
      const ok = await showConfirmModal({
        title: 'Logout from Portal?',
        message: 'Kya aap waqai portal se Logout karna chahte hain?',
        confirmText: 'Haan, Logout Karein',
        variant: 'danger'
      });
      if (!ok) return;
      if (typeof stopFirestoreSync === 'function') stopFirestoreSync();
      if (window.FB && window.FB.auth) {
        try {
          await window.FB.signOut(window.FB.auth);
        } catch (e) {
          console.warn('Firebase signOut warning:', e);
        }
      }
      localStorage.removeItem(SESSION_KEY);
      window.location.replace('login.html');
    });
  }

  // Financial Privacy Lock Toggle
  const btnToggleFinLock = document.getElementById('btnToggleFinLock');
  if (btnToggleFinLock) {
    btnToggleFinLock.addEventListener('click', () => {
      if (isFinancialUnlocked) {
        isFinancialUnlocked = false;
        btnToggleFinLock.innerHTML = '<span>🔒 Unlock Financials</span>';
        btnToggleFinLock.className = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100 transition';
        renderAll();
        if (!document.getElementById('viewReports').classList.contains('hidden')) {
          renderChartsAndReports();
        }
        showToast('Financial figures hidden!');
      } else {
        const pin = prompt('Financial figures dekhne ke liye Admin PIN enter karein:');
        if (pin === null) return;
        const savedPin = String((state.settings && state.settings.financialPin) || '1234');
        if (pin.trim() === savedPin) {
          isFinancialUnlocked = true;
          btnToggleFinLock.innerHTML = '<span>🙈 Hide Financials</span>';
          btnToggleFinLock.className = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100 transition';
          renderAll();
          if (!document.getElementById('viewReports').classList.contains('hidden')) {
            renderChartsAndReports();
          }
          showToast('Financials unlocked!');
        } else {
          showToast('Ghalat Financial PIN!');
        }
      }
    });
  }

  // Close Modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (typeof resolveConfirmModal === 'function') resolveConfirmModal(false);
      ['screenshotModal', 'studentModal', 'receiptModal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
      document.body.classList.remove('mobile-sidebar-open');
    }
  });

  // Navigation Tabs Switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('tab-btn-active');
        b.classList.add('tab-btn-inactive');
      });
      btn.classList.add('tab-btn-active');
      btn.classList.remove('tab-btn-inactive');

      document.getElementById('viewStudents').classList.toggle('hidden', tab !== 'students');
      document.getElementById('viewSabaq').classList.toggle('hidden', tab !== 'sabaq');
      document.getElementById('viewDemos').classList.toggle('hidden', tab !== 'demos');
      document.getElementById('viewFees').classList.toggle('hidden', tab !== 'fees');
      document.getElementById('viewExpenses').classList.toggle('hidden', tab !== 'expenses');
      document.getElementById('viewAttendance').classList.toggle('hidden', tab !== 'attendance');
      document.getElementById('viewSalaries').classList.toggle('hidden', tab !== 'salaries');
      document.getElementById('viewParentPortal').classList.toggle('hidden', tab !== 'parentview');
      document.getElementById('viewMarks').classList.toggle('hidden', tab !== 'marks');
      document.getElementById('viewReports').classList.toggle('hidden', tab !== 'reports');
      document.getElementById('viewAdmin').classList.toggle('hidden', tab !== 'admin');

      document.body.classList.remove('mobile-sidebar-open');

      if (tab === 'attendance') {
        syncLiveDefaultDates(false);
        renderAttendanceTable();
      }
      if (tab === 'reports') renderChartsAndReports();
      if (tab === 'parentview') renderStudentDateRangeReport();
      if (tab === 'admin' && typeof checkOfflineDiagnostics === 'function') checkOfflineDiagnostics();
    });
  });

  // 1) Safe IndexedDB Initialization (instant offline-first render)
  const localReadyPromise = (async function initPortal() {
    try {
      const idbData = await idbGetState();
      if (idbData && Array.isArray(idbData.students)) {
        state = normalizeLoadedState(idbData);
      } else {
        const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY) || localStorage.getItem('sms_portal_data_v3');
        if (legacyRaw) {
          state = normalizeLoadedState(JSON.parse(legacyRaw));
          await idbSaveState(state);
          showToast('Purana data IndexedDB mein shift ho gaya!');
        } else {
          await idbSaveState(state);
        }
      }
    } catch (e) {
      console.error('IndexedDB load error:', e);
      showToast('Database load error! Page reload karein — purana data overwrite nahi kiya gaya.');
    }
    renderAll();
    if (typeof checkOfflineDiagnostics === 'function') checkOfflineDiagnostics();
  })();

  // 2) Firebase Auth Verification & Real-Time Firestore Sync
  waitForFirebase().then((FB) => {
    if (!FB) {
      if (!localStorage.getItem(SESSION_KEY)) {
        window.location.replace('login.html');
      }
      return;
    }

    let syncStartedForUid = null;
    FB.onAuthStateChanged(FB.auth, async (user) => {
      if (!user) {
        syncStartedForUid = null;
        if (typeof stopFirestoreSync === 'function') stopFirestoreSync();
        localStorage.removeItem(SESSION_KEY);
        window.location.replace('login.html');
        return;
      }

      const fallbackName = (user.email || 'Admin').split('@')[0];
      const sessionObj = {
        id: user.uid,
        name: user.displayName || fallbackName,
        email: user.email || '',
        role: 'Super Admin'
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
      applyUserToShell(sessionObj);

      await localReadyPromise;
      if (syncStartedForUid !== user.uid && typeof startFirestoreSync === 'function') {
        syncStartedForUid = user.uid;
        startFirestoreSync(() => {
          renderAll();
          if (!document.getElementById('viewReports').classList.contains('hidden')) {
            renderChartsAndReports();
          }
          if (!document.getElementById('viewParentPortal').classList.contains('hidden')) {
            renderStudentDateRangeReport();
          }
        });
      }
    });
  });
})();
