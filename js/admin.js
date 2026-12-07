// ==========================================
// TAB 11: ADMIN BRANDING, OFFLINE HEALTH & FIREBASE AUTH
// ==========================================
const btnSaveBranding = document.getElementById('btnSaveBranding');
if (btnSaveBranding) {
  btnSaveBranding.addEventListener('click', async () => {
    const name = document.getElementById('brandNameInput').value.trim() || 'Raza Tutors — Online Quran Academy';
    const phone = document.getElementById('brandPhoneInput').value.trim();
    const email = document.getElementById('brandEmailInput').value.trim();
    const pin = document.getElementById('brandFinPinInput').value.trim() || (state.settings && state.settings.financialPin) || '1234';
    const logoInput = document.getElementById('brandLogoInput');
    const file = logoInput && logoInput.files && logoInput.files[0];

    let logoUrl = (state.settings && state.settings.logoDataUrl) || '';
    if (file) {
      logoUrl = typeof compressLogoFile === 'function'
        ? await compressLogoFile(file, 300)
        : await compressImageFile(file, 300, 0.85);
      logoInput.value = '';
    }

    // Spread existing settings so exchangeRates & NayaPay details stay intact
    state.settings = {
      ...(state.settings || {}),
      academyName: name,
      phone,
      email,
      financialPin: pin,
      logoDataUrl: logoUrl
    };
    await saveState();
    renderAll();
    showToast('Logo, Header Details & Financial PIN saved!');
  });
}

const btnCheckOfflineHealth = document.getElementById('btnCheckOfflineHealth');
if (btnCheckOfflineHealth) {
  btnCheckOfflineHealth.addEventListener('click', () => {
    if (typeof checkOfflineDiagnostics === 'function') checkOfflineDiagnostics();
    showToast('Offline & IndexedDB status updated!');
  });
}

const btnRefreshOfflineCache = document.getElementById('btnRefreshOfflineCache');
if (btnRefreshOfflineCache) {
  btnRefreshOfflineCache.addEventListener('click', async () => {
    if (!navigator.onLine) return showToast('Internet connect karein cache refresh karne ke liye!');
    const ok = await showConfirmModal({
      title: 'Refresh Offline Cache?',
      message: 'Kya aap offline cache clear karke fresh files download karna chahte hain? (Aapka data bilkul safe rahega)',
      confirmText: 'Haan, Refresh Karein',
      variant: 'primary'
    });
    if (!ok) return;
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.unregister()));
      }
      showToast('Offline Cache cleared! Reloading fresh files...');
      setTimeout(() => window.location.reload(), 700);
    } catch (e) {
      showToast('Cache refresh error.');
    }
  });
}

// Firebase Password Reset Email Button
const btnFirebaseResetPass = document.getElementById('btnFirebaseResetPass');
if (btnFirebaseResetPass) {
  btnFirebaseResetPass.addEventListener('click', async () => {
    if (!navigator.onLine) {
      return showToast('Password reset email bhejne ke liye internet connect karein!');
    }
    const fb = window.FB;
    const user = fb && fb.auth ? fb.auth.currentUser : null;
    if (!user || !user.email) {
      return showToast('Active Firebase login session nahi mila — dobara login karein.');
    }

    const ok = await showConfirmModal({
      title: 'Send Password Reset Email?',
      message: `Firebase aap ki registered email (${user.email}) par password reset link bhej dega. Continue karein?`,
      confirmText: 'Haan, Email Bhejein',
      variant: 'primary'
    });
    if (!ok) return;

    btnFirebaseResetPass.disabled = true;
    const origText = btnFirebaseResetPass.textContent;
    btnFirebaseResetPass.textContent = 'Sending...';
    try {
      await fb.sendPasswordResetEmail(fb.auth, user.email);
      showToast(`Password reset link ${user.email} par bhej diya gaya hai! Inbox/Spam check karein.`);
    } catch (err) {
      showToast('Reset email error: ' + (err.message || err));
    } finally {
      btnFirebaseResetPass.disabled = false;
      btnFirebaseResetPass.textContent = origText;
    }
  });
}

// Safe no-op stub in case renderAll() still calls renderAdminUsersTable()
function renderAdminUsersTable() {}
