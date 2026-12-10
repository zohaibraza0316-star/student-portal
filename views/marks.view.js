mountView(`
  <!-- TAB 9: EVALUATIONS & 100-MARKS RESULT CARD SYSTEM -->
  <section id="viewMarks" class="hidden space-y-4">
    <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h2 class="text-sm font-bold text-slate-800 uppercase">Madani Qaida &amp; Quran Test Builder (100 Marks)</h2>
          <p class="text-xs text-slate-500">Chapter select karein, har chapter mein "+Q" se jitne chahein sawal add karein, aur Auto-Split 100 dabayein.</p>
        </div>
        <div id="markLiveSummary" class="flex items-center gap-2 text-xs font-bold">
          <span id="markTotalBadge" class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">Total: 0 / 100</span>
          <span id="markObtainedBadge" class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">Obtained: 0 / 100</span>
        </div>
      </div>

      <!-- Student & Test Info -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div>
          <label for="markStudentSelect" class="block text-xs font-medium text-slate-600">Select Student</label>
          <select id="markStudentSelect" class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"></select>
        </div>
        <div>
          <label for="markTestType" class="block text-xs font-medium text-slate-600">Test Type</label>
          <select id="markTestType" class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-semibold text-slate-800">
            <option value="Weekly Test">Weekly Test</option>
            <option value="Monthly Test">Monthly Test</option>
            <option value="Revision Test">Revision Test</option>
            <option value="Final Test">Final Test</option>
          </select>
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
          <label for="markOverallNote" class="block text-xs font-medium text-slate-600">Overall Teacher Note</label>
          <input id="markOverallNote" type="text" placeholder="Makharij aur hije par mazeed mehnat karein" class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        </div>
      </div>

      <!-- Quick Syllabus Picker -->
      <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-700 uppercase">1. Chapter / Kalma Add Karein (Click to Add)</span>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-preset="s1_9_kalma" style="background:#059669;color:#ffffff;" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer">Sabaq 1-9 + Kalmas</button>
            <button type="button" data-preset="s1_5" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">Sabaq 1-5</button>
            <button type="button" data-preset="s10_15" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">Sabaq 10-15</button>
            <button type="button" data-preset="s16_22" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">Sabaq 16-22</button>
            <button type="button" id="btnAddCustomTopic" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100">+ Custom Sawal</button>
            <button type="button" id="btnClearTopics" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100">Clear</button>
          </div>
        </div>
        <div id="qaidaTopicPills" class="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pt-1"></div>
      </div>

      <!-- Active Test Rows -->
      <div class="space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-700 uppercase">2. Sawal, Marks &amp; Ghalti Entry</span>
          <button type="button" id="btnAutoSplit100" style="background:#f59e0b;color:#0f172a;" class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
            Auto-Split 100 Marks
          </button>
        </div>

        <div id="markRowsContainer" class="space-y-2.5"></div>
        <div id="markRowsEmpty" class="py-6 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">
          Upar se koi bhi chapter/kalma select karein — ek hi chapter se 2-3 sawal poochne ke liye row par <strong>"+Q"</strong> dabayein.
        </div>
      </div>

      <!-- Save Bar -->
      <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <p id="markValidationHint" class="text-xs font-medium text-slate-500">Grand Total exact 100 hona zaroori hai.</p>
        <div class="flex flex-wrap items-center gap-2">
          <button id="btnSaveFullRecord" type="button" style="background:#1e293b;color:#ffffff;" class="px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer shadow-xs">
            Save &amp; Full Record (Invoice)
          </button>
          <button id="btnAddMarkRecord" type="button" style="background:#047857;color:#ffffff;" class="px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer shadow-xs">
            Save &amp; Generate Result Card
          </button>
        </div>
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

    <!-- Result Card / Full Record Modal (100% Inline Layout — Always Fits Screen) -->
    <div id="resultCardModal" style="display:none; position:fixed; inset:0; z-index:9999; background:rgba(15,23,42,0.72); align-items:center; justify-content:center; padding:12px; box-sizing:border-box;">
      <div style="background:#ffffff; border-radius:16px; width:100%; max-width:740px; max-height:92vh; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 24px 50px rgba(0,0,0,0.35); border:1px solid #cbd5e1;">
        <!-- Sticky Top Action Bar -->
        <div style="flex-shrink:0; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:10px 14px; background:#f8fafc; border-bottom:1px solid #e2e8f0;">
          <h3 style="margin:0; font-size:13.5px; font-weight:800; color:#0f172a;">Test Result Card</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
            <button type="button" id="btnDownloadResultPng" style="background:#C59638; color:#063322; border:none; padding:6px 10px; border-radius:8px; font-size:11.5px; font-weight:800; cursor:pointer;">Download HD PNG</button>
            <button type="button" id="btnCopyResultText" style="background:#4f46e5; color:#ffffff; border:none; padding:6px 10px; border-radius:8px; font-size:11.5px; font-weight:700; cursor:pointer;">Copy Text</button>
            <button type="button" id="btnWhatsappResultCard" style="background:#16a34a; color:#ffffff; border:none; padding:6px 10px; border-radius:8px; font-size:11.5px; font-weight:700; cursor:pointer;">WhatsApp</button>
            <button type="button" id="btnPrintResultCard" style="background:#047857; color:#ffffff; border:none; padding:6px 10px; border-radius:8px; font-size:11.5px; font-weight:700; cursor:pointer;">Print / PDF</button>
            <button type="button" id="btnCloseResultCard" style="background:#e2e8f0; color:#1e293b; border:none; padding:6px 10px; border-radius:8px; font-size:11.5px; font-weight:800; cursor:pointer;">Close ✕</button>
          </div>
        </div>
        <!-- Scrollable Card Stage -->
        <div id="resultCardBody" style="flex:1; min-height:0; overflow-y:auto; overflow-x:auto; padding:14px; background:#e2e8f0;"></div>
      </div>
    </div>
  </section>
`);
