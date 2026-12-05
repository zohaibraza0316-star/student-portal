// ==========================================
// TAB 11: ADMIN BRANDING, OFFLINE HEALTH & STAFF USERS
// ==========================================
async function adminHashPassword(plain) {
  const data = new TextEncoder().encode(plain);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  return 'sha256:' + hashHex;
}

function adminCheckPasswordRules(pw) {
  return {
    len: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    num: /[0-9]/.test(pw),
    sym: /[^A-Za-z0-9]/.test(pw)
  };
}

function renderPasswordChecklist(pw, ids) {
  const r = adminCheckPasswordRules(pw);
  const rules = [
    { id: ids.len, ok: r.len, text: 'Minimum 8 characters' },
    { id: ids.upper, ok: r.upper, text: 'At least 1 Capital letter (A-Z)' },
    { id: ids.num, ok: r.num, text: 'At least 1 Number (0-9)' },
    { id: ids.sym, ok: r.sym, text: 'At least 1 Symbol (@#$%!&*)' }
  ];
  rules.forEach(item => {
    const el = document.getElementById(item.id);
    if (!el) return;
    el.textContent = (item.ok ? '✓ ' : '✗ ') + item.text;
    el.className = item.ok ? 'text-emerald-600 font-semibold' : 'text-slate-500';
  });
}

document.getElementById('btnSaveBranding').addEventListener('click', async () => {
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
  showToast('Logo, Header Details & Financial PIN saved in IndexedDB!');
});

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
      message: 'Kya aap offline cache clear karke fresh files download karna chahte hain? (Aapka IndexedDB data bilkul safe rahega)',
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

function getRegisteredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveRegisteredUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

function renderAdminUsersTable() {
  const tbody = document.getElementById('adminUsersTableBody');
  if (!tbody) return;
  const users = getRegisteredUsers();
  const badge = document.getElementById('adminTotalUsersBadge');
  if (badge) badge.textContent = `Total Accounts: ${users.length}`;

  tbody.innerHTML = users.map((u, i) => {
    const isBlocked = u.status === 'Blocked';
    const isHashed = String(u.password || '').startsWith('sha256:');
    const isSelf = currentLoggedInUser && u.email === currentLoggedInUser.email;
    return `
      <tr>
        <td class="py-2.5 px-4 font-semibold">${escapeHtml(u.name)}</td>
        <td class="py-2.5 px-4">${escapeHtml(u.email)}</td>
        <td class="py-2.5 px-4 font-mono text-xs text-slate-500">
          •••••••• <span class="ml-1 px-1.5 py-0.5 rounded text-[10px] font-semibold ${isHashed ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${isHashed ? 'Encrypted' : 'Legacy'}</span>
        </td>
        <td class="py-2.5 px-4">${escapeHtml(u.role || 'Admin')}</td>
        <td class="py-2.5 px-4 text-center">
          <span class="px-2 py-0.5 rounded-full text-xs font-semibold ${isBlocked ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}">${escapeHtml(u.status || 'Active')}</span>
        </td>
        <td class="py-2.5 px-4 text-right space-x-2">
          ${i === 0 || isSelf ? '<span class="text-xs text-slate-400 italic">Owner</span>' : `
            <button type="button" data-toggle-user="${escapeHtml(u.id)}" class="text-xs text-amber-700 font-bold hover:underline">${isBlocked ? 'Unblock' : 'Block'}</button>
            <button type="button" data-del-user="${escapeHtml(u.id)}" class="text-xs text-rose-600 font-bold hover:underline">Delete</button>
          `}
        </td>
      </tr>
    `;
  }).join('');
}

const changeNewPassInput = document.getElementById('changeNewPass');
const changeRuleIds = {
  len: 'changeRuleLen',
  upper: 'changeRuleUpper',
  num: 'changeRuleNum',
  sym: 'changeRuleSym'
};
if (changeNewPassInput) {
  changeNewPassInput.addEventListener('input', () => {
    renderPasswordChecklist(changeNewPassInput.value, changeRuleIds);
  });
}

const btnChangeMyPassword = document.getElementById('btnChangeMyPassword');
if (btnChangeMyPassword) {
  btnChangeMyPassword.addEventListener('click', async () => {
    const currPass = document.getElementById('changeCurrPass').value;
    const newPass = document.getElementById('changeNewPass').value;
    const confirmPass = document.getElementById('changeConfirmPass').value;

    if (!currPass || !newPass || !confirmPass) {
      return showToast('Teeno password fields bharna zaroori hain!');
    }

    const r = adminCheckPasswordRules(newPass);
    if (!(r.len && r.upper && r.num && r.sym)) {
      return showToast('Naya password weak hai! Saare 4 rules poore karein.');
    }

    if (newPass !== confirmPass) {
      return showToast('Naya password aur Confirm password match nahi kar rahe!');
    }

    const sessionKey = typeof SESSION_KEY !== 'undefined' ? SESSION_KEY : 'sms_portal_active_user';
    let activeUser = null;
    try {
      activeUser = JSON.parse(localStorage.getItem(sessionKey));
    } catch (e) {}

    if (!activeUser || !activeUser.email) {
      return showToast('Active login session nahi mila—dobara login karein.');
    }

    const users = getRegisteredUsers();
    const userIndex = users.findIndex(u => u.email === activeUser.email);
    if (userIndex === -1) return showToast('Account record nahi mila!');

    const currHash = await adminHashPassword(currPass);
    const storedPass = users[userIndex].password;
    if (storedPass !== currHash && storedPass !== currPass) {
      return showToast('Current Password ghalat hai!');
    }

    users[userIndex].password = await adminHashPassword(newPass);
    saveRegisteredUsers(users);

    document.getElementById('changeCurrPass').value = '';
    document.getElementById('changeNewPass').value = '';
    document.getElementById('changeConfirmPass').value = '';
    renderPasswordChecklist('', changeRuleIds);
    renderAdminUsersTable();
    showToast('Password successfully updated & encrypted!');
  });
}

const adminNewUserPass = document.getElementById('adminNewUserPass');
const adminRuleIds = {
  len: 'adminRuleLen',
  upper: 'adminRuleUpper',
  num: 'adminRuleNum',
  sym: 'adminRuleSym'
};
if (adminNewUserPass) {
  adminNewUserPass.addEventListener('input', () => {
    renderPasswordChecklist(adminNewUserPass.value, adminRuleIds);
  });
}

const btnAdminCreateUser = document.getElementById('btnAdminCreateUser');
if (btnAdminCreateUser) {
  btnAdminCreateUser.addEventListener('click', async () => {
    if (currentLoggedInUser && currentLoggedInUser.role && currentLoggedInUser.role !== 'Super Admin') {
      return showToast('Sirf Super Admin naya staff account bana sakta hai!');
    }
    const name = document.getElementById('adminNewUserName').value.trim();
    const email = document.getElementById('adminNewUserEmail').value.trim().toLowerCase();
    const password = document.getElementById('adminNewUserPass').value;
    const role = document.getElementById('adminNewUserRole').value;
    if (!name || !email || !password) return showToast('Naam, Username aur Password teeno likhein!');

    const r = adminCheckPasswordRules(password);
    if (!(r.len && r.upper && r.num && r.sym)) {
      return showToast('Strong password likhein: 8+ chars, 1 Capital, 1 Number aur 1 Symbol!');
    }

    const users = getRegisteredUsers();
    if (users.find(u => u.email === email)) return showToast('Ye username pehle se mojood hai!');

    const hashedPassword = await adminHashPassword(password);
    users.push({
      id: 'usr_' + Date.now(),
      name,
      email,
      password: hashedPassword,
      role,
      status: 'Active',
      createdAt: getTodayDateStr()
    });
    saveRegisteredUsers(users);
    document.getElementById('adminNewUserName').value = '';
    document.getElementById('adminNewUserEmail').value = '';
    document.getElementById('adminNewUserPass').value = '';
    renderPasswordChecklist('', adminRuleIds);
    renderAdminUsersTable();
    showToast('Staff account securely created!');
  });
}

const adminUsersTableBody = document.getElementById('adminUsersTableBody');
if (adminUsersTableBody) {
  adminUsersTableBody.addEventListener('click', async (e) => {
    if (currentLoggedInUser && currentLoggedInUser.role && currentLoggedInUser.role !== 'Super Admin') {
      return showToast('Sirf Super Admin accounts manage kar sakta hai!');
    }
    const delBtn = e.target.closest('button[data-del-user]');
    if (delBtn) {
      const id = delBtn.getAttribute('data-del-user');
      const users = getRegisteredUsers();
      const idx = users.findIndex(u => u.id === id);
      if (idx <= 0) return showToast('Owner account delete nahi ho sakta!');
      const target = users[idx];
      const ok = await showConfirmModal({
        title: 'Delete Staff Account?',
        message: `Kya aap "${target ? target.name : 'this user'}" ka login account permanently delete karna chahte hain?`,
        confirmText: 'Haan, Delete Karein',
        variant: 'danger'
      });
      if (!ok) return;
      saveRegisteredUsers(users.filter(u => u.id !== id));
      renderAdminUsersTable();
      showToast('Account deleted!');
      return;
    }
    const togBtn = e.target.closest('button[data-toggle-user]');
    if (togBtn) {
      const id = togBtn.getAttribute('data-toggle-user');
      const users = getRegisteredUsers();
      const idx = users.findIndex(u => u.id === id);
      if (idx <= 0) return showToast('Owner account block nahi ho sakta!');
      const target = users[idx];
      const nextSt = target && target.status === 'Blocked' ? 'Active' : 'Blocked';
      const ok = await showConfirmModal({
        title: nextSt === 'Blocked' ? 'Block Staff Account?' : 'Unblock Staff Account?',
        message: `Kya aap "${target ? target.name : 'this user'}" ko ${nextSt === 'Blocked' ? 'Block' : 'Unblock'} karna chahte hain?`,
        confirmText: nextSt === 'Blocked' ? 'Haan, Block Karein' : 'Haan, Unblock Karein',
        variant: nextSt === 'Blocked' ? 'danger' : 'success'
      });
      if (!ok) return;
      saveRegisteredUsers(users.map(u => u.id === id ? { ...u, status: nextSt } : u));
      renderAdminUsersTable();
      showToast('Account status updated!');
    }
  });
}
