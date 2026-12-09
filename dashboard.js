(function () {
  const list = Store.all(), now = monthOf(today());
  const top = list.reduce((m, e) => !m || e.amount > m.amount ? e : m, null);
  $('#total').textContent = inr(sum(list));
  $('#month').textContent = inr(sum(list.filter(e => monthOf(e.date) === now)));
  $('#count').textContent = list.length;
  $('#max').textContent = inr(top ? top.amount : 0);
  $('#maxsub').textContent = top ? top.title : 'No expenses yet';
  if (list.some(e => e.demo)) { $('#demo').hidden = false; $('#clearDemo').onclick = () => { Store.clearDemo(); location.reload(); }; }
  const recent = [...list].sort(newestFirst).slice(0, 5);
  $('#recent').innerHTML = recent.length ? recent.map(e => `<div class="item"><div><b>${esc(e.title)}</b>${e.demo ? ' <span class="tag">Demo</span>' : ''}<br><small>${dateLabel(e.date)} · ${esc(e.category)}</small></div><b>${inr(e.amount)}</b></div>`).join('') : emptyHtml('No transactions yet.', 'add-expense.html', 'Add your first expense');
  const cats = byCategory(list), total = sum(list);
  $('#cats').innerHTML = cats.length ? barList(cats.map(c => ({ label: c.name, value: c.total })), total) : emptyHtml('Category totals appear once you add expenses.');
  const months = monthsBack(now, 6).map(m => ({ label: monthLabel(m), value: sum(list.filter(e => monthOf(e.date) === m)) }));
  const max = Math.max(...months.map(m => m.value));
  $('#months').innerHTML = max > 0 ? barList(months, max) : emptyHtml('Monthly totals appear once you add expenses.');
})();
