// ==========================================
// TAB 9: TESTS & RECITATION EVALUATIONS
// ==========================================
function renderMarksSection() {
  const select = document.getElementById('markStudentSelect');
  if (select) {
    const prevSel = select.value;
    select.innerHTML = state.students.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.rollNo)} - ${escapeHtml(s.name)}</option>`).join('');
    if (prevSel && state.students.some(s => s.id === prevSel)) select.value = prevSel;
  }
  const tbody = document.getElementById('marksTableBody');
  const empty = document.getElementById('marksEmptyState');
  if (!state.marks || state.marks.length === 0) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  tbody.innerHTML = state.marks.map(m => {
    const stu = state.students.find(s => s.id === m.studentId);
    const pct = m.total > 0 ? Math.round((m.obtained / m.total) * 100) : 0;
    return `
      <tr>
        <td class="py-3 px-4 font-semibold text-slate-900">${escapeHtml(stu ? `${stu.rollNo} - ${stu.name}` : 'Removed')}</td>
        <td class="py-3 px-4 text-slate-700">${escapeHtml(m.testTitle)}</td>
        <td class="py-3 px-4 text-slate-600">${escapeHtml(m.subject)}</td>
        <td class="py-3 px-4 text-right font-semibold text-slate-900">${m.obtained} / ${m.total}</td>
        <td class="py-3 px-4 text-center"><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">${pct}%</span></td>
        <td class="py-3 px-4 text-right"><button type="button" data-action="delete-mark" data-id="${escapeHtml(m.id)}" class="px-2.5 py-1 rounded-md text-xs bg-rose-50 text-rose-700">Delete</button></td>
      </tr>
    `;
  }).join('');
}

document.getElementById('btnAddMarkRecord').addEventListener('click', async () => {
  const studentId = document.getElementById('markStudentSelect').value;
  const testTitle = document.getElementById('markTestTitle').value.trim();
  const subject = document.getElementById('markSubject').value.trim();
  const obtainedRaw = document.getElementById('markObtained').value.trim();
  const totalRaw = document.getElementById('markTotal').value.trim();
  const obtained = Number(obtainedRaw);
  const total = totalRaw === '' ? 50 : Number(totalRaw);

  if (!studentId || !testTitle) {
    return showToast('Student chunein aur Test Title likhein!');
  }
  if (obtainedRaw === '' || !Number.isFinite(obtained) || !Number.isFinite(total) || total <= 0) {
    return showToast('Obtained aur Total Marks sahi numbers mein likhein!');
  }
  if (obtained < 0 || obtained > total) {
    return showToast(`Obtained marks 0 se ${total} ke darmiyan hone chahiye!`);
  }

  state.marks.unshift({ id: 'mk_' + Date.now(), studentId, testTitle, subject, obtained, total });
  document.getElementById('markTestTitle').value = '';
  document.getElementById('markObtained').value = '';
  await saveState();
  renderMarksSection();
  showToast('Evaluation saved!');
});

document.getElementById('marksTableBody').addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action="delete-mark"]');
  if (!btn) return;
  const id = btn.getAttribute('data-id');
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
});
