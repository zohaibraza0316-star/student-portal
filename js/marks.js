// ==========================================
// TAB 9: MADANI QAIDA QUESTION-BASED 100-MARKS TEST & RESULT CARD SYSTEM
// ==========================================
const MADANI_QAIDA_SYLLABUS = [
  {
    id: 's1', short: 'Sabaq 1', title: 'Sabaq 1: Huroof-e-Mufradat',
    questions: [
      'Huroof-e-Mufradat kitne hain?',
      'Huroof-e-Musta\'liyah kitne hain aur kaun kaun se hain?',
      'Huroof-e-Musta\'liyah ko kaise parhte hain aur in ka majmua kya hai?',
      'Honton se ada hone wale huroof kitne hain aur kaun kaun se hain?',
      'Huroof-e-Safeeriyah (seeti wale huroof) kitne hain aur kaun kaun se hain?'
    ]
  },
  {
    id: 's2', short: 'Sabaq 2', title: 'Sabaq 2: Huroof-e-Murakkabat',
    questions: [
      'Murakkab huroof ki shakl aur nuqton se pehchan',
      'Murakkab huroof ko kis lehje mein parhenge?'
    ]
  },
  {
    id: 's3', short: 'Sabaq 3', title: 'Sabaq 3: Harakaat',
    questions: [
      'Harakaat kise kehte hain?',
      'Harakaat ko kis tarah parhenge?',
      'Alif par koi harakat ya jazm aa jaye to kya parhenge?',
      'Ra ko kab pur aur kab bareek parhenge?'
    ]
  },
  {
    id: 's4', short: 'Sabaq 4', title: 'Sabaq 4: Harakaat Mashq (Rawan)',
    questions: [
      'Milti julti awazon wale huroof mein farq',
      'Harakaat ki rawan mashq'
    ]
  },
  {
    id: 's5', short: 'Sabaq 5', title: 'Sabaq 5: Tanween',
    questions: [
      'Tanween kise kehte hain?',
      'Tanween ki awaz kis ki tarah hoti hai?',
      'Tanween ke hije aur adaigi'
    ]
  },
  {
    id: 's6', short: 'Sabaq 6', title: 'Sabaq 6: Harakaat & Tanween Mashq',
    questions: [
      'Harakaat aur Tanween ki hije mashq',
      'Harakaat aur Tanween ki rawan mashq'
    ]
  },
  {
    id: 's7', short: 'Sabaq 7', title: 'Sabaq 7: Huroof-e-Maddah',
    questions: [
      'Huroof-e-Maddah kitne hain aur kaun kaun se hain?',
      'Alif Maddah, Waw Maddah aur Ya Maddah kab hoga?',
      'Huroof-e-Maddah ko kaise parhte hain?',
      'Jazm aur Sakin kise kehte hain?'
    ]
  },
  {
    id: 's8', short: 'Sabaq 8', title: 'Sabaq 8: Khari Harakaat',
    questions: [
      'Khari Harakaat kise kehte hain?',
      'Khari Harakaat ko kaise parhte hain?',
      'Milti julti awazon wale huroof mein farq'
    ]
  },
  {
    id: 's9', short: 'Sabaq 9', title: 'Sabaq 9: Huroof-e-Leen',
    questions: [
      'Huroof-e-Leen kitne hain aur kaun kaun se hain?',
      'Waw Leen aur Ya Leen kab hoga?',
      'Huroof-e-Leen ko kis tarah parhte hain?'
    ]
  },
  {
    id: 's10', short: 'Sabaq 10', title: 'Sabaq 10: Pichle Asbaq ki Mashq',
    questions: [
      'Harakaat, Tanween aur Maddah ki pehchan',
      'Khari Harakaat aur Huroof-e-Leen ki pehchan',
      'Hije aur Rawan ki mukammal mashq'
    ]
  },
  {
    id: 's11', short: 'Sabaq 11', title: 'Sabaq 11: Sukoon (Jazm) & Qalqalah',
    questions: [
      'Qalqalah ke kya ma\'ni hain?',
      'Huroof-e-Qalqalah kitne hain, kaun kaun se hain aur in ka majmua kya hai?',
      'Huroof-e-Qalqalah mein kab qalqalah khoob zahir hoga?',
      'Agar Huroof-e-Qalqalah mushaddad hon to unhein kaise parhenge?',
      'Hamza Sakinah ko kaise parhenge?'
    ]
  },
  {
    id: 's12', short: 'Sabaq 12', title: 'Sabaq 12: Noon Sakin (Izhar, Ikhfa)',
    questions: [
      'Noon Sakin aur Tanween ke kitne qawaid hain aur kaun kaun se hain?',
      'Izhar ka qaida sunayein',
      'Huroof-e-Halqi kitne hain aur kaun kaun se hain?',
      'Ikhfa ka qaida sunayein',
      'Huroof-e-Ikhfa kitne hain aur kaun kaun se hain?'
    ]
  },
  {
    id: 's13', short: 'Sabaq 13', title: 'Sabaq 13: Tashdeed',
    questions: [
      'Tashdeed kise kehte hain aur tashdeed wale harf ko kya kehte hain?',
      'Noon mushaddad aur Meem mushaddad mein kya hoga?',
      'Ghunna kise kehte hain aur is ki miqdar kya hai?',
      'Mushaddad harf ko kis tarah parhenge?'
    ]
  },
  {
    id: 's14', short: 'Sabaq 14', title: 'Sabaq 14: Noon Sakin (Idgham, Iqlab)',
    questions: [
      'Idgham ka qaida sunayein',
      'Huroof-e-Yarmaloon kitne hain aur kaun kaun se hain?',
      'Iqlab ka qaida sunayein'
    ]
  },
  {
    id: 's15', short: 'Sabaq 15', title: 'Sabaq 15: Meem Sakin ke Qawaid',
    questions: [
      'Meem Sakin ke kitne qawaid hain aur kaun kaun se hain?',
      'Idgham Shafawi ka qaida sunayein',
      'Ikhfa Shafawi ka qaida sunayein',
      'Izhar Shafawi ka qaida sunayein'
    ]
  },
  {
    id: 's16', short: 'Sabaq 16', title: 'Sabaq 16: Tafkheem & Tarqeeq',
    questions: [
      'Tafkheem o Tarqeeq ke kya ma\'ni hain?',
      'Ism-e-Jalalat Allah ke Lam ko kab pur aur kab bareek parhenge?',
      'Alif ko kab pur aur kab bareek parhenge?',
      'Ra ko pur parhne ki sooratein batayein',
      'Ra ko bareek parhne ki sooratein batayein',
      'Aarzi zer kise kehte hain?'
    ]
  },
  {
    id: 's17', short: 'Sabaq 17', title: 'Sabaq 17: Maddaat',
    questions: [
      'Madd ke kya ma\'ni hain, is ke kitne sabab hain aur kaun kaun se hain?',
      'Madd ki kitni qismein hain aur kaun kaun si hain?',
      'Madd Muttasil aur Madd Munfasil kab hoga aur kitna khenchte hain?',
      'Madd Lazim aur Madd Leen Lazim kab hoga aur kitna khenchte hain?',
      'Madd Aariz aur Madd Leen Aariz kab hoga aur kitna khenchte hain?'
    ]
  },
  {
    id: 's18', short: 'Sabaq 18', title: 'Sabaq 18: Huroof-e-Muqatta\'at',
    questions: [
      'Huroof-e-Muqatta\'at ki alag-alag adaigi',
      'Maddaat aur Ghunna ki miqdar ki adaigi'
    ]
  },
  {
    id: 's19', short: 'Sabaq 19', title: 'Sabaq 19: Zaaid Alif',
    questions: [
      'Zaaid Alif kise kehte hain aur kya isay parhte hain?'
    ]
  },
  {
    id: 's20', short: 'Sabaq 20', title: 'Sabaq 20: Mutafarriq Qawaid',
    questions: [
      'Dunya, Bunyan, Sinwan aur Qinwan ke Noon Sakin mein kaun sa qaida hoga?',
      'Saktah kise kehte hain?',
      'Tasheel ke kya ma\'ni hain?',
      'Imalah kise kehte hain aur Imalah ki Ra ko kis tarah parhenge?'
    ]
  },
  {
    id: 's21', short: 'Sabaq 21', title: 'Sabaq 21: Waqf & Alamaat',
    questions: [
      'Waqf ke kya ma\'ni hain?',
      'Waqf ki halat mein harakaat, do zabar aur gol ta ka kya hukm hai?',
      'Noon-e-Qutni kise kehte hain?',
      'Alamaat-e-Waqf ki wazahat farmayein',
      'I\'adah kise kehte hain?'
    ]
  },
  {
    id: 's22', short: 'Sabaq 22', title: 'Sabaq 22: Namaz',
    questions: [
      'Takbeer-e-Tahreemah, Sana, Ta\'awwuz aur Tasmiyah',
      'Surah Fatiha aur Surah Ikhlas',
      'Ruku o Sajdah ki tasbeehat aur Tashahhud',
      'Durood-e-Ibrahim, Dua-e-Masoora aur Dua-e-Qunoot'
    ]
  },
  {
    id: 'kalmas', short: '6 Kalmas', title: '6 Kalmas', isKalma: true,
    questions: [
      '1st Kalma — Tayyibah',
      '2nd Kalma — Shahadah',
      '3rd Kalma — Tamjeed',
      '4th Kalma — Tawheed',
      '5th Kalma — Astaghfar',
      '6th Kalma — Radde Kufr'
    ]
  },
  {
    id: 'duas', short: 'Masnoon Duas', title: 'Masnoon Duas',
    questions: [
      'Sabaq yaad karne se pehle ki dua',
      'Khane se pehle aur baad ki dua',
      'Sone aur jaagne ki dua',
      'Ilm mein izafe ki dua'
    ]
  },
  {
    id: 'faraiz', short: 'Wudu/Namaz Faraiz', title: 'Wudu, Ghusl & Namaz Faraiz',
    questions: [
      'Wudu ke kitne faraiz hain aur kaun kaun se hain?',
      'Ghusl ke kitne faraiz hain aur kaun kaun se hain?',
      'Tayammum ke kitne faraiz hain aur kaun kaun se hain?',
      'Namaz ki kitni sharait hain aur kaun kaun si hain?',
      'Namaz ke kitne faraiz hain aur kaun kaun se hain?'
    ]
  }
];

const QUICK_MISTAKE_TAGS = ['Makharij', 'Hije', 'Harakaat', 'Tajweed', 'Fluency', 'Perfect'];

let activeMarkRows = [];
let currentPreviewMarkId = null;
let currentPreviewIsFull = false;

function getGradeInfo(pct) {
  if (pct >= 90) return { grade: 'A+', label: 'Excellent', cls: 'bg-emerald-50 text-emerald-700' };
  if (pct >= 80) return { grade: 'A', label: 'Very Good', cls: 'bg-teal-50 text-teal-700' };
  if (pct >= 70) return { grade: 'B', label: 'Good', cls: 'bg-indigo-50 text-indigo-700' };
  if (pct >= 60) return { grade: 'C', label: 'Satisfactory', cls: 'bg-amber-50 text-amber-700' };
  return { grade: 'D', label: 'Needs Practice', cls: 'bg-rose-50 text-rose-700' };
}

function renderTopicPills() {
  const wrap = document.getElementById('qaidaTopicPills');
  if (!wrap) return;
  const selectedIds = new Set(activeMarkRows.map(r => r.syllabusId));

  wrap.innerHTML = MADANI_QAIDA_SYLLABUS.map(item => {
    const isSelected = selectedIds.has(item.id);
    return `<button type="button" data-toggle-topic="${item.id}" class="px-2.5 py-1 rounded-full text-xs font-semibold border transition ${
      isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
    }">${escapeHtml(item.short)}</button>`;
  }).join('');
}

function updateLiveMarkTotals() {
  const totalSum = activeMarkRows.reduce((acc, r) => acc + (Number(r.total) || 0), 0);
  const obtainedSum = activeMarkRows.reduce((acc, r) => acc + (Number(r.obtained) || 0), 0);

  const totalBadge = document.getElementById('markTotalBadge');
  const obtBadge = document.getElementById('markObtainedBadge');
  const hint = document.getElementById('markValidationHint');

  if (totalBadge) {
    totalBadge.textContent = `Total: ${totalSum} / 100`;
    totalBadge.className = totalSum === 100
      ? 'px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200'
      : 'px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200';
  }
  if (obtBadge) {
    const g = getGradeInfo(totalSum > 0 ? Math.round((obtainedSum / totalSum) * 100) : 0);
    obtBadge.textContent = `Obtained: ${obtainedSum} / ${totalSum} (${g.grade})`;
  }
  if (hint) {
    if (activeMarkRows.length === 0) {
      hint.textContent = 'Kam az kam 1 sawal/topic add karein.';
      hint.className = 'text-xs font-medium text-slate-500';
    } else if (totalSum === 100) {
      hint.textContent = 'Total exact 100 marks hai — Save karne ke liye ready!';
      hint.className = 'text-xs font-semibold text-emerald-700';
    } else {
      const diff = 100 - totalSum;
      hint.textContent = diff > 0
        ? `Abhi ${diff} marks kam hain — "Auto-Split 100 Marks" dabakar adjust karein.`
        : `Total ${Math.abs(diff)} marks zyada hain — exact 100 karein.`;
      hint.className = 'text-xs font-semibold text-rose-600';
    }
  }
}

function renderActiveMarkRows() {
  const container = document.getElementById('markRowsContainer');
  const empty = document.getElementById('markRowsEmpty');
  if (!container || !empty) return;

  renderTopicPills();

  if (activeMarkRows.length === 0) {
    container.innerHTML = '';
    empty.classList.remove('hidden');
    updateLiveMarkTotals();
    return;
  }

  empty.classList.add('hidden');
  container.innerHTML = activeMarkRows.map((row, idx) => {
    const qList = Array.isArray(row.questions) ? row.questions : [];
    const labelText = row.isKalma ? 'Kalma Select:' : 'Sawal Select:';
    const placeholderText = row.isKalma ? 'Kaunsa Kalma suna...' : 'Poocha gaya sawal yahan aayega...';

    return `
      <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2" data-row-idx="${idx}">
        <!-- Line 1: Chapter, Marks & +Q / Remove -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
          <div class="md:col-span-6">
            <input type="text" data-field="topic" value="${escapeHtml(row.topic)}" placeholder="Sabaq / Chapter Name" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800" />
          </div>
          <div class="grid grid-cols-2 gap-2 md:col-span-4">
            <input type="number" min="1" max="100" data-field="total" value="${row.total}" placeholder="Total" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-center" title="Total Marks" />
            <input type="number" min="0" max="${row.total || 100}" data-field="obtained" value="${row.obtained}" placeholder="Obtained" class="w-full px-2.5 py-1.5 rounded-lg border border-indigo-300 bg-white text-xs font-bold text-indigo-700 text-center" title="Obtained Marks" />
          </div>
          <div class="md:col-span-2 flex justify-end gap-1">
            <button type="button" data-dup-row="${idx}" class="px-2 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100" title="Isi chapter se ek aur sawal add karein">+Q</button>
            <button type="button" data-remove-row="${idx}" class="px-2 py-1 rounded-lg text-xs font-bold bg-rose-50 text-rose-600 hover:bg-rose-100" title="Remove">✕</button>
          </div>
        </div>

        <!-- Line 2: Sawal / Kalma Category Dropdown + Input Line -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
          ${qList.length > 0 ? `
            <div class="md:col-span-5">
              <select data-q-select="${idx}" class="w-full px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50/70 text-xs font-semibold text-emerald-900">
                <option value="">-- ${labelText} --</option>
                ${qList.map(q => `<option value="${escapeHtml(q)}" ${row.question === q ? 'selected' : ''}>${escapeHtml(q)}</option>`).join('')}
              </select>
            </div>
          ` : ''}
          <div class="${qList.length > 0 ? 'md:col-span-7' : 'md:col-span-12'}">
            <input type="text" data-field="question" value="${escapeHtml(row.question || '')}" placeholder="${placeholderText}" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800" />
          </div>
        </div>

        <!-- Line 3: Ghalti Tags + Input Line -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
          <div class="md:col-span-7 flex flex-wrap items-center gap-1">
            <span class="text-[11px] font-bold text-slate-500 mr-1">Ghalti:</span>
            ${QUICK_MISTAKE_TAGS.map(tag => `
              <button type="button" data-tag-row="${idx}" data-tag-val="${tag}" class="px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                (row.note || '').includes(tag)
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }">${tag}</button>
            `).join('')}
          </div>
          <div class="md:col-span-5">
            <input type="text" data-field="note" value="${escapeHtml(row.note || '')}" placeholder="Ghalti / Weakness note..." class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-700" />
          </div>
        </div>
      </div>
    `;
  }).join('');

  updateLiveMarkTotals();
}

function autoSplit100() {
  const n = activeMarkRows.length;
  if (n === 0) return showToast('Pehle sawal/chapter add karein!');
  const base = Math.floor(100 / n);
  let rem = 100 % n;
  activeMarkRows.forEach(r => {
    r.total = base + (rem > 0 ? 1 : 0);
    if (rem > 0) rem--;
    if (Number(r.obtained) > r.total) r.obtained = r.total;
  });
  renderActiveMarkRows();
  showToast('100 marks sab sawalon par barabar baant diye gaye!');
}

function createRowFromSyllabus(item) {
  return {
    syllabusId: item.id,
    topic: item.title,
    isKalma: Boolean(item.isKalma),
    questions: item.questions || [],
    question: '',
    total: 10,
    obtained: '',
    note: ''
  };
}

function applySyllabusPreset(preset) {
  let ids = [];
  let title = '';
  if (preset === 's1_9_kalma') {
    ids = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 'kalmas'];
    title = 'Madani Qaida Test (Sabaq 1-9 + Kalmas)';
  } else if (preset === 's1_5') {
    ids = ['s1', 's2', 's3', 's4', 's5'];
    title = 'Madani Qaida Test (Sabaq 1-5)';
  } else if (preset === 's10_15') {
    ids = ['s10', 's11', 's12', 's13', 's14', 's15'];
    title = 'Madani Qaida Test (Sabaq 10-15)';
  } else if (preset === 's16_22') {
    ids = ['s16', 's17', 's18', 's19', 's20', 's21', 's22'];
    title = 'Madani Qaida Test (Sabaq 16-22)';
  }

  activeMarkRows = ids.map(id => createRowFromSyllabus(MADANI_QAIDA_SYLLABUS.find(x => x.id === id)));
  const titleEl = document.getElementById('markTestTitle');
  if (titleEl && !titleEl.value.trim()) titleEl.value = title;
  autoSplit100();
}

function buildResultCardHtml(m, includeQuestions = false) {
  const stu = (state.students || []).find(s => s.id === m.studentId);
  const stuName = stu ? `${stu.name} (${stu.rollNo})` : 'Student';
  const pct = m.total > 0 ? Math.round((m.obtained / m.total) * 100) : 0;
  const g = getGradeInfo(pct);
  const dateStr = m.date || new Date().toISOString().slice(0, 10);
  const rows = Array.isArray(m.breakdown) && m.breakdown.length > 0
    ? m.breakdown
    : [{ topic: m.subject || m.testTitle, total: m.total, obtained: m.obtained, note: m.overallNote || '-', question: '' }];

  return `
    <div style="background:#FAF7F0; border:2px solid #C59638; border-radius:16px; overflow:hidden; font-family:system-ui,-apple-system,sans-serif; color:#1E293B;">
      <div style="background:linear-gradient(90deg,#063322,#0A4D33); color:#FFFFFF; padding:18px 22px; border-bottom:3px solid #C59638; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <div style="font-size:18px; font-weight:800; letter-spacing:-0.2px;">Raza Tutors — Online Quran Academy</div>
          <div style="font-size:11px; color:#E6CFA0; margin-top:2px;">${includeQuestions ? 'Full Test Record Invoice (Questions &amp; Mistakes)' : 'Official Test Evaluation &amp; Progress Report'}</div>
        </div>
        <div style="text-align:right; font-size:11px; color:#E6CFA0;">
          <div><strong>WhatsApp:</strong> +92 334 7733821</div>
          <div><strong>Date:</strong> ${escapeHtml(dateStr)}</div>
        </div>
      </div>

      <div style="padding:18px 22px;">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; background:#FFFDF8; border:1px solid rgba(197,150,56,0.35); border-radius:12px; padding:12px 14px; margin-bottom:14px;">
          <div>
            <div style="font-size:10px; text-transform:uppercase; color:#64748B; font-weight:700;">Student Name</div>
            <div style="font-size:15px; font-weight:800; color:#0A4D33;">${escapeHtml(stuName)}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:10px; text-transform:uppercase; color:#64748B; font-weight:700;">Test Title</div>
            <div style="font-size:14px; font-weight:700; color:#1E293B;">${escapeHtml(m.testTitle)}</div>
          </div>
        </div>

        <table style="width:100%; border-collapse:collapse; background:#FFFDF8; border:1px solid #E2E8F0; font-size:12px;">
          <thead>
            <tr style="background:#0A4D33; color:#FFFFFF;">
              <th style="padding:8px 10px; text-align:left;">Sabaq / Topic</th>
              <th style="padding:8px 10px; text-align:center;">Total</th>
              <th style="padding:8px 10px; text-align:center;">Obtained</th>
              <th style="padding:8px 10px; text-align:left;">Remarks / Mistakes</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r, i) => {
              const qStr = r.question || (Array.isArray(r.askedQuestions) ? r.askedQuestions.join(' • ') : '');
              return `
                <tr style="background:${i % 2 === 0 ? '#FFFDF8' : '#FAF7F0'}; border-bottom:1px solid #E2E8F0;">
                  <td style="padding:8px 10px; font-weight:600; color:#0F172A; vertical-align:top;">
                    <div>${escapeHtml(r.topic)}</div>
                    ${includeQuestions && qStr ? `
                      <div style="margin-top:4px; font-size:11px; font-weight:500; color:#0A4D33; background:#ECFDF5; border:1px solid #A7F3D0; border-radius:6px; padding:3px 7px;">
                        <strong>Sawal:</strong> ${escapeHtml(qStr)}
                      </div>
                    ` : ''}
                  </td>
                  <td style="padding:8px 10px; text-align:center; color:#475569; vertical-align:top;">${r.total}</td>
                  <td style="padding:8px 10px; text-align:center; font-weight:800; color:#0A4D33; vertical-align:top;">${r.obtained}</td>
                  <td style="padding:8px 10px; color:#334155; vertical-align:top;">${escapeHtml(r.note || 'Good')}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>

        <div style="margin-top:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:#0A4D33; color:#FFFFFF; padding:12px 16px; border-radius:12px;">
          <div>
            <div style="font-size:11px; color:#E6CFA0;">Final Score</div>
            <div style="font-size:20px; font-weight:800;">${m.obtained} / ${m.total} (${pct}%)</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:11px; color:#E6CFA0;">Performance Grade</div>
            <div style="font-size:18px; font-weight:800; color:#FDE68A;">Grade ${g.grade} — ${g.label}</div>
          </div>
        </div>

        ${m.overallNote ? `
          <div style="margin-top:12px; padding:10px 14px; background:#FFFDF8; border-left:4px solid #C59638; border-radius:8px; font-size:12px;">
            <strong style="color:#0A4D33;">Teacher's Overall Note:</strong> ${escapeHtml(m.overallNote)}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function buildResultText(m, includeQuestions = false) {
  const stu = (state.students || []).find(s => s.id === m.studentId);
  const pct = m.total > 0 ? Math.round((m.obtained / m.total) * 100) : 0;
  const g = getGradeInfo(pct);
  const rows = Array.isArray(m.breakdown) && m.breakdown.length > 0 ? m.breakdown : [];

  let msg = `*Raza Tutors — Online Quran Academy*\n`;
  msg += includeQuestions ? `*Full Test Record (Invoice)*\n` : `*Official Test Result Card*\n`;
  msg += `Student: *${stu ? stu.name : 'Student'}*\n`;
  msg += `Test: ${m.testTitle}\n`;
  msg += `Date: ${m.date || '-'}\n`;
  msg += `------------------\n`;
  rows.forEach(r => {
    const qStr = r.question || (Array.isArray(r.askedQuestions) ? r.askedQuestions.join(', ') : '');
    msg += `• ${r.topic}: *${r.obtained}/${r.total}*${r.note ? ` (${r.note})` : ''}\n`;
    if (includeQuestions && qStr) msg += `   ↳ Sawal: ${qStr}\n`;
  });
  msg += `------------------\n`;
  msg += `*Total Marks: ${m.obtained} / ${m.total} (${pct}%)*\n`;
  msg += `*Grade: ${g.grade} (${g.label})*\n`;
  if (m.overallNote) msg += `Teacher Note: ${m.overallNote}\n`;
  return msg;
}

function openResultCardModal(markId, includeQuestions = false) {
  const m = (state.marks || []).find(x => x.id === markId);
  if (!m) return;
  currentPreviewMarkId = markId;
  currentPreviewIsFull = includeQuestions;
  const heading = document.querySelector('#resultCardModal h3');
  if (heading) {
    heading.textContent = includeQuestions ? 'Full Test Record (Invoice)' : 'Official Test Result Card';
  }
  document.getElementById('resultCardBody').innerHTML = buildResultCardHtml(m, includeQuestions);
  document.getElementById('resultCardModal').classList.remove('hidden');
}

function sendResultToWhatsApp(markId, includeQuestions = false) {
  const m = (state.marks || []).find(x => x.id === markId);
  if (!m) return;
  const stu = (state.students || []).find(s => s.id === m.studentId);
  const msg = buildResultText(m, includeQuestions);
  const phoneDigits = stu && stu.phone ? String(stu.phone).replace(/[^0-9]/g, '') : '';
  const url = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(msg)}`
    : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

function renderMarksSection() {
  const select = document.getElementById('markStudentSelect');
  if (select) {
    const prevSel = select.value;
    select.innerHTML = (state.students || []).map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.rollNo)} - ${escapeHtml(s.name)}</option>`).join('');
    if (prevSel && (state.students || []).some(s => s.id === prevSel)) select.value = prevSel;
  }

  const dateInput = document.getElementById('markTestDate');
  if (dateInput && !dateInput.value) dateInput.value = new Date().toISOString().slice(0, 10);

  renderActiveMarkRows();

  const tbody = document.getElementById('marksTableBody');
  const empty = document.getElementById('marksEmptyState');
  if (!state.marks || state.marks.length === 0) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  tbody.innerHTML = state.marks.map(m => {
    const stu = (state.students || []).find(s => s.id === m.studentId);
    const pct = m.total > 0 ? Math.round((m.obtained / m.total) * 100) : 0;
    const g = getGradeInfo(pct);
    const topicCount = Array.isArray(m.breakdown) ? `${m.breakdown.length} questions/items` : escapeHtml(m.subject || '-');
    return `
      <tr>
        <td class="py-3 px-4 font-semibold text-slate-900">${escapeHtml(stu ? `${stu.rollNo} - ${stu.name}` : 'Removed')}</td>
        <td class="py-3 px-4 text-xs text-slate-500">${escapeHtml(m.date || '-')}</td>
        <td class="py-3 px-4">
          <div class="font-semibold text-slate-800">${escapeHtml(m.testTitle)}</div>
          <div class="text-xs text-slate-500">${topicCount}</div>
        </td>
        <td class="py-3 px-4 text-right font-bold text-slate-900">${m.obtained} / ${m.total}</td>
        <td class="py-3 px-4 text-center"><span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${g.cls}">${g.grade} (${pct}%)</span></td>
        <td class="py-3 px-4 text-right whitespace-nowrap space-x-1">
          <button type="button" data-action="view-record" data-id="${escapeHtml(m.id)}" class="px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100">Full Record</button>
          <button type="button" data-action="view-card" data-id="${escapeHtml(m.id)}" class="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100">Result Card</button>
          <button type="button" data-action="wa-card" data-id="${escapeHtml(m.id)}" class="px-2.5 py-1 rounded-md text-xs font-semibold bg-green-50 text-green-700 hover:bg-green-100">WhatsApp</button>
          <button type="button" data-action="delete-mark" data-id="${escapeHtml(m.id)}" class="px-2.5 py-1 rounded-md text-xs bg-rose-50 text-rose-700 hover:bg-rose-100">Delete</button>
        </td>
      </tr>
    `;
  }).join('');
}

async function handleSaveTest(openAsFullRecord = false) {
  const studentId = document.getElementById('markStudentSelect').value;
  const testTitle = document.getElementById('markTestTitle').value.trim();
  const date = document.getElementById('markTestDate').value || new Date().toISOString().slice(0, 10);
  const overallNote = document.getElementById('markOverallNote').value.trim();

  if (!studentId || !testTitle) return showToast('Student chunein aur Test Title likhein!');
  if (activeMarkRows.length === 0) return showToast('Kam az kam 1 sawal/chapter add karein!');

  let totalSum = 0;
  let obtainedSum = 0;
  for (const r of activeMarkRows) {
    const t = Number(r.total);
    const o = Number(r.obtained);
    if (!r.topic.trim()) return showToast('Har row ka Chapter/Topic naam likhein!');
    if (!Number.isFinite(t) || t <= 0) return showToast(`"${r.topic}" ke Total marks sahi likhein!`);
    if (r.obtained === '' || !Number.isFinite(o) || o < 0 || o > t) {
      return showToast(`"${r.topic}" ke Obtained marks 0 se ${t} ke darmiyan likhein!`);
    }
    totalSum += t;
    obtainedSum += o;
  }

  if (totalSum !== 100) {
    return showToast(`Grand Total exact 100 hona chahiye (abhi ${totalSum} hai). Auto-Split 100 use karein!`);
  }

  const newRecord = {
    id: 'mk_' + Date.now(),
    studentId,
    testTitle,
    date,
    subject: `${activeMarkRows.length} Questions`,
    obtained: obtainedSum,
    total: 100,
    overallNote,
    breakdown: activeMarkRows.map(r => ({
      topic: r.topic.trim(),
      question: (r.question || '').trim(),
      total: Number(r.total),
      obtained: Number(r.obtained),
      note: (r.note || '').trim()
    }))
  };

  state.marks.unshift(newRecord);
  document.getElementById('markTestTitle').value = '';
  document.getElementById('markOverallNote').value = '';
  activeMarkRows = [];
  await saveState();
  renderMarksSection();
  openResultCardModal(newRecord.id, openAsFullRecord);
  showToast(openAsFullRecord ? 'Full Record Invoice saved!' : 'Result Card saved!');
}

// Click Listeners (Presets, Toggle Chapter Pill, +Q Duplicate, Remove, Mistake Tags)
document.getElementById('viewMarks').addEventListener('click', (e) => {
  const presetBtn = e.target.closest('button[data-preset]');
  if (presetBtn) return applySyllabusPreset(presetBtn.getAttribute('data-preset'));

  const toggleBtn = e.target.closest('button[data-toggle-topic]');
  if (toggleBtn) {
    const id = toggleBtn.getAttribute('data-toggle-topic');
    const hasTopic = activeMarkRows.some(r => r.syllabusId === id);
    if (hasTopic) {
      activeMarkRows = activeMarkRows.filter(r => r.syllabusId !== id);
    } else {
      const item = MADANI_QAIDA_SYLLABUS.find(x => x.id === id);
      if (item) activeMarkRows.push(createRowFromSyllabus(item));
    }
    return renderActiveMarkRows();
  }

  const dupBtn = e.target.closest('button[data-dup-row]');
  if (dupBtn) {
    const idx = Number(dupBtn.getAttribute('data-dup-row'));
    const orig = activeMarkRows[idx];
    if (orig) {
      activeMarkRows.splice(idx + 1, 0, {
        ...orig,
        question: '',
        obtained: '',
        note: ''
      });
      renderActiveMarkRows();
    }
    return;
  }

  const removeBtn = e.target.closest('button[data-remove-row]');
  if (removeBtn) {
    activeMarkRows.splice(Number(removeBtn.getAttribute('data-remove-row')), 1);
    return renderActiveMarkRows();
  }

  const tagBtn = e.target.closest('button[data-tag-row]');
  if (tagBtn) {
    const idx = Number(tagBtn.getAttribute('data-tag-row'));
    const val = tagBtn.getAttribute('data-tag-val');
    const row = activeMarkRows[idx];
    if (!row) return;
    if (val === 'Perfect') {
      row.note = 'Perfect';
    } else {
      const parts = (row.note || '').split(',').map(s => s.trim()).filter(s => s && s !== 'Perfect');
      const pos = parts.indexOf(val);
      if (pos >= 0) parts.splice(pos, 1);
      else parts.push(val);
      row.note = parts.join(', ');
    }
    return renderActiveMarkRows();
  }
});

// Dropdown & Input Listeners
document.getElementById('markRowsContainer').addEventListener('change', (e) => {
  const qSel = e.target.closest('select[data-q-select]');
  if (!qSel) return;
  const idx = Number(qSel.getAttribute('data-q-select'));
  if (!activeMarkRows[idx]) return;
  activeMarkRows[idx].question = qSel.value;
  renderActiveMarkRows();
});

document.getElementById('markRowsContainer').addEventListener('input', (e) => {
  const rowEl = e.target.closest('[data-row-idx]');
  if (!rowEl) return;
  const idx = Number(rowEl.getAttribute('data-row-idx'));
  const field = e.target.getAttribute('data-field');
  if (!activeMarkRows[idx] || !field) return;
  activeMarkRows[idx][field] = (field === 'total' || field === 'obtained')
    ? (e.target.value === '' ? '' : Number(e.target.value))
    : e.target.value;
  updateLiveMarkTotals();
});

document.getElementById('btnAddCustomTopic').addEventListener('click', () => {
  activeMarkRows.push({
    syllabusId: 'custom_' + Date.now(),
    topic: '',
    isKalma: false,
    questions: [],
    question: '',
    total: 10,
    obtained: '',
    note: ''
  });
  renderActiveMarkRows();
});

document.getElementById('btnClearTopics').addEventListener('click', () => {
  activeMarkRows = [];
  renderActiveMarkRows();
});

document.getElementById('btnAutoSplit100').addEventListener('click', autoSplit100);
document.getElementById('btnAddMarkRecord').addEventListener('click', () => handleSaveTest(false));
document.getElementById('btnSaveFullRecord').addEventListener('click', () => handleSaveTest(true));

// Table Actions
document.getElementById('marksTableBody').addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const action = btn.getAttribute('data-action');
  const id = btn.getAttribute('data-id');

  if (action === 'view-record') return openResultCardModal(id, true);
  if (action === 'view-card') return openResultCardModal(id, false);
  if (action === 'wa-card') return sendResultToWhatsApp(id, false);

  if (action === 'delete-mark') {
    const item = (state.marks || []).find(m => m.id === id);
    const ok = await showConfirmModal({
      title: 'Delete Test Evaluation?',
      message: `Kya aap "${item ? item.testTitle : 'this test result'}" delete karna chahte hain?`,
      confirmText: 'Haan, Delete Karein',
      variant: 'danger'
    });
    if (!ok) return;
    state.marks = state.marks.filter(m => m.id !== id);
    await saveState();
    renderMarksSection();
    showToast('Evaluation deleted.');
  }
});

// Modal Actions (Copy, WhatsApp, Print PDF, Close)
document.getElementById('btnCloseResultCard').addEventListener('click', () => {
  document.getElementById('resultCardModal').classList.add('hidden');
});

document.getElementById('btnCopyResultText').addEventListener('click', async () => {
  const m = (state.marks || []).find(x => x.id === currentPreviewMarkId);
  if (!m) return;
  try {
    await navigator.clipboard.writeText(buildResultText(m, currentPreviewIsFull));
    showToast('Report text copied!');
  } catch {
    showToast('Copy failed — WhatsApp button use karein.');
  }
});

document.getElementById('btnWhatsappResultCard').addEventListener('click', () => {
  if (currentPreviewMarkId) sendResultToWhatsApp(currentPreviewMarkId, currentPreviewIsFull);
});

document.getElementById('btnPrintResultCard').addEventListener('click', () => {
  const html = document.getElementById('resultCardBody').innerHTML;
  const w = window.open('', '_blank', 'width=820,height=900');
  if (!w) return showToast('Popup blocked! Browser mein popup allow karein.');
  w.document.write(`<!DOCTYPE html><html><head><title>Result Card</title><style>body{margin:24px;background:#fff;}@media print{body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}}</style></head><body>${html}<script>window.onload=function(){window.print();};<\/script></body></html>`);
  w.document.close();
});
