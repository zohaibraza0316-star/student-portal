// ==========================================
// RAZA TUTORS — FIREBASE AUTHENTICATION CONTROLLER
// ==========================================
const SESSION_KEY = 'sms_portal_active_user';

function showAlert(msg, isError = true) {
  const alertBox = document.getElementById('authAlert');
  if (!alertBox) return;
  alertBox.textContent = msg;
  alertBox.className = `mx-6 mt-4 p-3 rounded-lg text-xs font-medium border ${
    isError
      ? 'bg-rose-50 text-rose-700 border-rose-200'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
  }`;
  alertBox.classList.remove('hidden');
}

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

function getFriendlyAuthError(code) {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email ya Password ghalat hai! Firebase Console wala Admin email/password check karein.';
    case 'auth/invalid-email':
      return 'Valid email address enter karein (e.g. contact.razatutors@gmail.com).';
    case 'auth/too-many-requests':
      return 'Bohat zyada ghalat koshishein! Kuch minute baad dobara try karein.';
    case 'auth/network-request-failed':
      return 'Internet connection nahi hai! Pehli baar login ke liye net on hona zaroori hai.';
    case 'auth/unauthorized-domain':
      return 'Yeh domain Firebase Authorized Domains mein add nahi hai!';
    case 'auth/user-disabled':
      return 'Yeh account Firebase Console se disable kiya gaya hai.';
    default:
      return `Login failed (${code || 'unknown-error'}). Dobara try karein.`;
  }
}

function saveLocalSessionCache(user) {
  const fallbackName = (user.email || 'Admin').split('@')[0];
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    id: user.uid,
    name: user.displayName || fallbackName,
    email: user.email || '',
    role: 'Super Admin'
  }));
}

if (document.getElementById('loginForm')) {
  const loginForm = document.getElementById('loginForm');
  const submitBtn = loginForm.querySelector('button[type="submit"]');
  const togglePassBtn = document.getElementById('toggleLoginPass');
  const tabLoginBtn = document.getElementById('tabLoginBtn');
  const tabSignupBtn = document.getElementById('tabSignupBtn');
  const signupForm = document.getElementById('signupForm');
  const authAlert = document.getElementById('authAlert');

  let redirecting = false;
  function goToPortal() {
    if (redirecting) return;
    redirecting = true;
    window.location.replace('./');
  }

  // Show / Hide Password toggle
  if (togglePassBtn) {
    togglePassBtn.addEventListener('click', function () {
      const passInput = document.getElementById('loginPassword');
      if (!passInput) return;
      if (passInput.type === 'password') {
        passInput.type = 'text';
        this.textContent = 'Hide';
      } else {
        passInput.type = 'password';
        this.textContent = 'Show';
      }
    });
  }

  // Lock public signup cleanly if tabs are still present
  if (tabLoginBtn && tabSignupBtn && signupForm) {
    tabLoginBtn.addEventListener('click', () => {
      tabLoginBtn.className = 'py-2 rounded-lg text-sm font-semibold tab-btn-active transition';
      tabSignupBtn.className = 'py-2 rounded-lg text-sm font-semibold tab-btn-inactive transition';
      loginForm.classList.remove('hidden');
      signupForm.classList.add('hidden');
      if (authAlert) authAlert.classList.add('hidden');
    });

    tabSignupBtn.addEventListener('click', () => {
      showAlert('Security ke liye public signup band hai. Naye accounts sirf Firebase Console se banenge.', true);
    });

    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showAlert('Public signup disabled hai.', true);
    });
  }

  // Auto-redirect if Firebase already has an active session (works offline too)
  waitForFirebase().then((FB) => {
    if (!FB) return;
    FB.onAuthStateChanged(FB.auth, (user) => {
      if (user) {
        saveLocalSessionCache(user);
        goToPortal();
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    });
  });

  // Firebase Email/Password Login
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('loginEmail').value || '').trim().toLowerCase();
    const password = document.getElementById('loginPassword').value || '';

    if (!email || !password) {
      showAlert('Email aur Password dono enter karein.', true);
      return;
    }

    const defaultBtnText = submitBtn ? submitBtn.textContent : 'Login to Portal';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Logging in...';
    }

    try {
      const FB = await waitForFirebase();
      if (!FB) {
        showAlert('Firebase load nahi hua — internet check kar ke page reload karein.', true);
        return;
      }

      const cred = await FB.signInWithEmailAndPassword(FB.auth, email, password);
      saveLocalSessionCache(cred.user);
      showAlert('Login successful! Portal khul raha hai...', false);
      goToPortal();
    } catch (err) {
      console.error('Firebase Login Error:', err);
      showAlert(getFriendlyAuthError(err && err.code), true);
    } finally {
      if (submitBtn && !redirecting) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
      }
    }
  });
}
