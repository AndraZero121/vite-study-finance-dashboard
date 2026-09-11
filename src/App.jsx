import React, { useState, useEffect } from 'react';
import { api } from './api';
import { StatCards } from './components/StatCards';
import { FinanceCharts } from './components/FinanceCharts';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { Wallet, RotateCcw, CheckCircle2 } from 'lucide-react';

/**
 * ==============================================================================
 * APLIKASI DASHBOARD PEMANTAU KEUANGAN PRIBADI (DOMPETPINTAR)
 * ==============================================================================
 * Ini adalah komponen utama (Root Component) dari aplikasi.
 * 
 * BAGAIMANA CARA KERJA KOMPONEN INI?
 * 1. Seluruh "sumber kebenaran" (Single Source of Truth) data transaksi disimpan
 *    di dalam state 'transactions' pada komponen ini.
 * 2. Saat pertama kali web dimuat, useEffect() memanggil api.getTransactions()
 *    untuk mengambil data dari localStorage browser.
 * 3. Data 'transactions' kemudian diteruskan ke komponen-komponen anak melalui Props:
 *    - <StatCards transactions={transactions} />       -> Menghitung & menampilkan kartu saldo.
 *    - <FinanceCharts transactions={transactions} />   -> Menggambar grafik Bar & Doughnut.
 *    - <TransactionList transactions={transactions} /> -> Merender daftar riwayat tabel.
 * 4. Komponen formulir <TransactionForm /> menerima fungsi aksi (onSubmit) untuk
 *    menambah data baru atau menyimpan hasil edit transaksi.
 * ==============================================================================
 */

export default function App() {
  
  // ============================================================================
  // 1. STATE MANAGEMENT (PENYIMPANAN DATA REAKTIF)
  // ============================================================================
  // Menyimpan daftar array seluruh transaksi
  const [transactions, setTransactions] = useState([]);
  
  // Menandai apakah data sedang dalam proses loading awal
  const [loading, setLoading] = useState(true);
  
  // Menyimpan data transaksi yang sedang diklik untuk diedit (null jika tidak ada)
  const [editingTransaction, setEditingTransaction] = useState(null);
  
  // Menyimpan pesan teks notifikasi sukses yang muncul di atas
  const [notification, setNotification] = useState('');

  /**
   * FUNGSI BANTUAN: tampilkanNotif
   * Menampilkan pesan pemberitahuan selama 3 detik, lalu otomatis menghilangkannya.
   */
  const tampilkanNotif = (pesan) => {
    setNotification(pesan);
    setTimeout(() => setNotification(''), 3000);
  };

  // ============================================================================
  // 2. READ (MEMUAT DATA SAAT PERTAMA KALI HALAMAN DIBUKA)
  // ============================================================================
  useEffect(() => {
    let aktif = true; // Flag untuk mencegah memory leak jika komponen di-unmount
    
    // Panggil fungsi getTransactions() dari api.js
    api.getTransactions().then((data) => {
      if (aktif) {
        setTransactions(data); // Simpan hasil data ke state
        setLoading(false);      // Matikan status loading
      }
    });

    return () => {
      aktif = false;
    };
  }, []); // Array kosong [] artinya efek ini hanya berjalan 1 KALI saat komponen pertama kali muncul

  // ============================================================================
  // 3. CREATE & UPDATE (TAMBAH DATA BARU ATAU EDIT DATA LAMA)
  // ============================================================================
  const handleSubmitTransaction = async (formData) => {
    try {
      if (editingTransaction) {
        // ----------------------------------------------------------------------
        // JIKA SEDANG MODE EDIT (UPDATE):
        // ----------------------------------------------------------------------
        const itemTerupdate = await api.updateTransaction(
          editingTransaction.id,
          formData
        );

        // Perbarui data di state React dengan menukar item yang cocok ID-nya
        setTransactions((prev) =>
          prev.map((t) => (t.id === itemTerupdate.id ? itemTerupdate : t))
        );
        
        setEditingTransaction(null); // Keluar dari mode edit (kembali ke form tambah)
        tampilkanNotif('Transaksi berhasil diperbarui!');
      } else {
        // ----------------------------------------------------------------------
        // JIKA SEDANG MODE TAMBAH BARU (CREATE):
        // ----------------------------------------------------------------------
        const itemBaru = await api.createTransaction(formData);

        // Sisipkan item baru ke paling atas array state transaksi: [itemBaru, ...sebelumnya]
        setTransactions((prev) => [itemBaru, ...prev]);
        tampilkanNotif('Transaksi baru berhasil ditambahkan!');
      }
    } catch (err) {
      alert('Terjadi kesalahan: ' + err.message);
    }
  };

  // ============================================================================
  // 4. DELETE (MENGHAPUS TRANSAKSI)
  // ============================================================================
  const handleDeleteTransaction = async (id) => {
    try {
      await api.deleteTransaction(id); // Hapus dari localStorage browser

      // Buang item dengan ID tersebut dari state React
      setTransactions((prev) => prev.filter((t) => t.id !== id));
      tampilkanNotif('Transaksi berhasil dihapus!');

      // Jika yang dihapus kebetulan sedang dibuka di form edit, batalkan mode edit
      if (editingTransaction && editingTransaction.id === id) {
        setEditingTransaction(null);
      }
    } catch (err) {
      alert('Gagal menghapus transaksi: ' + err.message);
    }
  };

  // ============================================================================
  // 5. RESET (KEMBALIKAN KE DATA CONTOH AWAL)
  // ============================================================================
  const handleResetData = async () => {
    if (window.confirm('Reset semua data ke data simulasi awal?')) {
      const dataAwal = await api.resetData();
      setTransactions(dataAwal);
      setEditingTransaction(null);
      tampilkanNotif('Data berhasil direset ke setelan awal!');
    }
  };

  // ============================================================================
  // 6. TAMPILAN ANTARMUKA PENGGUNA (JSX)
  // ============================================================================
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* ------------------------------------------------------------- */}
        {/* HEADER / NAVBAR UTAMA                                         */}
        {/* ------------------------------------------------------------- */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            {/* Logo Dompet Hijau */}
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold shadow-lg shadow-emerald-500/20">
              <Wallet size={22} />
            </div>
            <div>
              {/* 🟢 BOLEH DIGANTI: Nama Aplikasi */}
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                DompetPintar
              </h1>
              <p className="text-xs text-slate-400">
                Dashboard Pemantau Keuangan Pribadi (Versi Pembelajaran)
              </p>
            </div>
          </div>

          {/* Tombol Reset Data Demo */}
          <button
            onClick={handleResetData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-rose-400 hover:border-rose-500/40 transition-colors cursor-pointer"
            title="Kembalikan data ke setelan awal"
          >
            <RotateCcw size={14} />
            <span>Reset Data Demo</span>
          </button>
        </header>

        {/* ------------------------------------------------------------- */}
        {/* POP-UP NOTIFIKASI SUKSES (HIJAU)                               */}
        {/* ------------------------------------------------------------- */}
        {notification && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium animate-fade-in">
            <CheckCircle2 size={16} />
            <span>{notification}</span>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* KONTEN UTAMA APLIKASI                                         */}
        {/* ------------------------------------------------------------- */}
        {loading ? (
          // Pesan loading saat data pertama kali dimuat
          <div className="text-center py-16 text-slate-400 text-sm">
            Memuat data keuangan...
          </div>
        ) : (
          <>
            {/* 1. KARTU RINGKASAN SALDO (Total Saldo, Pemasukan, Pengeluaran) */}
            <StatCards transactions={transactions} />

            {/* 2. GRAFIK CHART.JS (Arus Kas & Kategori Pengeluaran) */}
            <FinanceCharts transactions={transactions} />

            {/* 3. AREA OPERASI CRUD: FORMULIR INPUT & TABEL TRANSAKSI */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              
              {/* Kolom Kiri: Formulir Tambah / Edit */}
              <div className="lg:col-span-1 sticky top-6">
                <TransactionForm
                  // Menggunakan key agar form me-reset otomatis saat beralih antara tambah dan edit
                  key={editingTransaction ? editingTransaction.id : 'baru'}
                  onSubmit={handleSubmitTransaction}
                  editingTransaction={editingTransaction}
                  onCancelEdit={() => setEditingTransaction(null)}
                />
              </div>

              {/* Kolom Kanan: Tabel Riwayat Transaksi */}
              <div className="lg:col-span-2">
                <TransactionList
                  transactions={transactions}
                  onEdit={(transaksi) => {
                    setEditingTransaction(transaksi);
                    // Pada layar HP kecil, geser layar ke atas agar form langsung terlihat
                    window.scrollTo({ top: 350, behavior: 'smooth' });
                  }}
                  onDelete={handleDeleteTransaction}
                />
              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
}
