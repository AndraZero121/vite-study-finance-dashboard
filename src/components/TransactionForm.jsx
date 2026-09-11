import React, { useState } from 'react';
import { KATEGORI_PENGELUARAN, KATEGORI_PEMASUKAN, formatRupiah } from '../api';
import { PlusCircle, Save, X } from 'lucide-react';

/**
 * ==============================================================================
 * KOMPONEN: TransactionForm (FORMULIR INPUT TRANSAKSI)
 * ==============================================================================
 * Komponen ini memiliki DUA MODE yang otomatis berubah:
 * 1. Mode Tambah Baru  : Saat pengguna ingin memasukkan transaksi baru.
 * 2. Mode Edit         : Saat pengguna mengklik tombol ✏️ Edit pada baris tabel.
 *
 * PROPS YANG DITERIMA:
 * - onSubmit           : Fungsi yang dipanggil saat form di-submit (disimpan).
 * - editingTransaction : Objek data transaksi yang sedang diedit (atau null jika mode tambah).
 * - onCancelEdit       : Fungsi untuk membatalkan mode edit dan kembali ke form tambah baru.
 * ==============================================================================
 */

export function TransactionForm({ onSubmit, editingTransaction, onCancelEdit }) {
  // Format tanggal hari ini dalam bentuk YYYY-MM-DD (misal: "2026-09-11")
  const hariIni = new Date().toISOString().split('T')[0];

  /**
   * STATE FORM (CONTROLLED COMPONENTS):
   * Di React, nilai input dikontrol oleh 'useState'.
   * Jika 'editingTransaction' ada isinya, kita isi nilai awal form dengan data tersebut.
   * Jika tidak ada (null), kita beri nilai kosong/default.
   */
  const [title, setTitle] = useState(editingTransaction ? editingTransaction.title : '');
  const [amount, setAmount] = useState(editingTransaction ? editingTransaction.amount : '');
  const [type, setType] = useState(editingTransaction ? editingTransaction.type : 'expense');
  const [category, setCategory] = useState(
    editingTransaction ? editingTransaction.category : KATEGORI_PENGELUARAN[0]
  );
  const [date, setDate] = useState(editingTransaction ? editingTransaction.date : hariIni);

  /**
   * HANDLER PERUBAHAN TIPE (Pemasukan / Pengeluaran):
   * Saat pengguna beralih antara 'Pemasukan' dan 'Pengeluaran',
   * kita otomatis menyesuaikan pilihan kategori pertama yang cocok.
   */
  const handleTypeChange = (tipeBaru) => {
    setType(tipeBaru);
    if (tipeBaru === 'income') {
      setCategory(KATEGORI_PEMASUKAN[0]);
    } else {
      setCategory(KATEGORI_PENGELUARAN[0]);
    }
  };

  /**
   * HANDLER SUBMIT (Saat tombol simpan ditekan):
   */
  const handleSubmit = (e) => {
    // e.preventDefault() mencegah browser me-refresh seluruh halaman web saat form dikirim
    e.preventDefault();

    // 1. Validasi: Judul tidak boleh hanya spasi kosong
    if (!title.trim()) {
      alert('Judul transaksi tidak boleh kosong!');
      return;
    }

    // 2. Validasi: Nominal harus berupa angka dan lebih besar dari 0
    if (!amount || Number(amount) <= 0) {
      alert('Nominal harus lebih dari 0!');
      return;
    }

    // 3. Kirim objek data form ke fungsi parent di App.jsx
    onSubmit({
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date,
    });

    // 4. Kosongkan kembali form jika sedang dalam mode tambah baru
    if (!editingTransaction) {
      setTitle('');
      setAmount('');
    }
  };

  // Tentukan daftar kategori yang aktif berdasarkan tipe (income vs expense)
  const daftarKategori = type === 'income' ? KATEGORI_PEMASUKAN : KATEGORI_PENGELUARAN;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
      
      {/* HEADER FORM: Menampilkan judul dinamis (Edit vs Tambah) */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-white">
          {editingTransaction ? '✏️ Edit Transaksi' : '➕ Tambah Transaksi'}
        </h3>
        {/* Tombol Batal hanya muncul saat sedang mengedit */}
        {editingTransaction && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
          >
            <X size={14} /> Batal Edit
          </button>
        )}
      </div>

      {/* FORM INPUT UTAMA */}
      <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
        
        {/* INPUT 1: PILIHAN TIPE (PENGELUARAN VS PEMASUKAN) */}
        <div>
          <label className="block text-slate-400 font-medium mb-1">
            Tipe Transaksi
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`py-2 rounded-xl font-semibold transition-colors cursor-pointer border ${
                type === 'expense'
                  ? 'bg-rose-500/20 text-rose-400 border-rose-500 shadow-sm'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              Pengeluaran
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`py-2 rounded-xl font-semibold transition-colors cursor-pointer border ${
                type === 'income'
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500 shadow-sm'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              Pemasukan
            </button>
          </div>
        </div>

        {/* INPUT 2: JUDUL TRANSAKSI */}
        <div>
          <label className="block text-slate-400 font-medium mb-1">
            Judul Transaksi <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Makan Siang, Gaji Bulanan"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* INPUT 3: NOMINAL UANG (RUPIAH) */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-slate-400 font-medium">
              Nominal (Rp) <span className="text-rose-400">*</span>
            </label>
            {/* Preview live format Rupiah saat user mengetikkan angka */}
            {amount && !isNaN(amount) && (
              <span className="text-xs text-emerald-400 font-mono font-semibold">
                {formatRupiah(amount)}
              </span>
            )}
          </div>
          <input
            type="number"
            required
            min="100"
            step="100"
            placeholder="Contoh: 50000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white font-mono placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* INPUT 4: KATEGORI & TANGGAL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Dropdown Kategori */}
          <div>
            <label className="block text-slate-400 font-medium mb-1">
              Kategori
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              {daftarKategori.map((kat) => (
                <option key={kat} value={kat} className="bg-slate-900">
                  {kat}
                </option>
              ))}
            </select>
          </div>

          {/* Kalender Tanggal */}
          <div>
            <label className="block text-slate-400 font-medium mb-1">
              Tanggal
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
            />
          </div>
        </div>

        {/* TOMBOL AKSI SUBMIT */}
        <button
          type="submit"
          className="w-full mt-2 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
        >
          {editingTransaction ? <Save size={16} /> : <PlusCircle size={16} />}
          <span>{editingTransaction ? 'Simpan Perubahan' : 'Tambah Transaksi'}</span>
        </button>

      </form>
    </div>
  );
}
