mountView(`
  <!-- TAB 9: EVALUATIONS & 100-MARKS RESULT CARD SYSTEM -->
  <section id="viewMarks" class="hidden space-y-4">
    <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h2 class="text-sm font-bold text-slate-800 uppercase">Madani Qaida &amp; Quran Test Builder (100 Marks)</h2>
          <p class="text-xs text-slate-500">Asbaq select karein, Auto-Split 100 dabayein, har sabaq ke marks aur ghalti note karein.</p>
        </div>
        <div id="markLiveSummary" class="flex items-center gap-2 text-xs font-bold">
          <span id="markTotalBadge" class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">Total: 0 / 100</span>
          <span id="markObtainedBadge" class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">Obtained: 0 / 100</span>
        </div>
      </div>

      <!-- Student & Test Info -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label for="markStudentSelect" class="block text-xs font-medium text-slate-600">Select Student</label>
          <select id="markStudentSelect" class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"></select>
        </div>
        <div>
          <label for="markTestTitle" class="block text-xs font-medium text-slate-600">Test Title</label>
          <input id="markTestTitle" type="text" placeholder="Madani Qaida Test (Sabaq 1-9)" class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        </div>
        <div>
          <label for="markTestDate" class="block text-xs font-medium text-slate-600">Test Date</label>
          <input id="markTestDate" type="date" class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        </div>
        <div>
          <label for="markOverallNote" class="block text-xs font-medium text-slate-600">Overall Teacher Note (Result Card)</label>
          <input id="markOverallNote" type="text" placeholder="Makharij aur hije par mazeed mehnat karein" class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        </div>
      </div>

      <!-- Quick Syllabus Picker -->
      <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-700 uppercase">1. Syllabus Select Karein (Click to Add/Remove)</span>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-preset="s1_9_kalma" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700">Sabaq 1-9 + Kalmas</button>
            <button type="button" data-preset="s1_5" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">Sabaq 1-5</button>
            <button type="button" data-preset="s10_15" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">Sabaq 10-15</button>
            <button type="button" data-preset="s16_22" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">Sabaq 16-22</button>
            <button type="button" id="btnAddCustomTopic" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100">+ Custom Topic</button>
            <button type="button" id="btnClearTopics" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100">Clear</button>
          </div>
        </div>
        <div id="qaidaTopicPills" class="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pt-1"></div>
      </div>

      <!-- Active Test Rows -->
      <div class="space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-700 uppercase">2. Marks &amp; Mistakes Entry</span>
          <div class="flex items-center gap-2">
            <button type="button" id="btnAutoSplit100" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition">
              Auto-Split 100 Marks
            </button>
            <button type="button" id="btnToggleGuides" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition">
              Show/Hide Sawal Guide
            </button>
          </div>
        </div>

        <div id="markRowsContainer" class="space-y-2.5"></div>
        <div id="markRowsEmpty" class="py-6 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">
          Upar se asbaq select karein ya <strong>"Sabaq 1-9 + Kalmas"</strong> dabakar test shuru karein.
        </div>
      </div>

      <!-- Save Bar -->
      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <p id="markValidationHint" class="text-xs font-medium text-slate-500">Grand Total exact 100 hona zaroori hai.</p>
        <button id="btnAddMarkRecord" type="button" class="px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition">
          + Save 100-Marks Test &amp; Generate Result Card
        </button>
      </div>
    </div>

    <!-- Saved Evaluations Table -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <th class="py-3 px-4">Student</th>
              <th class="py-3 px-4">Date</th>
              <th class="py-3 px-4">Test Title</th>
              <th class="py-3 px-4 text-right">Marks</th>
              <th class="py-3 px-4 text-center">Grade</th>
              <th class="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody id="marksTableBody" class="divide-y divide-slate-200 text-sm"></tbody>
        </table>
      </div>
      <div id="marksEmptyState" class="hidden py-10 text-center text-slate-500 text-sm">No test results added yet.</div>
    </div>

    <!-- Result Card Preview Modal -->
    <div id="resultCardModal" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 my-auto">
        <div class="flex items-center justify-between px-5 py-3 bg-slate-50 border-b border-slate-200">
          <h3 class="text-sm font-bold text-slate-800">Official Test Result Card</h3>
          <div class="flex items-center gap-2">
            <button type="button" id="btnPrintResultCard" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800">Print / Save PDF</button>
            <button type="button" id="btnWhatsappResultCard" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-green-600 text-white hover:bg-green-700">Send WhatsApp</button>
            <button type="button" id="btnCloseResultCard" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-200 text-slate-700 hover:bg-slate-300">Close</button>
          </div>
        </div>
        <div id="resultCardBody" class="p-5 max-h-[78vh] overflow-y-auto bg-slate-100"></div>
      </div>
    </div>
  </section>
`);
