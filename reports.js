(function () {
  const list = Store.all(), box = $('#report');
  if (!list.length) { box.innerHTML = emptyHtml('No data to report yet. Add an expense to see monthly totals, category breakdowns and comparisons.', 'add-expense.html', 'Add an expense'); return; }
  const now = monthOf(today()), months = [...new Set([now, ...list.map(e => monthOf(e.date))])].sort().reverse();
  box.innerHTML = `<label class="inline">Month <select id="m">${months.map(m => `<option value="${m}">${monthLabel(m)}</option>`).join('')}</select></label><div id="out"></div>`;
  const draw = () => {
    const m = $('#m').value, cur = list.filter(e => monthOf(e.date) === m), total = sum(cur), cats = byCategory(cur);
    const trend = monthsBack(m, 6).map(k => ({ key: k, total: sum(list.filter(e => monthOf(e.date) === k)) }));
    const prev = trend[4].total, change = prev > 0 ? (total - prev) / prev * 100 : null;
    const trendText = change === null ? 'No spending in the previous month to compare with.' : `${Math.abs(change).toFixed(1)}% ${change >= 0 ? 'higher' : 'lower'} than ${monthLabel(trend[4].key)}.`;
    $('#out').innerHTML = `<section class="cards"><div class="card"><small>Spent in ${monthLabel(m)}</small><strong>${inr(total)}</strong></div><div class="card"><small>Transactions</small><strong>${cur.length}</strong></div><div class="card"><small>Top category</small><strong>${cats[0] ? esc(cats[0].name) : '–'}</strong></div></section>
    <section class="panel"><h2>Category breakdown</h2>${cats.length ? barList(cats.map(c => ({ label: `${c.name} (${(c.total / total * 100).toFixed(0)}%)`, value: c.total })), total) : emptyHtml('No expenses in this month.')}</section>
    <section class="panel"><h2>Month comparison</h2><p class="muted">${trendText}</p>${barList(trend.map(t => ({ label: monthLabel(t.key), value: t.total })), Math.max(...trend.map(t => t.total)))}</section>`;
  };
  $('#m').onchange = draw; draw();
})();
