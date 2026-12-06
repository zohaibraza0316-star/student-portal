mountView(`
  <!-- TAB 6: DAILY ATTENDANCE (ALWAYS LIVE TODAY'S DATE) -->
  <section id="viewAttendance" class="hidden space-y-4">
    <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-3">
        <div>
          <label for="attendanceDateInput" class="block text-xs font-semibold text-slate-500 uppercase">Attendance Date (Auto Today)</label>
          <div class="flex items-center gap-1.5 mt-1">
            <input id="attendanceDateInput" type="date" class="px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold" />
            <button id="btnAttJumpToday" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition" title="Jump to Today's Date">
              📅 Today
            </button>
          </div>
        </div>
        <div>
          <label for="attBatchFilter" class="block text-xs font-semibold text-slate-500 uppercase">Filter Batch</label>
          <select id="attBatchFilter" class="mt-1 px-3 py-1.5 rounded-lg border border-slate-300 text-sm bg-white">
            <option value="ALL">All Batches</option>
          </select>
        </div>
        <div>
          <label for="attSearchInput" class="block text-xs font-semibold text-slate-500 uppercase">Search Student</label>
          <input id="attSearchInput" type="text" placeholder="Name or Roll..." class="mt-1 px-3 py-1.5 rounded-lg border border-slate-300 text-sm" />
        </div>
        <div class="pt-1 sm:pt-4">
          <div id="attendanceDailySummary" class="text-xs sm:text-sm text-slate-700 font-bold">Present: 0 | Absent: 0 | Leave: 0</div>
          <div id="attendanceTodayLabel" class="text-[11px] text-indigo-600 font-semibold"></div>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button id="btnOpenMonthlyAttReport" type="button" class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition">
          📅 View Monthly Day-by-Day Report
        </button>
        <button id="btnMarkAllPresent" type="button" class="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition">
          Mark All Present
        </button>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <th class="py-3 px-4">Roll No</th>
              <th class="py-3 px-4">Student Name</th>
              <th class="py-3 px-4">Batch</th>
              <th class="py-3 px-4 text-center">Overall Attendance</th>
              <th class="py-3 px-4 text-right">Mark Status &amp; WA Alert</th>
            </tr>
          </thead>
          <tbody id="attendanceTableBody" class="divide-y divide-slate-200 text-sm"></tbody>
        </table>
      </div>
    </div>
  </section>
`);
