import React, { useState } from 'react';
import { formatRupiah } from '../api';
import { Pencil, Trash2, Search, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

/**
 * ==============================================================================
 * KOMPONEN: TransactionList (TABEL RIWAYAT TRANSAKSI)
 * ==============================================================================
 * Komponen ini bertugas menampilkan seluruh catatan transaksi dengan fitur:
 * 1. Live Search (Pencarian instan berdasarkan judul transaksi).
 * 2. Filter Kategori Tipe (Semua, Pemasukan saja, atau Pengeluaran saja).
 * 3. Tombol Edit (Memanggil fungsi onEdit untuk mengisi form).
 * 4. Tombol Hapus (Memanggil fungsi onDelete dengan konfirmasi browser).
 *
 * PROPS YANG DITERIMA:
 * - transactions : Array seluruh data transaksi dari App.jsx
 * - onEdit       : Fungsi callback saat tombol pensil diklik
 * - onDelete     : Fungsi callback saat tombol tempat sampah diklik
 * ==============================================================================
 */

export function TransactionList({ transactions, onEdit, onDelete }) {
  /**
   * STATE LOKAL KOMPONEN:
   * - search     : Menyimpan kata kunci pencarian yang diketik pengguna
   * - filterType : Menyimpan tab tipe aktif ('all', 'income', atau 'expense')
   */
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');

  /**
   * CARA KERJA FITUR PENCARIAN & FILTER (ARRAY METHOD .filter):
   * Kita menyaring 'transactions' berdasarkan 2 kondisi sekaligus:
   * 1. cocokJudul : Apakah judul mengandung kata kunci pencarian (menggunakan toLowerCase agar tidak sensitif huruf besar/kecil)
   * 2. cocokTipe  : Apakah tipe transaksi sama dengan filterType yang dipilih (atau 'all' jika pilih semua)
   */
  const transaksiTersaring = transactions.filter((item) => {
    const cocokJudul = item.title.toLowerCase().includes(search.toLowerCase());
    const cocokTipe = filterType === 'all' || item.type === filterType;
    return cocokJudul && cocokTipe;
  });

  /**
   * HANDLER HAPUS DENGAN KONFIRMASI:
   * Menggunakan dialog bawaan browser window.confirm() agar pengguna tidak
   * sengaja menghapus data transaksi.
   */
  const handleHapus = (id, judul) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus transaksi "${judul}"?`)) {
      onDelete(id); // Jalankan fungsi hapus di App.jsx
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
      
      {/* ------------------------------------------------------------- */}
      {/* BAGIAN ATAS: JUDUL & PILIHAN TAB FILTER                       */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-white">Riwayat Transaksi</h3>
          <p className="text-xs text-slate-400">
            Total {transaksiTersaring.length} transaksi ditemukan
          </p>
        </div>

        {/* Tab Tombol Filter: Semua / Pemasukan / Pengeluaran */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto text-xs">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'income', label: 'Pemasukan' },
            { id: 'expense', label: 'Pengeluaran' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                filterType === tab.id
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* BAGIAN TENGAH: INPUT PENCARIAN (LIVE SEARCH)                  */}
      {/* ------------------------------------------------------------- */}
      <div className="relative">
        {/* Ikon kaca pembesar di dalam input */}
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          placeholder="Cari transaksi berdasarkan judul..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
        />
      </div>

      {/* ------------------------------------------------------------- */}
      {/* BAGIAN BAWAH: TABEL DATA TRANSAKSI                            */}
      {/* ------------------------------------------------------------- */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          {/* Baris Judul Kolom Tabel */}
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-xs">
              <th className="py-2.5 px-3">Judul</th>
              <th className="py-2.5 px-3">Kategori</th>
              <th className="py-2.5 px-3">Tanggal</th>
              <th className="py-2.5 px-3 text-right">Nominal</th>
              <th className="py-2.5 px-3 text-center">Aksi</th>
            </tr>
          </thead>

          {/* Isi Baris Data Tabel */}
          <tbody className="divide-y divide-slate-800/60">
            {transaksiTersaring.length === 0 ? (
              // Tampilan jika hasil saringan kosong
              <tr>
                <td colSpan={5} className="text-center py-8 text-slate-400 text-xs">
                  Tidak ada data transaksi yang sesuai
                </td>
              </tr>
            ) : (
              // Merender setiap transaksi menggunakan .map()
              transaksiTersaring.map((item) => {
                const isIncome = item.type === 'income';
                return (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                    
                    {/* Kolom 1: Judul & Ikon Panah Tipe */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div
                          className={`p-1.5 rounded-lg ${
                            isIncome
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-rose-500/10 text-rose-400'
                          }`}
                        >
                          {isIncome ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
                        </div>
                        <span className="font-semibold text-white">{item.title}</span>
                      </div>
                    </td>

                    {/* Kolom 2: Nama Kategori */}
                    <td className="py-3 px-3">
                      <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-xs">
                        {item.category}
                      </span>
                    </td>

                    {/* Kolom 3: Tanggal Transaksi */}
                    <td className="py-3 px-3 text-slate-400 whitespace-nowrap text-xs">
                      {item.date}
                    </td>

                    {/* Kolom 4: Nominal (Warna Hijau jika +, Merah jika -) */}
                    <td className="py-3 px-3 text-right font-mono font-bold whitespace-nowrap">
                      <span className={isIncome ? 'text-emerald-400' : 'text-rose-400'}>
                        {isIncome ? '+' : '-'} {formatRupiah(item.amount)}
                      </span>
                    </td>

                    {/* Kolom 5: Tombol Aksi Edit & Hapus */}
                    <td className="py-3 px-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {/* Tombol Edit (Pencil) */}
                        <button
                          type="button"
                          onClick={() => onEdit(item)}
                          className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                          title="Edit transaksi ini"
                        >
                          <Pencil size={14} />
                        </button>
                        {/* Tombol Hapus (Trash) */}
                        <button
                          type="button"
                          onClick={() => handleHapus(item.id, item.title)}
                          className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                          title="Hapus transaksi ini"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
