// Handles two pages: add-expense.html (add/edit form) and transactions.html (list, filters, delete)
const options = (arr, first) => (first ? `<option value="">${first}</option>` : '') + arr.map(c => `<option>${c}</option>`).join('');

function validate(d) { // returns {error} or {value}; nothing invalid reaches LocalStorage
  const title = d.title.trim(), amount = Number(d.amount);
  if (!title) return { error: 'Enter a title for the expense.' };
  if (d.amount.trim() === '' || !isFinite(amount)) return { error: 'Enter the amount as a number.' };
  if (amount <= 0) return { error: 'Amount must be greater than 0.' };
  if (amount > 10000000) return { error: 'Amount is too large (maximum ₹1,00,00,000).' };
  if (!CATS.includes(d.category)) return { error: 'Choose a category.' };
  if (!METHODS.includes(d.method)) return { error: 'Choose a payment method.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date) || isNaN(new Date(d.date + 'T00:00'))) return { error: 'Choose a valid date.' };
  return { value: { title, amount: Math.round(amount * 100) / 100, category: d.category, method: d.method, date: d.date, description: d.description.trim() } };
}

function initForm() {
  const id = new URLSearchParams(location.search).get('id'), editing = id ? Store.all().find(e => e.id === id) : null;
  $('#category').innerHTML = options(CATS); $('#method').innerHTML = options(METHODS); $('#date').value = today();
  const showError = m => { $('#err').textContent = m; $('#err').hidden = !m; };
  if (id && !editing) { showError('That expense no longer exists. You can add a new one below.'); }
  if (editing) {
    document.title = 'Edit expense – Pocketbook'; $('h1').textContent = 'Edit expense'; $('#submit').textContent = 'Save changes';
    ['title', 'amount', 'date', 'category', 'method', 'description'].forEach(k => $('#' + k).value = editing[k] ?? '');
  }
  $('#form').onsubmit = e => {
    e.preventDefault();
    const r = validate(Object.fromEntries(['title', 'amount', 'date', 'category', 'method', 'description'].map(k => [k, $('#' + k).value])));
    if (r.error) return showError(r.error);
    const saved = editing ? Store.update(id, r.value) : Store.add(r.value);
    if (!saved) return showError('Could not save. Your browser may be blocking storage.');
    flash(editing ? 'Expense updated.' : 'Expense added.'); location.href = 'transactions.html';
  };
}

function initList() {
  $('#fcat').innerHTML = options(CATS, 'All categories');
  const sorts = { newest: newestFirst, oldest: (a, b) => -newestFirst(a, b), high: (a, b) => b.amount - a.amount, low: (a, b) => a.amount - b.amount };
  const render = () => {
    const all = Store.all(), q = $('#q').value.trim().toLowerCase(), c = $('#fcat').value, d = $('#fdate').value, m = $('#fmonth').value;
    const rows = all.filter(e => (!q || e.title.toLowerCase().includes(q)) && (!c || e.category === c) && (!d || e.date === d) && (!m || monthOf(e.date) === m)).sort(sorts[$('#sort').value]);
    $('#summary').textContent = all.length ? `${rows.length} of ${all.length} expenses · ${inr(sum(rows))}` : '';
    if (!rows.length) { $('#list').innerHTML = all.length ? emptyHtml('No expenses match these filters.') : emptyHtml('You have no expenses yet.', 'add-expense.html', 'Add an expense'); return; }
    $('#list').innerHTML = `<div class="tablewrap"><table><thead><tr><th>Date</th><th>Title</th><th>Category</th><th>Payment</th><th class="num">Amount</th><th>Actions</th></tr></thead><tbody>${rows.map(e => `<tr><td>${dateLabel(e.date)}</td><td>${esc(e.title)}${e.demo ? ' <span class="tag">Demo</span>' : ''}${e.description ? `<br><small>${esc(e.description)}</small>` : ''}</td><td>${esc(e.category)}</td><td>${esc(e.method)}</td><td class="num">${inr(e.amount)}</td><td><a href="add-expense.html?id=${e.id}">Edit</a> <button class="link danger" data-del="${e.id}">Delete</button></td></tr>`).join('')}</tbody></table></div>`;
  };
  ['q', 'fcat', 'fdate', 'fmonth', 'sort'].forEach(i => $('#' + i).addEventListener('input', render));
  $('#reset').onclick = () => { ['q', 'fcat', 'fdate', 'fmonth'].forEach(i => $('#' + i).value = ''); $('#sort').value = 'newest'; render(); };
  $('#list').onclick = e => {
    const id = e.target.dataset.del; if (!id) return;
    const item = Store.all().find(x => x.id === id);
    if (item && confirm(`Delete "${item.title}" (${inr(item.amount)})? This cannot be undone.`)) { Store.remove(id); render(); toast('Expense deleted.'); }
  };
  render();
}
document.body.dataset.page === 'add-expense' ? initForm() : initList();
