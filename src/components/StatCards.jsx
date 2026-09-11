import React from 'react';
import { formatRupiah } from '../api';
import { Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

/**
 * ==============================================================================
 * KOMPONEN: StatCards (KARTU RINGKASAN SALDO)
 * ==============================================================================
 * Komponen ini bertugas menghitung dan menampilkan 3 metrik utama:
 * 1. Total Saldo Bersih (Pemasukan - Pengeluaran)
 * 2. Total Pemasukan
 * 3. Total Pengeluaran
 *
 * KONSEP REACT PENTING (PROPS):
 * Komponen ini menerima 'props' berupa { transactions } dari App.jsx.
 * 'transactions' adalah array berisi seluruh objek transaksi yang aktif saat ini.
 * Setiap kali transaksi ditambah, diedit, atau dihapus, komponen ini otomatis
 * menghitung ulang dan memperbarui angka di layar tanpa perlu me-refresh halaman!
 * ==============================================================================
 */

export function StatCards({ transactions }) {
  /**
   * CARA MENGHITUNG TOTAL PEMASUKAN:
   * 1. .filter((t) => t.type === 'income')
   *    Menyaring dan hanya mengambil objek transaksi yang bertipe 'income'.
   * 2. .reduce((total, t) => total + Number(t.amount), 0)
   *    Menjumlahkan seluruh nominal 'amount' satu per satu, dimulai dari nilai awal 0.
   */
  const totalPemasukan = transactions
    .filter((t) => t.type === 'income')
    .reduce((total, t) => total + Number(t.amount), 0);

  /**
   * CARA MENGHITUNG TOTAL PENGELUARAN:
   * Mengambil transaksi yang bertipe 'expense', lalu menjumlahkan seluruh nominalnya.
   */
  const totalPengeluaran = transactions
    .filter((t) => t.type === 'expense')
    .reduce((total, t) => total + Number(t.amount), 0);

  /**
   * KALKULASI SALDO BERSIH:
   * Saldo Bersih = Seluruh Pemasukan dikurangi Seluruh Pengeluaran
   */
  const totalSaldo = totalPemasukan - totalPengeluaran;

  return (
    /**
     * TAMPILAN GRID TAILWIND CSS:
     * - grid             : Mengaktifkan mode CSS Grid
     * - grid-cols-1      : Pada layar kecil (HP), tampilkan 1 kolom (kartu tersusun ke bawah)
     * - md:grid-cols-3   : Pada layar sedang/lebar (tablet & laptop), tampilkan 3 kolom sejajar
     * - gap-4            : Jarak antar kartu sebesar 1rem (16 pixel)
     */
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      
      {/* ------------------------------------------------------------- */}
      {/* KARTU 1: TOTAL SALDO BERSIH                                   */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Total Saldo Bersih
          </span>
          {/* Ikon Dompet dengan latar belakang ungu transparan */}
          <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <Wallet size={20} />
          </div>
        </div>
        {/* Angka Saldo Bersih (Diformat ke Rupiah) */}
        <p className="text-2xl font-bold text-white mt-2">
          {formatRupiah(totalSaldo)}
        </p>
        <span className="text-xs text-slate-400 mt-1 block">
          Akumulasi seluruh transaksi
        </span>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* KARTU 2: TOTAL PEMASUKAN                                      */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Total Pemasukan
          </span>
          {/* Ikon Panah Hijau (Uang Masuk) */}
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <ArrowUpRight size={20} />
          </div>
        </div>
        {/* Angka Total Pemasukan berwarna hijau */}
        <p className="text-2xl font-bold text-emerald-400 mt-2">
          +{formatRupiah(totalPemasukan)}
        </p>
        <span className="text-xs text-slate-400 mt-1 block">
          Uang masuk (gaji, proyek, dll)
        </span>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* KARTU 3: TOTAL PENGELUARAN                                     */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Total Pengeluaran
          </span>
          {/* Ikon Panah Merah (Uang Keluar) */}
          <div className="p-2 bg-rose-500/10 text-rose-400 rounded-xl">
            <ArrowDownLeft size={20} />
          </div>
        </div>
        {/* Angka Total Pengeluaran berwarna merah muda */}
        <p className="text-2xl font-bold text-rose-400 mt-2">
          -{formatRupiah(totalPengeluaran)}
        </p>
        <span className="text-xs text-slate-400 mt-1 block">
          Uang keluar untuk belanja & kebutuhan
        </span>
      </div>

    </div>
  );
}
