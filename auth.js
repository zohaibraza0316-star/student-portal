const USERS_KEY = 'sms_portal_users_v1';
const SESSION_KEY = 'sms_portal_active_user';

async function hashPassword(plain) {
  const data = new TextEncoder().encode(plain);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  return 'sha256:' + hashHex;
}

function checkPasswordRules(pw) {
  return {
    len: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    num: /[0-9]/.test(pw),
    sym: /[^A-Za-z0-9]/.test(pw)
  };
}

function isStrongPassword(pw) {
  const r = checkPasswordRules(pw);
  return r.len && r.upper && r.num && r.sym;
}

function getUsers() {
  try {
    const list = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    return list.map((u, index) => ({
      ...u,
      role: u.role || (index === 0 ? 'Super Admin' : 'Staff / Teacher'),
      status: u.status || 'Active',
      createdAt: u.createdAt || '2026-11-08'
    }));
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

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

if (document.getElementById('loginForm')) {
  if (localStorage.getItem(SESSION_KEY)) {
    window.location.href = 'index.html';
  }

  const tabLoginBtn = document.getElementById('tabLoginBtn');
  const tabSignupBtn = document.getElementById('tabSignupBtn');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const authAlert = document.getElementById('authAlert');
  const signupPasswordInput = document.getElementById('signupPassword');
  const btnSignupSubmit = document.getElementById('btnSignupSubmit');

  tabLoginBtn.addEventListener('click', () => {
    tabLoginBtn.className = 'py-2 rounded-lg text-sm font-semibold tab-btn-active transition';
    tabSignupBtn.className = 'py-2 rounded-lg text-sm font-semibold tab-btn-inactive transition';
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    authAlert.classList.add('hidden');
  });

  tabSignupBtn.addEventListener('click', () => {
    tabSignupBtn.className = 'py-2 rounded-lg text-sm font-semibold tab-btn-active transition';
    tabLoginBtn.className = 'py-2 rounded-lg text-sm font-semibold tab-btn-inactive transition';
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    authAlert.classList.add('hidden');
  });

  document.getElementById('toggleLoginPass').addEventListener('click', function () {
    const passInput = document.getElementById('loginPassword');
    if (passInput.type === 'password') {
      passInput.type = 'text';
      this.textContent = 'Hide';
    } else {
      passInput.type = 'password';
      this.textContent = 'Show';
    }
  });

  // Live Password Strength Checklist
  function updateSignupChecklist() {
    if (!signupPasswordInput) return;
    const r = checkPasswordRules(signupPasswordInput.value);
    const rulesMap = [
      { id: 'ruleLen', ok: r.len, text: 'Minimum 8 characters' },
      { id: 'ruleUpper', ok: r.upper, text: 'At least 1 Capital letter (A-Z)' },
      { id: 'ruleNum', ok: r.num, text: 'At least 1 Number (0-9)' },
      { id: 'ruleSym', ok: r.sym, text: 'At least 1 Symbol (@#$%!&*)' }
    ];
    rulesMap.forEach(item => {
      const el = document.getElementById(item.id);
      if (!el) return;
      el.textContent = (item.ok ? '✓ ' : '✗ ') + item.text;
      el.className = item.ok ? 'text-emerald-600 font-semibold' : 'text-slate-500';
    });
    if (btnSignupSubmit) {
      const allOk = r.len && r.upper && r.num && r.sym;
      btnSignupSubmit.disabled = !allOk;
      btnSignupSubmit.classList.toggle('opacity-50', !allOk);
      btnSignupSubmit.classList.toggle('cursor-not-allowed', !allOk);
    }
  }

  if (signupPasswordInput) {
    signupPasswordInput.addEventListener('input', updateSignupChecklist);
    updateSignupChecklist();
  }

  // Create Account Submit
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = signupPasswordInput.value;
    const confirm = document.getElementById('signupConfirm').value;

    if (!isStrongPassword(password)) {
      showAlert('Password weak hai! Neeche diye gaye saare 4 rules poore karein.', true);
      return;
    }

    if (password !== confirm) {
      showAlert('Passwords match nahi kar rahe! Dobara check karein.', true);
      return;
    }

    const users = getUsers();
    if (users.find(u => u.email === email)) {
      showAlert('Is Email/Username par pehle se account bana hua hai!', true);
      return;
    }

    const isFirstUser = users.length === 0;
    const today = new Date().toISOString().slice(0, 10);
    const hashedPassword = await hashPassword(password);

    users.push({
      id: 'usr_' + Date.now(),
      name,
      email,
      password: hashedPassword,
      role: isFirstUser ? 'Super Admin' : 'Staff / Teacher',
      status: 'Active',
      createdAt: today
    });

    saveUsers(users);
    showAlert('Account securely ban gaya hai! Ab aap Login kar sakte hain.', false);
    signupForm.reset();
    updateSignupChecklist();
    setTimeout(() => tabLoginBtn.click(), 1000);
  });

  // Login Submit (with automatic legacy plain-text migration to SHA-256)
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();
    const hashedInput = await hashPassword(password);
    const matched = users.find(
      u => u.email === email && (u.password === hashedInput || u.password === password)
    );

    if (!matched) {
      showAlert('Email/Username ya Password ghalat hai!', true);
      return;
    }

    if (matched.status === 'Blocked') {
      showAlert('Aapka account Admin ne Block kar diya hai!', true);
      return;
    }

    // Purana plain-text password login par khud SHA-256 mein convert ho jayega
    if (!String(matched.password).startsWith('sha256:')) {
      matched.password = hashedInput;
      saveUsers(users);
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({
      id: matched.id,
      name: matched.name,
      email: matched.email,
      role: matched.role
    }));
    window.location.href = 'index.html';
  });
}
