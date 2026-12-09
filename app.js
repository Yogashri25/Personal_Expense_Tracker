// Shared helpers and layout used by every page
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = n => '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const today = () => isoDate(new Date());
const monthOf = date => date.slice(0, 7);
const monthLabel = m => new Date(m + '-01T00:00').toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
const dateLabel = d => new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const sum = list => list.reduce((t, e) => t + e.amount, 0);
const byCategory = list => CATS.map(name => ({ name, total: sum(list.filter(e => e.category === name)) })).filter(x => x.total > 0).sort((a, b) => b.total - a.total);
const monthsBack = (end, n) => { const [y, m] = end.split('-').map(Number); return Array.from({ length: n }, (_, i) => { const d = new Date(y, m - 1 - (n - 1 - i), 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; }); };
const newestFirst = (a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt;
const emptyHtml = (msg, href, label) => `<div class="empty"><p>${msg}</p>${href ? `<a class="btn" href="${href}">${label}</a>` : ''}</div>`;
// Horizontal bar list; items = [{label, value}], width is relative to max (or total when given)
const barList = (items, base) => items.map(i => `<div class="bar"><span>${esc(i.label)}</span><div class="track"><i style="width:${base ? Math.max(2, i.value / base * 100) : 0}%"></i></div><b>${inr(i.value)}</b></div>`).join('');
function toast(msg, bad) { const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = msg; $('#toasts').append(t); setTimeout(() => t.remove(), 3000); }
const flash = msg => sessionStorage.setItem('pocketbook.flash', msg); // message to show after a redirect
(function layout() {
  const page = location.pathname.split('/').pop() || 'index.html';
  const links = [['dashboard.html', 'Dashboard', '▦'], ['add-expense.html', 'Add expense', '＋'], ['transactions.html', 'Transactions', '☰'], ['reports.html', 'Reports', '◔']];
  $('#nav').innerHTML = '<a class="brand" href="index.html">Pocket<b>book</b></a>' + links.map(([h, t, i]) => `<a href="${h}"${h === page ? ' aria-current="page"' : ''}><span aria-hidden="true">${i}</span>${t}</a>`).join('');
  const f = sessionStorage.getItem('pocketbook.flash'); if (f) { sessionStorage.removeItem('pocketbook.flash'); toast(f); }
})();
