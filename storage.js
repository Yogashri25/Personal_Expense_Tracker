// Storage layer: the only file that touches LocalStorage
const STORAGE_KEY = 'pocketbook.expenses.v1';
const CATS = ['Food', 'Transportation', 'Shopping', 'Education', 'Entertainment', 'Healthcare', 'Bills', 'Others'];
const METHODS = ['Cash', 'UPI', 'Card'];
const pad = n => String(n).padStart(2, '0');
const isoDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function sampleData() { // realistic demo records dated relative to today; flagged demo:true
  const now = new Date(), rows = [
    [0, 3, 'Groceries', 1450, 'Food', 'UPI'], [0, 2, 'Auto fare', 180, 'Transportation', 'Cash'],
    [0, 1, 'Movie tickets', 600, 'Entertainment', 'Card'], [1, 20, 'Electricity bill', 1850, 'Bills', 'UPI'],
    [1, 12, 'Online course', 2499, 'Education', 'Card'], [1, 8, 'Pharmacy', 420, 'Healthcare', 'Cash'],
    [1, 4, 'Sneakers', 3200, 'Shopping', 'Card'], [2, 18, 'Restaurant dinner', 950, 'Food', 'UPI'],
    [2, 10, 'Bus pass', 700, 'Transportation', 'Cash'], [2, 5, 'Mobile recharge', 399, 'Bills', 'UPI']];
  return rows.map(([m, day, title, amount, category, method], i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - m, 1);
    d.setDate(Math.min(day, m === 0 ? Math.max(1, now.getDate()) : 28)); // keep current-month samples from being in the future
    return { id: 'demo' + i, title, amount, category, method, date: isoDate(d), description: 'Sample record', demo: true, createdAt: Date.now() + i };
  });
}
const Store = {
  all() { // first visit (no key yet) seeds demo data; an empty saved list stays empty
    try { const d = JSON.parse(localStorage.getItem(STORAGE_KEY)); if (Array.isArray(d)) return d; } catch (e) { /* corrupt or blocked: fall through */ }
    const seed = sampleData(); this.save(seed); return seed;
  },
  save(list) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); return true; } catch (e) { return false; } },
  add(e) { const l = this.all(); l.push({ ...e, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), demo: false, createdAt: Date.now() }); return this.save(l); },
  update(id, patch) { return this.save(this.all().map(e => e.id === id ? { ...e, ...patch, demo: false } : e)); }, // an edited demo record becomes yours
  remove(id) { return this.save(this.all().filter(e => e.id !== id)); },
  clearDemo() { return this.save(this.all().filter(e => !e.demo)); }
};
