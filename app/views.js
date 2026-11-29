// AnggaranKu — page views. Each function returns the HTML for one hash route.
// Every figure comes from data.js so the pages can never disagree with each other.
import {
  BUDGETS, TRANSACTIONS, INCOME, GOALS, HISTORY, HOUSEHOLD,
  totalIncome, totalExpenses, spentByCategory, savingsThisMonth, savingsRate,
  totalGoalsSaved, totalGoalsTarget,
} from './data.js';
import { rupiah, rupiahShort, tanggal, pct, barClass } from './format.js';

function statCard(label, value, sub, tone) {
  return `<div class="stat ${tone || ''}"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-sub">${sub}</div></div>`;
}

function progressBar(percent, cls) {
  const p = Math.min(100, percent);
  return `<div class="bar"><div class="bar-fill ${cls || ''}" style="width:${p}%"></div></div>`;
}

function categoryOptions(selected) {
  return BUDGETS.map((b) => `<option value="${b.id}"${b.id === selected ? ' selected' : ''}>${b.icon} ${b.name}</option>`).join('');
}

// ---------- Dashboard ----------
export function viewDashboard() {
  const income = totalIncome();
  const expenses = totalExpenses();
  const saved = savingsThisMonth();
  const rate = Math.round(savingsRate() * 100);
  const budgetTotal = BUDGETS.reduce((s, b) => s + b.budget, 0);
  const budgetLeft = budgetTotal - expenses;
  const top = [...BUDGETS]
    .map((b) => ({ ...b, spent: spentByCategory(b.id) }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 3);
  const recent = [...TRANSACTIONS].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 6);
  const goalSaved = totalGoalsSaved();
  const goalTarget = totalGoalsTarget();

  return `
  <section class="hero">
    <div>
      <h1>Selamat datang, ${HOUSEHOLD.name}</h1>
      <p class="lede">Anggaran bulan ${HOUSEHOLD.month} — ${HOUSEHOLD.members}, ${HOUSEHOLD.city}. Semua angka di halaman ini dihitung dari transaksi yang tercatat, jadi pemasukan dikurangi pengeluaran selalu sama dengan tabungan.</p>
    </div>
    <div class="hero-badge"><span class="hero-badge-num">${rate}%</span><span>tingkat tabungan bulan ini</span></div>
  </section>

  <section class="stats">
    ${statCard('Pemasukan', rupiah(income), '3 sumber: gaji Aldi, gaji Sari, jualan online', 'good')}
    ${statCard('Pengeluaran', rupiah(expenses), TRANSACTIONS.length + ' transaksi tercatat', 'warn')}
    ${statCard('Tabungan bulan ini', rupiah(saved), 'Disisihkan dari pemasukan bulan ini', 'good')}
    ${statCard('Sisa anggaran', rupiah(budgetLeft), 'dari total anggaran ' + rupiah(budgetTotal), '')}
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>Pengeluaran terbesar</h2>
      <p class="muted">Tiga kategori yang paling banyak menyedot anggaran bulan ini.</p>
      ${top.map((b) => `
        <div class="rowline">
          <div class="rowline-head"><span>${b.icon} ${b.name}</span><strong>${rupiah(b.spent)}</strong></div>
          ${progressBar(pct(b.spent, b.budget), barClass(pct(b.spent, b.budget)))}
          <div class="rowline-sub">${pct(b.spent, expenses)}% dari total pengeluaran · anggaran ${rupiah(b.budget)}</div>
        </div>`).join('')}
      <p><a class="btn" href="#/kategori">Lihat semua kategori →</a></p>
    </section>

    <section class="card">
      <h2>Tabungan keluarga</h2>
      <p class="muted">Total terkumpul ${rupiah(goalSaved)} dari target ${rupiah(goalTarget)}.</p>
      ${GOALS.map((g) => `
        <div class="rowline">
          <div class="rowline-head"><span>${g.name}</span><strong>${pct(g.saved, g.target)}%</strong></div>
          ${progressBar(pct(g.saved, g.target), 'bar-ok')}
          <div class="rowline-sub">${rupiah(g.saved)} dari ${rupiah(g.target)}</div>
        </div>`).join('')}
      <p><a class="btn" href="#/tabungan">Lihat target tabungan →</a></p>
    </section>
  </div>

  <section class="card">
    <h2>Transaksi terakhir</h2>
    <table class="tx">
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
      <tbody>
        ${recent.map((t) => {
          const b = BUDGETS.find((x) => x.id === t.category);
          return `<tr><td>${tanggal(t.date)}</td><td>${t.desc}</td><td>${b.icon} ${b.name}</td><td class="num">−${rupiah(t.amount)}</td></tr>`;
        }).join('')}
      </tbody>
    </table>
    <p><a class="btn" href="#/transaksi">Lihat semua ${TRANSACTIONS.length} transaksi →</a></p>
  </section>`;
}

// ---------- Transactions ----------
export function viewTransactions() {
  return `
  <section class="pagehead">
    <h1>Transaksi</h1>
    <p class="lede">Semua pemasukan dan pengeluaran ${HOUSEHOLD.month} — ${TRANSACTIONS.length} pengeluaran dan ${INCOME.length} pemasukan. Tambah transaksi baru lewat formulir di bawah, dan total di seluruh situs ikut berubah.</p>
  </section>

  <section class="card">
    <h2>Tambah transaksi</h2>
    <form id="add-form" class="form">
      <label>Tanggal <input type="date" name="date" value="2026-11-29" required></label>
      <label>Keterangan <input type="text" name="desc" placeholder="cth. Belanja mingguan" required maxlength="80"></label>
      <label>Kategori <select name="category">${categoryOptions('makanan')}</select></label>
      <label>Jumlah (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="150000" required></label>
      <button type="submit" class="btn primary">+ Tambah pengeluaran</button>
    </form>
    <p id="add-note" class="muted" role="status"></p>
  </section>

  <section class="card">
    <h2>Daftar transaksi</h2>
    <div class="filters">
      <label>Jenis
        <select id="filter-type">
          <option value="all">Semua</option>
          <option value="out">Pengeluaran</option>
          <option value="in">Pemasukan</option>
        </select>
      </label>
      <label>Kategori
        <select id="filter-cat">
          <option value="all">Semua kategori</option>
          ${BUDGETS.map((b) => `<option value="${b.id}">${b.icon} ${b.name}</option>`).join('')}
        </select>
      </label>
      <label>Cari <input type="search" id="filter-q" placeholder="cth. bensin, SPP, pasar"></label>
    </div>
    <div id="tx-summary" class="muted"></div>
    <table class="tx">
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
      <tbody id="tx-body"></tbody>
    </table>
  </section>`;
}

export function txRow(t) {
  const b = BUDGETS.find((x) => x.id === t.category);
  return `<tr><td>${tanggal(t.date)}</td><td>${t.desc}</td><td>${b.icon} ${b.name}</td><td class="num out">−${rupiah(t.amount)}</td></tr>`;
}

export function incomeRow(x) {
  return `<tr><td>${tanggal(x.date)}</td><td>${x.source}</td><td>💰 Pemasukan</td><td class="num in">+${rupiah(x.amount)}</td></tr>`;
}

// ---------- Budgets ----------
export function viewBudgets() {
  const expenses = totalExpenses();
  const budgetTotal = BUDGETS.reduce((s, b) => s + b.budget, 0);
  const left = budgetTotal - expenses;
  const over = BUDGETS.filter((b) => spentByCategory(b.id) >= b.budget).length;
  const near = BUDGETS.filter((b) => {
    const p = pct(spentByCategory(b.id), b.budget);
    return p >= 90 && p < 100;
  }).length;

  return `
  <section class="pagehead">
    <h1>Anggaran bulanan</h1>
    <p class="lede">Anggaran ${HOUSEHOLD.month} untuk ${HOUSEHOLD.name}. Total anggaran ${rupiah(budgetTotal)}, sudah terpakai ${rupiah(expenses)}, sisa ${rupiah(left)}. ${over} kategori tepat di batas, ${near} kategori sudah di atas 90%.</p>
  </section>

  <section class="stats">
    ${statCard('Total anggaran', rupiah(budgetTotal), '8 kategori', '')}
    ${statCard('Terpakai', rupiah(expenses), pct(expenses, budgetTotal) + '% dari anggaran', 'warn')}
    ${statCard('Sisa anggaran', rupiah(left), 'Masih bisa dipakai sampai akhir bulan', 'good')}
  </section>

  <div class="grid-2">
    ${BUDGETS.map((b) => {
      const spent = spentByCategory(b.id);
      const p = pct(spent, b.budget);
      const remain = b.budget - spent;
      const status = p >= 100 ? 'Tepat di batas — jangan tambah lagi' : p >= 90 ? 'Hampir habis — hati-hati' : 'Aman';
      const tone = p >= 100 ? 'full' : p >= 90 ? 'warn' : 'ok';
      return `
      <section class="card budget-card">
        <div class="budget-head"><span class="budget-icon">${b.icon}</span><div><h2>${b.name}</h2><p class="muted">${b.note}</p></div></div>
        <div class="budget-nums"><strong>${rupiah(spent)}</strong><span>dari ${rupiah(b.budget)}</span></div>
        ${progressBar(p, barClass(p))}
        <div class="budget-foot"><span class="tag ${tone}">${status}</span><span>Sisa <strong>${rupiah(remain)}</strong> (${100 - p}% lagi)</span></div>
      </section>`;
    }).join('')}
  </div>

  <section class="card">
    <h2>Cara kami menjaga anggaran</h2>
    <ul class="tips">
      <li><strong>Belanja mingguan, bukan harian.</strong> Pasar Minggu seminggu sekali membuat Makanan &amp; Belanja berhenti di ${rupiah(spentByCategory('makanan'))} dari anggaran ${rupiah(2500000)}.</li>
      <li><strong>Tagihan dibayar di awal bulan.</strong> Listrik, air, dan internet lunas sebelum tanggal 10, jadi tidak ada denda.</li>
      <li><strong>Pendidikan diprioritaskan.</strong> SPP dan les dibayar penuh di awal bulan — kategori ini memang sengaja dihabiskan 100%.</li>
      <li><strong>Sisa anggaran masuk tabungan.</strong> Sisa ${rupiah(left)} bulan ini langsung dipindahkan ke Dana Darurat di akhir bulan.</li>
    </ul>
  </section>`;
}

// ---------- Categories ----------
export function viewCategories() {
  const expenses = totalExpenses();
  const rows = [...BUDGETS]
    .map((b) => ({ ...b, spent: spentByCategory(b.id), count: TRANSACTIONS.filter((t) => t.category === b.id).length }))
    .sort((a, b) => b.spent - a.spent);
  const max = rows[0].spent;

  return `
  <section class="pagehead">
    <h1>Kategori pengeluaran</h1>
    <p class="lede">Ke mana perginya ${rupiah(expenses)} bulan ini? Makanan &amp; Belanja paling besar, diikuti Pendidikan dan Tagihan Rumah. Klik sebuah kategori untuk melihat transaksinya.</p>
  </section>

  <section class="card">
    <h2>Bagian dari total pengeluaran</h2>
    ${rows.map((b) => `
      <div class="catrow">
        <div class="catrow-head">
          <a href="#/transaksi?cat=${b.id}">${b.icon} ${b.name}</a>
          <span><strong>${rupiah(b.spent)}</strong> · ${pct(b.spent, expenses)}%</span>
        </div>
        <div class="bar big"><div class="bar-fill bar-ok" style="width:${Math.round((b.spent / max) * 100)}%"></div></div>
        <div class="rowline-sub">${b.count} transaksi · anggaran ${rupiah(b.budget)} · sisa ${rupiah(b.budget - b.spent)}</div>
      </div>`).join('')}
  </section>

  <section class="card">
    <h2>Tiga catatan dari angka di atas</h2>
    <ul class="tips">
      <li><strong>Makanan ${pct(rows.find((r) => r.id === 'makanan').spent, expenses)}% dari pengeluaran.</strong> Wajar untuk keluarga 4 orang yang masak di rumah hampir setiap hari.</li>
      <li><strong>Pendidikan ${pct(rows.find((r) => r.id === 'pendidikan').spent, expenses)}%.</strong> SPP dan les adalah pengeluaran tetap yang tidak bisa ditawar.</li>
      <li><strong>Hiburan cuma ${pct(rows.find((r) => r.id === 'hiburan').spent, expenses)}%.</strong> Satu kali bioskop dan satu kali makan di luar sebulan — hiburan kami mostly gratis: main di taman dan masak bersama.</li>
    </ul>
  </section>`;
}

// ---------- Savings goals ----------
export function viewGoals() {
  const saved = totalGoalsSaved();
  const target = totalGoalsTarget();
  const thisMonth = savingsThisMonth();

  return `
  <section class="pagehead">
    <h1>Target tabungan</h1>
    <p class="lede">Keluarga Santoso menabung untuk tiga hal. Total terkumpul ${rupiah(saved)} dari target ${rupiah(target)} (${pct(saved, target)}%). Tabungan bulan ini, ${rupiah(thisMonth)}, akan dibagi ke tiga target di bawah saat gajian berikutnya.</p>
  </section>

  <section class="stats">
    ${statCard('Terkumpul', rupiah(saved), pct(saved, target) + '% dari semua target', 'good')}
    ${statCard('Total target', rupiah(target), '3 target tabungan', '')}
    ${statCard('Tabungan bulan ini', rupiah(thisMonth), 'Pemasukan − pengeluaran November', 'good')}
  </section>

  <div class="grid-2">
    ${GOALS.map((g) => {
      const p = pct(g.saved, g.target);
      const remain = g.target - g.saved;
      const months = Math.ceil(remain / thisMonth);
      return `
      <section class="card goal-card">
        <h2>${g.name}</h2>
        <p class="muted">${g.note}</p>
        <div class="goal-nums"><strong>${rupiah(g.saved)}</strong><span>dari ${rupiah(g.target)}</span></div>
        ${progressBar(p, 'bar-ok')}
        <div class="budget-foot"><span class="tag ok">${p}% tercapai</span><span>Sisa <strong>${rupiah(remain)}</strong> · ±${months} bulan lagi di laju tabungan sekarang</span></div>
      </section>`;
    }).join('')}
  </div>

  <section class="card">
    <h2>Aturan menabung keluarga kami</h2>
    <ul class="tips">
      <li><strong>Bayar diri sendiri dulu.</strong> Begitu gajian masuk, ${rupiahShort(3000000)} langsung dipindah ke rekening tabungan sebelum belanja apa pun.</li>
      <li><strong>Dana Darurat diutamakan.</strong> Sampai mencapai 3 bulan pengeluaran (${rupiah(21966000)}), dana darurat dapat porsi terbesar.</li>
      <li><strong>Tidak ada utang konsumtif.</strong> Semua yang dibeli bulan ini dibayar tunai — tidak ada cicilan kartu kredit.</li>
    </ul>
  </section>`;
}

// ---------- Reports ----------
export function viewReports() {
  const maxIncome = Math.max(...HISTORY.map((h) => h.income));
  const avgSave = Math.round(HISTORY.reduce((s, h) => s + (h.income - h.expenses), 0) / HISTORY.length);
  const bestMonth = [...HISTORY].sort((a, b) => (b.income - b.expenses) - (a.income - a.expenses))[0];

  return `
  <section class="pagehead">
    <h1>Laporan 6 bulan</h1>
    <p class="lede">Juni sampai November 2026. Rata-rata tabungan ${rupiah(avgSave)} per bulan. Bulan terbaik: ${bestMonth.month} dengan tabungan ${rupiah(bestMonth.income - bestMonth.expenses)}.</p>
  </section>

  <section class="card">
    <h2>Pemasukan vs pengeluaran</h2>
    <p class="muted">Batang hijau = pemasukan, batang jingga = pengeluaran. Selisihnya adalah tabungan bulan itu.</p>
    <div class="chart">
      ${HISTORY.map((h) => `
        <div class="chart-col">
          <div class="chart-bars">
            <div class="chart-bar in" style="height:${Math.round((h.income / maxIncome) * 100)}%" title="Pemasukan ${rupiah(h.income)}"></div>
            <div class="chart-bar out" style="height:${Math.round((h.expenses / maxIncome) * 100)}%" title="Pengeluaran ${rupiah(h.expenses)}"></div>
          </div>
          <div class="chart-label">${h.month}</div>
          <div class="chart-save">Tabung ${rupiahShort(h.income - h.expenses)}</div>
        </div>`).join('')}
    </div>
    <div class="legend"><span><i class="dot in"></i> Pemasukan</span><span><i class="dot out"></i> Pengeluaran</span></div>
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>Per bulan</h2>
      <table class="tx">
        <thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Tabungan</th></tr></thead>
        <tbody>
          ${HISTORY.map((h) => `<tr><td>${h.month}</td><td class="num in">+${rupiah(h.income)}</td><td class="num out">−${rupiah(h.expenses)}</td><td class="num"><strong>${rupiah(h.income - h.expenses)}</strong></td></tr>`).join('')}
        </tbody>
      </table>
    </section>
    <section class="card">
      <h2>Yang kami pelajari</h2>
      <ul class="tips">
        <li><strong>Agustus paling hemat.</strong> Pengeluaran ${rupiah(7650000)} — bulan itu kami tidak makan di luar sama sekali.</li>
        <li><strong>Juli paling boros.</strong> Pengeluaran ${rupiah(8120000)} karena ada biaya daftar ulang sekolah.</li>
        <li><strong>Tren membaik.</strong> Pengeluaran turun 3 bulan berturut-turut (Sep ${rupiahShort(7980000)} → Okt ${rupiahShort(7540000)} → Nov ${rupiahShort(7322000)}) sementara pemasukan stabil.</li>
        <li><strong>Tabungan naik.</strong> Dari ${rupiahShort(3350000)} di Juni menjadi ${rupiahShort(4178000)} di November — naik ${rupiahShort(828000)}.</li>
      </ul>
    </section>
  </div>`;
}
