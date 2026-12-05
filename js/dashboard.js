// ==========================================
// BRANDING, CURRENCY/PAYMENT SETUP, KPI SUMMARY & GLOBAL RENDERER
// ==========================================
function ensureCurrencyAndPaymentSettingsCard() {
  if (document.getElementById('adminCurrencyPaymentCard')) return;
  const saveBrandBtn = document.getElementById('btnSaveBranding');
  if (!saveBrandBtn) return;
  const anchorCard = saveBrandBtn.closest('.bg-white') || saveBrandBtn.parentElement;
  if (!anchorCard) return;

  const card = document.createElement('div');
  card.id = 'adminCurrencyPaymentCard';
  card.className = 'bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4 mt-4';
  card.innerHTML = `
    <div>
      <h3 class="text-sm font-extrabold text-slate-900">💱 Offline Currency Exchange Rates (to PKR) &amp; 💳 Payment Account</h3>
      <p class="text-xs text-slate-500 mt-0.5">Foreign students ki fees unki apni currency (EUR, AED, USD, etc.) mein enter karein — dashboard aur Net Profit in rates se khud PKR mein calculate honge.</p>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">1 EUR = PKR</label><input id="rateInputEUR" type="number" step="0.01" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold" /></div>
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">1 AED = PKR</label><input id="rateInputAED" type="number" step="0.01" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold" /></div>
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">1 USD = PKR</label><input id="rateInputUSD" type="number" step="0.01" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold" /></div>
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">1 GBP = PKR</label><input id="rateInputGBP" type="number" step="0.01" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold" /></div>
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">1 SAR = PKR</label><input id="rateInputSAR" type="number" step="0.01" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold" /></div>
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">1 CAD = PKR</label><input id="rateInputCAD" type="number" step="0.01" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold" /></div>
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">1 AUD = PKR</label><input id="rateInputAUD" type="number" step="0.01" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold" /></div>
    </div>

    <div class="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">NayaPay / Wallet ID</label><input id="payNayapayIdInput" type="text" placeholder="e.g. name@nayapay" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs" /></div>
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">Account Number</label><input id="payAccountNumInput" type="text" placeholder="e.g. 03XXXXXXXXX" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs" /></div>
      <div><label class="block text-[11px] font-bold text-slate-600 mb-1">IBAN</label><input id="payIbanInput" type="text" placeholder="PK..." class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs" /></div>
    </div>

    <div class="flex justify-end">
      <button type="button" id="btnSaveRatesAndPayment" class="px-4 py-2 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition">💾 Save Exchange Rates &amp; Payment Details</button>
    </div>
  `;

  anchorCard.insertAdjacentElement('afterend', card);

  document.getElementById('btnSaveRatesAndPayment').addEventListener('click', async () => {
    const codes = ['EUR', 'AED', 'USD', 'GBP', 'SAR', 'CAD', 'AUD'];
    const newRates = { ...DEFAULT_EXCHANGE_RATES, ...(state.settings.exchangeRates || {}), PKR: 1 };
    codes.forEach(code => {
      const el = document.getElementById('rateInput' + code);
      const val = el ? Number(el.value) : NaN;
      if (Number.isFinite(val) && val > 0) newRates[code] = val;
    });

    state.settings = {
      ...state.settings,
      exchangeRates: newRates,
      nayapayId: (document.getElementById('payNayapayIdInput').value || '').trim(),
      nayapayAccount: (document.getElementById('payAccountNumInput').value || '').trim(),
      nayapayIban: (document.getElementById('payIbanInput').value || '').trim()
    };

    await saveState();
    renderAll();
    if (!document.getElementById('viewReports').classList.contains('hidden')) {
      renderChartsAndReports();
    }
    showToast('Exchange Rates & Payment Details IndexedDB mein save ho gaye!');
  });
}

function applyBrandingUI() {
  ensureCurrencyAndPaymentSettingsCard();
  const cfg = state.settings || {};
  const sideName = document.getElementById('sidebarAcademyName');
  const topTitle = document.getElementById('topBarTitle');
  const topContacts = document.getElementById('topBarContacts');
  if (sideName) sideName.textContent = cfg.academyName || 'Raza Tutors';
  if (topTitle) topTitle.textContent = cfg.academyName || 'Raza Tutors Portal';
  if (topContacts) {
    const bits = [];
    if (cfg.phone) bits.push(`📞 ${cfg.phone}`);
    if (cfg.email) bits.push(`✉️ ${cfg.email}`);
    topContacts.textContent = bits.length > 0
      ? bits.join(' • ')
      : 'Storage: IndexedDB (Offline PWA Ready)';
  }

  const logoImg = document.getElementById('sidebarBrandLogo');
  const defaultIcon = document.getElementById('sidebarDefaultIcon');
  if (logoImg && defaultIcon) {
    if (cfg.logoDataUrl) {
      logoImg.src = cfg.logoDataUrl;
      logoImg.classList.remove('hidden');
      defaultIcon.classList.add('hidden');
    } else {
      logoImg.classList.add('hidden');
      defaultIcon.classList.remove('hidden');
    }
  }

  const bName = document.getElementById('brandNameInput');
  const bPhone = document.getElementById('brandPhoneInput');
  const bEmail = document.getElementById('brandEmailInput');
  const bPin = document.getElementById('brandFinPinInput');
  if (bName) bName.value = cfg.academyName || '';
  if (bPhone) bPhone.value = cfg.phone || '';
  if (bEmail) bEmail.value = cfg.email || '';
  if (bPin) bPin.value = cfg.financialPin || '1234';

  const rates = { ...DEFAULT_EXCHANGE_RATES, ...(cfg.exchangeRates || {}) };
  ['EUR', 'AED', 'USD', 'GBP', 'SAR', 'CAD', 'AUD'].forEach(code => {
    const el = document.getElementById('rateInput' + code);
    if (el) el.value = rates[code];
  });
  const npId = document.getElementById('payNayapayIdInput');
  const npAcc = document.getElementById('payAccountNumInput');
  const npIban = document.getElementById('payIbanInput');
  if (npId) npId.value = cfg.nayapayId || '';
  if (npAcc) npAcc.value = cfg.nayapayAccount || '';
  if (npIban) npIban.value = cfg.nayapayIban || '';
}

function updateFilterDropdowns() {
  const batchSelect = document.getElementById('filterClassSelect');
  const courseSelect = document.getElementById('filterCourseSelect');
  const attBatch = document.getElementById('attBatchFilter');
  const repStudent = document.getElementById('repStudentFilter');
  const sabaqFilterStu = document.getElementById('filterSabaqStudent');

  const batches = Array.from(new Set(state.students.map(s => (s.className || '').trim()).filter(Boolean)));
  const courses = Array.from(new Set(state.students.map(s => (s.subjects || '').trim()).filter(Boolean)));

  if (batchSelect) {
    const cur = batchSelect.value;
    batchSelect.innerHTML = '<option value="ALL">All Batches</option>' + batches.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    if (batches.includes(cur)) batchSelect.value = cur;
  }
  if (courseSelect) {
    const cur = courseSelect.value;
    courseSelect.innerHTML = '<option value="ALL">All Courses</option>' + courses.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    if (courses.includes(cur)) courseSelect.value = cur;
  }
  if (attBatch) {
    const cur = attBatch.value;
    attBatch.innerHTML = '<option value="ALL">All Batches</option>' + batches.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    if (batches.includes(cur)) attBatch.value = cur;
  }
  const studentOptions = '<option value="ALL">All Students</option>' + state.students.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.rollNo)} — ${escapeHtml(s.name)}</option>`).join('');
  if (repStudent) {
    const cur = repStudent.value;
    repStudent.innerHTML = studentOptions;
    if (cur && state.students.some(s => s.id === cur)) repStudent.value = cur;
  }
  if (sabaqFilterStu) {
    const cur = sabaqFilterStu.value;
    sabaqFilterStu.innerHTML = studentOptions;
    if (cur && state.students.some(s => s.id === cur)) sabaqFilterStu.value = cur;
  }
}

function renderSummaryStats() {
  const total = state.students.length;
  const monthKey = document.getElementById('feeMonthInput').value || getCurrentMonthStr();
  const m = getMonthMetrics(monthKey);

  document.getElementById('statTotalStudents').textContent = String(total);
  document.getElementById('statActiveBreakdown').textContent = `${m.activeCount} Active / ${total - m.activeCount} Inactive`;

  document.getElementById('statFeesCollected').innerHTML = formatMoney(m.collected, 'Rs');
  document.getElementById('statFeeMonthLabel').innerHTML = `Month (${monthKey}) | Total w/ Snapshots: ${formatMoney(m.snapCollectedTotal, 'Rs')}`;
  document.getElementById('statFeesPending').innerHTML = formatMoney(m.pending, 'Rs');
  document.getElementById('statUnpaidCount').textContent = `${m.unpaidCount} pending (${m.proofCount} proofs)`;

  document.getElementById('statTotalOutflow').innerHTML = formatMoney(m.monthSalaries + m.monthExpenses, 'Rs');
  document.getElementById('statOutflowSub').textContent = `Sal + Exp (${monthKey})`;
  document.getElementById('statNetProfit').innerHTML = formatMoney(m.netProfit, 'Rs');

  const navBadge = document.getElementById('navBadgePendingProofs');
  if (navBadge) {
    navBadge.textContent = String(m.proofCount);
    navBadge.classList.toggle('hidden', m.proofCount === 0);
  }

  const dateKey = document.getElementById('attendanceDateInput').value || getTodayDateStr();
  const dayAtt = state.attendance[dateKey] || {};
  let presentCount = 0;
  state.students.filter(s => s.status === 'Active').forEach(s => {
    if (dayAtt[s.id] === 'Present') presentCount++;
  });
  const rate = m.activeCount > 0 ? Math.round((presentCount / m.activeCount) * 100) : 0;
  document.getElementById('statAttendanceRate').textContent = `Attendance (${dateKey}): ${rate}%`;
}

function renderAll() {
  applyBrandingUI();
  updateFilterDropdowns();
  renderSummaryStats();
  renderStudentsTable();
  renderSabaqAndTimetable();
  renderDemosTable();
  renderFeesTable();
  renderExpensesAndSnapshots();
  renderAttendanceTable();
  renderSalariesTable();
  renderMarksSection();
  renderAdminUsersTable();
  populateParentStudentDropdown();
}
