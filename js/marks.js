// ==========================================
// TAB 9: MADANI QAIDA QUESTION-BASED 100-MARKS TEST & LUXURY RESULT CARD SYSTEM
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

function getMonthYearFromDate(dateStr) {
  const months = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];
  const parts = String(dateStr || '').split('-');
  if (parts.length === 3) {
    const year = parts[0];
    const mIdx = Number(parts[1]) - 1;
    if (year && mIdx >= 0 && mIdx < 12) {
      return { month: months[mIdx], year };
    }
  }
  const now = new Date();
  return { month: months[now.getMonth()], year: String(now.getFullYear()) };
}

function ensureHtml2CanvasLoaded() {
  if (typeof window.html2canvas === 'function') return Promise.resolve(window.html2canvas);
  return new Promise((resolve, reject) => {
    const existing = document.getElementById('rqaHtml2CanvasLib');
    if (existing) {
      existing.addEventListener('load', () => resolve(window.html2canvas));
      existing.addEventListener('error', reject);
      return;
    }
    const script = document.createElement('script');
    script.id = 'rqaHtml2CanvasLib';
    script.src = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
    script.onload = () => resolve(window.html2canvas);
    script.onerror = () => reject(new Error('html2canvas load nahi ho saka.'));
    document.head.appendChild(script);
  });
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

// LUXURY ROYAL RESULT CARD (PERCENTAGE ONLY) vs FULL RECORD (QUESTIONS + MISTAKES)
function buildResultCardHtml(m, isFullRecord = false) {
  const stu = (state.students || []).find(s => s.id === m.studentId);
  const stuName = stu ? stu.name : 'Student';
  const stuRoll = stu && stu.rollNo ? stu.rollNo : 'N/A';
  const pct = m.total > 0 ? Math.round((m.obtained / m.total) * 100) : 0;
  const g = getGradeInfo(pct);
  const dateStr = m.date || new Date().toISOString().slice(0, 10);
  const { month, year } = getMonthYearFromDate(dateStr);
  const testType = (m.testType || 'Weekly Test').toUpperCase();

  const rows = Array.isArray(m.breakdown) && m.breakdown.length > 0
    ? m.breakdown
    : [{ topic: m.subject || m.testTitle, total: m.total, obtained: m.obtained, note: m.overallNote || '-', question: '' }];

  const reportBadge = isFullRecord
    ? `${escapeHtml(testType)} • FULL RECORD INVOICE`
    : `${escapeHtml(testType)} • RESULT CARD`;

  return `
    <div id="luxuryResultCardCapture" style="width:100%; max-width:680px; margin:0 auto; background:#FAF7F0; padding:8px; border-radius:18px; font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif; color:#1E293B; box-sizing:border-box;">
      <div style="border:2.5px solid #C59638; border-radius:14px; padding:4px; background:#FAF7F0;">
        <div style="border:1px solid rgba(197,150,56,0.55); border-radius:10px; overflow:hidden; background:#FAF7F0;">

          <!-- Centered Luxury Royal Header with Corner Month & Year Tags -->
          <div style="background:linear-gradient(135deg,#052B1D 0%,#0A4D33 50%,#052B1D 100%); color:#FFFFFF; padding:12px 18px 14px; text-align:center; border-bottom:3px solid #C59638;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
              <span style="display:inline-block; background:rgba(197,150,56,0.18); border:1px solid rgba(197,150,56,0.7); color:#F3D89B; font-size:9.5px; font-weight:800; letter-spacing:1.2px; padding:2px 10px; border-radius:999px;">
                ${escapeHtml(month)}
              </span>
              <span style="display:inline-block; background:rgba(197,150,56,0.18); border:1px solid rgba(197,150,56,0.7); color:#F3D89B; font-size:9.5px; font-weight:800; letter-spacing:1.2px; padding:2px 10px; border-radius:999px;">
                ${escapeHtml(year)}
              </span>
            </div>

            <div style="width:44px; height:44px; margin:0 auto 7px; border-radius:12px; background:rgba(197,150,56,0.16); border:2px solid #C59638; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:15px; letter-spacing:1px; color:#F3D89B;">
              RQA
            </div>
            <div style="font-size:19px; font-weight:800; letter-spacing:0.2px; color:#FFFFFF; line-height:1.2;">
              Raza Tutors — Online Quran Academy
            </div>
            <div style="font-size:10px; color:#E6CFA0; letter-spacing:1.5px; text-transform:uppercase; margin-top:3px;">
              Learn • Recite • Grow
            </div>

            <div style="display:flex; align-items:center; justify-content:center; gap:8px; max-width:200px; margin:8px auto 7px;">
              <span style="flex:1; height:1px; background:#C59638; opacity:0.6;"></span>
              <span style="width:6px; height:6px; background:#E6CFA0; transform:rotate(45deg); display:inline-block;"></span>
              <span style="flex:1; height:1px; background:#C59638; opacity:0.6;"></span>
            </div>

            <div style="display:inline-block; background:rgba(197,150,56,0.22); border:1px solid #C59638; color:#FDE68A; font-size:10px; font-weight:800; letter-spacing:1.2px; padding:3px 14px; border-radius:999px;">
              ${reportBadge}
            </div>
          </div>

          <!-- Body -->
          <div style="padding:14px 18px 14px;">

            <!-- 2x2 Student Info Grid -->
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">
              <div style="background:#FFFDF8; border:1px solid rgba(197,150,56,0.4); border-radius:9px; padding:8px 11px;">
                <div style="font-size:9px; text-transform:uppercase; letter-spacing:0.7px; color:#64748B; font-weight:700;">Student Name</div>
                <div style="font-size:13.5px; font-weight:800; color:#0A4D33; margin-top:2px;">${escapeHtml(stuName)}</div>
              </div>
              <div style="background:#FFFDF8; border:1px solid rgba(197,150,56,0.4); border-radius:9px; padding:8px 11px;">
                <div style="font-size:9px; text-transform:uppercase; letter-spacing:0.7px; color:#64748B; font-weight:700;">Roll Number</div>
                <div style="font-size:13.5px; font-weight:800; color:#0A4D33; margin-top:2px;">${escapeHtml(stuRoll)}</div>
              </div>
              <div style="background:#FFFDF8; border:1px solid rgba(197,150,56,0.4); border-radius:9px; padding:8px 11px;">
                <div style="font-size:9px; text-transform:uppercase; letter-spacing:0.7px; color:#64748B; font-weight:700;">Test / Evaluation</div>
                <div style="font-size:12.5px; font-weight:700; color:#0F172A; margin-top:2px;">${escapeHtml(m.testTitle)}</div>
              </div>
              <div style="background:#FFFDF8; border:1px solid rgba(197,150,56,0.4); border-radius:9px; padding:8px 11px;">
                <div style="font-size:9px; text-transform:uppercase; letter-spacing:0.7px; color:#64748B; font-weight:700;">Test Date</div>
                <div style="font-size:12.5px; font-weight:700; color:#0F172A; margin-top:2px;">${escapeHtml(dateStr)}</div>
              </div>
            </div>

            <!-- Marks Table: Clean Percentage on Result Card | Questions + Mistakes on Full Record -->
            <div style="border:1px solid rgba(10,77,51,0.22); border-radius:10px; overflow:hidden; background:#FFFDF8;">
              <table style="width:100%; border-collapse:collapse; font-size:11.5px;">
                <thead>
                  <tr style="background:#0A4D33; color:#FFFDF8;">
                    <th style="padding:8px 10px; text-align:left; font-size:10px; text-transform:uppercase; letter-spacing:0.5px;">Sabaq / Topic</th>
                    <th style="padding:8px 6px; text-align:center; font-size:10px; text-transform:uppercase; letter-spacing:0.5px; width:54px;">Total</th>
                    <th style="padding:8px 6px; text-align:center; font-size:10px; text-transform:uppercase; letter-spacing:0.5px; width:68px;">Obtained</th>
                    <th style="padding:8px 10px; text-align:${isFullRecord ? 'left' : 'center'}; font-size:10px; text-transform:uppercase; letter-spacing:0.5px; ${isFullRecord ? '' : 'width:86px;'}">
                      ${isFullRecord ? 'Mistakes / Remarks' : 'Percentage'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map((r, i) => {
                    const qStr = r.question || (Array.isArray(r.askedQuestions) ? r.askedQuestions.join(' • ') : '');
                    const rowPct = r.total > 0 ? Math.round((r.obtained / r.total) * 100) : 0;
                    const pctBg = rowPct >= 80 ? '#ECFDF5' : (rowPct >= 60 ? '#FFFBEB' : '#FFF1F2');
                    const pctCol = rowPct >= 80 ? '#065F46' : (rowPct >= 60 ? '#92400E' : '#9F1239');
                    const pctBdr = rowPct >= 80 ? '#A7F3D0' : (rowPct >= 60 ? '#FDE68A' : '#FECDD3');
                    const rowBg = i % 2 === 0 ? '#FFFDF8' : '#F7F2E6';
                    return `
                      <tr style="background:${rowBg}; border-bottom:1px solid rgba(197,150,56,0.22);">
                        <td style="padding:6.5px 10px; font-weight:700; color:#0F172A; vertical-align:middle;">
                          <div>${escapeHtml(r.topic)}</div>
                          ${isFullRecord && qStr ? `
                            <div style="margin-top:4px; font-size:10.5px; font-weight:600; color:#0A4D33; background:#ECFDF5; border:1px solid #A7F3D0; border-radius:5px; padding:3px 7px;">
                              <strong>Sawal:</strong> ${escapeHtml(qStr)}
                            </div>
                          ` : ''}
                        </td>
                        <td style="padding:6.5px 6px; text-align:center; color:#475569; font-weight:600; vertical-align:middle;">${r.total}</td>
                        <td style="padding:6.5px 6px; text-align:center; font-weight:800; color:#0A4D33; vertical-align:middle;">${r.obtained}</td>
                        ${isFullRecord ? `
                          <td style="padding:6.5px 10px; color:#334155; font-size:11px; vertical-align:middle;">${escapeHtml(r.note || 'Good')}</td>
                        ` : `
                          <td style="padding:6.5px 8px; text-align:center; vertical-align:middle;">
                            <span style="display:inline-block; min-width:46px; padding:2px 8px; border-radius:999px; background:${pctBg}; border:1px solid ${pctBdr}; color:${pctCol}; font-weight:800; font-size:11px;">
                              ${rowPct}%
                            </span>
                          </td>
                        `}
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>

            <!-- Final Score Banner + Circular Gold Grade Seal -->
            <div style="margin-top:12px; background:linear-gradient(135deg,#063322 0%,#0A4D33 100%); border:1.5px solid #C59638; border-radius:12px; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; gap:14px; color:#FFFFFF;">
              <div style="flex:1;">
                <div style="font-size:9.5px; text-transform:uppercase; letter-spacing:1px; color:#E6CFA0; font-weight:700;">Final Score &amp; Performance</div>
                <div style="display:flex; align-items:baseline; gap:8px; margin-top:3px;">
                  <span style="font-size:23px; font-weight:800; color:#FFFFFF; line-height:1;">${m.obtained} / ${m.total}</span>
                  <span style="font-size:13px; font-weight:800; color:#FDE68A;">(${pct}%)</span>
                </div>
                <div style="margin-top:8px; width:100%; height:7px; background:rgba(255,255,255,0.16); border-radius:999px; overflow:hidden; border:1px solid rgba(197,150,56,0.35);">
                  <div style="width:${Math.min(100, Math.max(0, pct))}%; height:100%; background:linear-gradient(90deg,#D9AC4E,#FDE68A); border-radius:999px;"></div>
                </div>
                <div style="margin-top:5px; font-size:10.5px; color:#E6CFA0; font-weight:600;">
                  Standing: <strong style="color:#FFFFFF;">${g.label}</strong>
                </div>
              </div>

              <div style="flex-shrink:0; width:68px; height:68px; border-radius:50%; background:linear-gradient(135deg,#F7E2AF 0%,#C59638 100%); border:3px solid #FFFDF8; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#063322; text-align:center;">
                <div style="font-size:8px; font-weight:800; letter-spacing:0.8px; text-transform:uppercase; line-height:1;">GRADE</div>
                <div style="font-size:23px; font-weight:900; line-height:1.1; margin-top:1px;">${g.grade}</div>
              </div>
            </div>

            ${m.overallNote ? `
              <div style="margin-top:10px; padding:9px 12px; background:#FFFDF8; border:1px solid rgba(197,150,56,0.35); border-left:4px solid #C59638; border-radius:8px; font-size:11.5px; color:#1E293B; line-height:1.45;">
                <div style="font-size:9.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.7px; color:#0A4D33; margin-bottom:2px;">Teacher's Overall Remarks</div>
                <div>${escapeHtml(m.overallNote)}</div>
              </div>
            ` : ''}

            <!-- Authority Signature Row -->
            <div style="margin-top:12px; padding-top:10px; border-top:1px dashed rgba(197,150,56,0.5); display:flex; align-items:flex-end; justify-content:space-between; gap:12px;">
              <div>
                <div style="font-size:9.5px; font-weight:800; color:#0A4D33; text-transform:uppercase; letter-spacing:0.6px;">Verified Evaluation Record</div>
                <div style="font-size:10px; color:#64748B; margin-top:2px;">Issued by Raza Tutors — Online Quran Academy</div>
              </div>
              <div style="text-align:center; min-width:145px;">
                <div style="font-family:Georgia,serif; font-style:italic; font-size:14px; font-weight:700; color:#0A4D33; padding-bottom:2px;">Raza Tutors</div>
                <div style="border-top:1.5px solid #C59638; padding-top:3px; font-size:9px; font-weight:700; text-transform:uppercase; letter-spacing:0.6px; color:#64748B;">
                  Teacher / Principal Signature
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Royal Contact Footer -->
          <div style="background:linear-gradient(90deg,#052B1D 0%,#0A4D33 50%,#052B1D 100%); border-top:2px solid #C59638; padding:8px 18px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; color:#FFFFFF; font-size:10.5px; font-weight:700;">
            <span style="color:#E6CFA0;">WhatsApp: <strong style="color:#FFFFFF;">+92 334 7733821</strong></span>
            <span style="color:#E6CFA0; letter-spacing:0.7px; font-size:9.5px;">ONLINE QURAN CLASSES • 1-ON-1 TUTORING</span>
          </div>

        </div>
      </div>
    </div>
  `;
}

function buildResultText(m, isFullRecord = false) {
  const stu = (state.students || []).find(s => s.id === m.studentId);
  const pct = m.total > 0 ? Math.round((m.obtained / m.total) * 100) : 0;
  const g = getGradeInfo(pct);
  const testType = m.testType || 'Weekly Test';
  const rows = Array.isArray(m.breakdown) && m.breakdown.length > 0 ? m.breakdown : [];

  let msg = `*Raza Tutors — Online Quran Academy*\n`;
  msg += isFullRecord ? `*${testType} — Full Record (Invoice)*\n` : `*${testType} — Result Card*\n`;
  msg += `Student: *${stu ? stu.name : 'Student'}*\n`;
  msg += `Test: ${m.testTitle}\n`;
  msg += `Date: ${m.date || '-'}\n`;
  msg += `------------------\n`;
  rows.forEach(r => {
    const rowPct = r.total > 0 ? Math.round((r.obtained / r.total) * 100) : 0;
    const qStr = r.question || (Array.isArray(r.askedQuestions) ? r.askedQuestions.join(', ') : '');
    if (isFullRecord) {
      msg += `• ${r.topic}: *${r.obtained}/${r.total}*${r.note ? ` (${r.note})` : ''}\n`;
      if (qStr) msg += `   ↳ Sawal: ${qStr}\n`;
    } else {
      msg += `• ${r.topic}: *${r.obtained}/${r.total}* (${rowPct}%)\n`;
    }
  });
  msg += `------------------\n`;
  msg += `*Total Marks: ${m.obtained} / ${m.total} (${pct}%)*\n`;
  msg += `*Grade: ${g.grade} (${g.label})*\n`;
  if (m.overallNote) msg += `Teacher Note: ${m.overallNote}\n`;
  return msg;
}

function openResultCardModal(markId, isFullRecord = false) {
  const m = (state.marks || []).find(x => x.id === markId);
  if (!m) return;
  currentPreviewMarkId = markId;
  currentPreviewIsFull = isFullRecord;
  const testType = m.testType || 'Weekly Test';
  const modal = document.getElementById('resultCardModal');
  const heading = modal ? modal.querySelector('h3') : null;
  if (heading) {
    heading.textContent = isFullRecord
      ? `${testType} — Full Record (Invoice)`
      : `${testType} — Result Card`;
  }
  const body = document.getElementById('resultCardBody');
  if (body) {
    body.innerHTML = buildResultCardHtml(m, isFullRecord);
    body.scrollTop = 0;
  }
  if (modal) {
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  }
}

function closeResultCardModal() {
  const modal = document.getElementById('resultCardModal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.add('hidden');
  }
}

function sendResultToWhatsApp(markId, isFullRecord = false) {
  const m = (state.marks || []).find(x => x.id === markId);
  if (!m) return;
  const stu = (state.students || []).find(s => s.id === m.studentId);
  const msg = buildResultText(m, isFullRecord);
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
    const typeTag = m.testType ? `${escapeHtml(m.testType)} • ` : '';
    const topicCount = Array.isArray(m.breakdown) ? `${m.breakdown.length} questions/items` : escapeHtml(m.subject || '-');
    return `
      <tr>
        <td class="py-3 px-4 font-semibold text-slate-900">${escapeHtml(stu ? `${stu.rollNo} - ${stu.name}` : 'Removed')}</td>
        <td class="py-3 px-4 text-xs text-slate-500">${escapeHtml(m.date || '-')}</td>
        <td class="py-3 px-4">
          <div class="font-semibold text-slate-800">${escapeHtml(m.testTitle)}</div>
          <div class="text-xs text-slate-500">${typeTag}${topicCount}</div>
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
  const testTypeEl = document.getElementById('markTestType');
  const testType = testTypeEl ? testTypeEl.value : 'Weekly Test';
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
    testType,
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

// Click Listeners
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

// Modal Actions
document.getElementById('btnCloseResultCard').addEventListener('click', closeResultCardModal);
document.getElementById('resultCardModal').addEventListener('click', (e) => {
  if (e.target.id === 'resultCardModal') closeResultCardModal();
});

// Crisp Off-Screen HD PNG Export (html2canvas — Never Blank)
document.getElementById('btnDownloadResultPng').addEventListener('click', async () => {
  const btn = document.getElementById('btnDownloadResultPng');
  const target = document.getElementById('luxuryResultCardCapture');
  if (!target) return;

  const origText = btn.textContent;
  btn.textContent = 'Rendering HD...';
  btn.disabled = true;

  const offscreen = document.createElement('div');
  offscreen.style.cssText = 'position:fixed; left:-9999px; top:0; width:680px; background:#FAF7F0; z-index:-1;';
  const clone = target.cloneNode(true);
  clone.style.width = '680px';
  clone.style.maxWidth = '680px';
  offscreen.appendChild(clone);
  document.body.appendChild(offscreen);

  try {
    const h2c = await ensureHtml2CanvasLoaded();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    const canvas = await h2c(clone, {
      scale: 2,
      backgroundColor: '#FAF7F0',
      useCORS: true,
      logging: false,
      windowWidth: 720
    });

    const dataUrl = canvas.toDataURL('image/png');
    const m = (state.marks || []).find(x => x.id === currentPreviewMarkId);
    const stu = m ? (state.students || []).find(s => s.id === m.studentId) : null;
    const slug = `${stu ? stu.name : 'student'}-${currentPreviewIsFull ? 'full-record' : 'result-card'}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const link = document.createElement('a');
    link.download = `raza-tutors-${slug || 'result-card'}.png`;
    link.href = dataUrl;
    link.click();
    showToast('HD PNG downloaded!');
  } catch (err) {
    console.error(err);
    showToast('PNG export fail hua — internet check karein ya Print / PDF use karein.');
  } finally {
    offscreen.remove();
    btn.textContent = origText;
    btn.disabled = false;
  }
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

// Single-Page Auto-Fit A4 PDF Print
document.getElementById('btnPrintResultCard').addEventListener('click', () => {
  const html = document.getElementById('resultCardBody').innerHTML;
  const w = window.open('', '_blank', 'width=820,height=960');
  if (!w) return showToast('Popup blocked! Browser mein popup allow karein.');
  w.document.write(`<!DOCTYPE html><html><head><title>Raza Tutors Result Card</title><style>
    @page { size: A4 portrait; margin: 6mm; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 8px; background: #ffffff; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    #luxuryResultCardCapture { page-break-inside: avoid; break-inside: avoid; }
  </style></head><body>${html}<script>
    window.onload = function() {
      var card = document.getElementById('luxuryResultCardCapture');
      if (card) {
        var maxH = 1010;
        var h = card.scrollHeight;
        if (h > maxH) {
          card.style.zoom = (maxH / h).toFixed(3);
        }
      }
      setTimeout(function() { window.print(); }, 250);
    };
  <\/script></body></html>`);
  w.document.close();
});
