// AnggaranKu — data keluarga Santoso, November 2026.
// Semua angka konsisten: total tiap kategori = jumlah transaksi kategori itu,
// total pengeluaran = jumlah semua transaksi pengeluaran,
// tabungan bulan ini = pemasukan − pengeluaran.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  members: 'Aldi, Sari, dan 2 anak',
  city: 'Jakarta Selatan',
  month: 'November 2026',
  monthLabel: 'Nov 2026',
};

export const INCOME = [
  { id: 'in-1', date: '2026-11-01', source: 'Gaji Aldi — karyawan swasta', amount: 7500000 },
  { id: 'in-2', date: '2026-11-03', source: 'Gaji Sari — guru & les privat', amount: 3200000 },
  { id: 'in-3', date: '2026-11-15', source: 'Usaha sampingan — jualan online', amount: 800000 },
];

// Anggaran bulanan per kategori (rupiah).
export const BUDGETS = [
  { id: 'makanan', name: 'Makanan & Belanja', budget: 2500000, icon: '🛒', note: 'Belanja pasar, supermarket, dan kebutuhan dapur' },
  { id: 'tagihan', name: 'Tagihan Rumah', budget: 1200000, icon: '🏠', note: 'Listrik, air, internet, dan iuran lingkungan' },
  { id: 'transport', name: 'Transportasi', budget: 900000, icon: '🚗', note: 'Bensin, tol, parkir, ojek, dan angkutan umum' },
  { id: 'pendidikan', name: 'Pendidikan', budget: 1500000, icon: '🎓', note: 'SPP sekolah, les, buku, dan alat tulis' },
  { id: 'kesehatan', name: 'Kesehatan', budget: 600000, icon: '💊', note: 'BPJS, obat, vitamin, dan dokter' },
  { id: 'hiburan', name: 'Hiburan & Rekreasi', budget: 500000, icon: '🎬', note: 'Bioskop, streaming, dan makan di luar' },
  { id: 'pakaian', name: 'Pakaian', budget: 300000, icon: '👕', note: 'Pakaian dan seragam sekolah' },
  { id: 'lainnya', name: 'Lain-lain', budget: 400000, icon: '📦', note: 'Pulsa, hadiah, dan kebutuhan tak terduga' },
];

// Transaksi pengeluaran November 2026. Jumlah per kategori sama persis
// dengan "spent" yang dipakai di halaman Anggaran:
// makanan 2.345.000, tagihan 1.125.000, transport 862.000, pendidikan 1.500.000,
// kesehatan 485.000, hiburan 420.000, pakaian 275.000, lainnya 310.000.
// Total pengeluaran: Rp 7.322.000.
export const TRANSACTIONS = [
  { id: 't-01', date: '2026-11-01', desc: 'Bensin Pertalite', category: 'transport', amount: 150000 },
  { id: 't-02', date: '2026-11-02', desc: 'Belanja mingguan — Pasar Minggu', category: 'makanan', amount: 385000 },
  { id: 't-03', date: '2026-11-03', desc: 'Listrik PLN', category: 'tagihan', amount: 425000 },
  { id: 't-04', date: '2026-11-04', desc: 'Air PDAM', category: 'tagihan', amount: 180000 },
  { id: 't-05', date: '2026-11-05', desc: 'Superindo — belanja bulanan', category: 'makanan', amount: 620000 },
  { id: 't-06', date: '2026-11-05', desc: 'SPP sekolah anak', category: 'pendidikan', amount: 900000 },
  { id: 't-07', date: '2026-11-06', desc: 'Internet IndiHome', category: 'tagihan', amount: 320000 },
  { id: 't-08', date: '2026-11-07', desc: 'Les matematika anak', category: 'pendidikan', amount: 400000 },
  { id: 't-09', date: '2026-11-08', desc: 'Bensin Pertalite', category: 'transport', amount: 150000 },
  { id: 't-10', date: '2026-11-08', desc: 'Nonton bioskop keluarga', category: 'hiburan', amount: 180000 },
  { id: 't-11', date: '2026-11-09', desc: 'Belanja mingguan — Pasar Minggu', category: 'makanan', amount: 410000 },
  { id: 't-12', date: '2026-11-09', desc: 'Pulsa & paket data', category: 'lainnya', amount: 120000 },
  { id: 't-13', date: '2026-11-10', desc: 'Iuran RT & kebersihan', category: 'tagihan', amount: 200000 },
  { id: 't-14', date: '2026-11-11', desc: 'BPJS Kesehatan', category: 'kesehatan', amount: 210000 },
  { id: 't-15', date: '2026-11-12', desc: 'Tol & parkir', category: 'transport', amount: 95000 },
  { id: 't-16', date: '2026-11-13', desc: 'Indomaret — susu, telur, roti', category: 'makanan', amount: 185000 },
  { id: 't-17', date: '2026-11-14', desc: 'Buku & alat tulis', category: 'pendidikan', amount: 200000 },
  { id: 't-18', date: '2026-11-15', desc: 'Bensin Pertalite', category: 'transport', amount: 150000 },
  { id: 't-19', date: '2026-11-15', desc: 'Seragam sekolah', category: 'pakaian', amount: 275000 },
  { id: 't-20', date: '2026-11-16', desc: 'Belanja mingguan — Pasar Minggu', category: 'makanan', amount: 395000 },
  { id: 't-21', date: '2026-11-16', desc: 'Langganan streaming', category: 'hiburan', amount: 99000 },
  { id: 't-22', date: '2026-11-18', desc: 'Ojek online', category: 'transport', amount: 87000 },
  { id: 't-23', date: '2026-11-19', desc: 'Obat & vitamin', category: 'kesehatan', amount: 175000 },
  { id: 't-24', date: '2026-11-21', desc: 'Kado ulang tahun', category: 'lainnya', amount: 190000 },
  { id: 't-25', date: '2026-11-22', desc: 'Bensin Pertalite', category: 'transport', amount: 150000 },
  { id: 't-26', date: '2026-11-22', desc: 'Makan di luar', category: 'hiburan', amount: 141000 },
  { id: 't-27', date: '2026-11-23', desc: 'Superindo — daging & ayam', category: 'makanan', amount: 350000 },
  { id: 't-28', date: '2026-11-25', desc: 'Bus & angkot', category: 'transport', amount: 80000 },
  { id: 't-29', date: '2026-11-26', desc: 'Dokter gigi anak', category: 'kesehatan', amount: 100000 },
];

// Target tabungan keluarga (saldo terkumpul, bukan hanya bulan ini).
export const GOALS = [
  { id: 'g-1', name: 'Dana Darurat', target: 15000000, saved: 9750000, note: 'Cukup untuk 2 bulan pengeluaran — target 3 bulan' },
  { id: 'g-2', name: 'Dana Pendidikan Anak', target: 20000000, saved: 6400000, note: 'Untuk biaya masuk SMP tahun depan' },
  { id: 'g-3', name: 'Liburan Keluarga', target: 5000000, saved: 2100000, note: 'Rencana liburan ke Yogyakarta, Juni 2027' },
];

// Riwayat 6 bulan terakhir (Jun–Nov 2026): pemasukan, pengeluaran, tabungan.
export const HISTORY = [
  { month: 'Jun 2026', income: 11200000, expenses: 7850000 },
  { month: 'Jul 2026', income: 11500000, expenses: 8120000 },
  { month: 'Agu 2026', income: 11800000, expenses: 7650000 },
  { month: 'Sep 2026', income: 11500000, expenses: 7980000 },
  { month: 'Okt 2026', income: 11500000, expenses: 7540000 },
  { month: 'Nov 2026', income: 11500000, expenses: 7322000 },
];

// ---- derived totals (single source of truth for every page) ----
export function totalIncome() {
  return INCOME.reduce((s, x) => s + x.amount, 0);
}
export function totalExpenses() {
  return TRANSACTIONS.reduce((s, x) => s + x.amount, 0);
}
export function spentByCategory(categoryId) {
  return TRANSACTIONS.filter((t) => t.category === categoryId).reduce((s, x) => s + x.amount, 0);
}
export function savingsThisMonth() {
  return totalIncome() - totalExpenses();
}
export function savingsRate() {
  return savingsThisMonth() / totalIncome();
}
export function totalGoalsSaved() {
  return GOALS.reduce((s, g) => s + g.saved, 0);
}
export function totalGoalsTarget() {
  return GOALS.reduce((s, g) => s + g.target, 0);
}
