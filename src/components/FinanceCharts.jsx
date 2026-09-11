import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { formatRupiah } from '../api';

/**
 * ==============================================================================
 * REGISTRASI MODUL CHART.JS
 * ==============================================================================
 * 🔴 PENTING (JANGAN DIHAPUS):
 * Chart.js menggunakan sistem 'tree-shaking'. Artinya, fitur-fitur seperti sumbu
 * koordinat (CategoryScale/LinearScale), bentuk batang (BarElement), atau bentuk
 * donat (ArcElement) harus didaftarkan secara manual dengan ChartJS.register()
 * sebelum komponen <Bar /> atau <Doughnut /> dapat digunakan.
 * ==============================================================================
 */
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

/**
 * ==============================================================================
 * KOMPONEN: FinanceCharts (GRAFIK KEUANGAN)
 * ==============================================================================
 * Komponen ini menerima props { transactions } dan menampilkan 2 grafik:
 * 1. Bar Chart (Grafik Batang)  : Membandingkan total uang masuk vs uang keluar.
 * 2. Doughnut Chart (Grafik Donat): Menampilkan pembagian persentase per kategori.
 * ==============================================================================
 */
export function FinanceCharts({ transactions }) {
  
  // ============================================================================
  // 1. MEMPERSIAPKAN DATA UNTUK GRAFIK BATANG (BAR CHART)
  // ============================================================================
  const totalPemasukan = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalPengeluaran = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  /**
   * Struktur Data Chart.js:
   * - labels   : Teks pada sumbu horizontal (Sumbu X), misal: ['Pemasukan', 'Pengeluaran']
   * - datasets : Array berisi konfigurasi batang (data angka, warna, radius lengkungan)
   */
  const barData = {
    labels: ['Pemasukan', 'Pengeluaran'],
    datasets: [
      {
        label: 'Jumlah (Rp)',
        data: [totalPemasukan, totalPengeluaran], // Angka nominal yang digambar
        backgroundColor: ['#10b981', '#f43f5e'],   // Warna batang: Hijau & Merah
        borderRadius: 8,                          // Sudut batang melengkung lembut
      },
    ],
  };

  /**
   * Opsi Konfigurasi Grafik Batang (Options):
   * Mengatur interaksi tooltip hover dan format angka sumbu Y
   */
  const barOptions = {
    responsive: true,           // Grafik otomatis menyesuaikan ukuran layar
    maintainAspectRatio: false, // Grafik mengisi tinggi container (h-64)
    plugins: {
      legend: { display: false }, // Sembunyikan legenda kotak di atas karena label sudah jelas
      tooltip: {
        // Mengubah teks saat mouse mengarah (hover) ke batang agar berformat Rupiah
        callbacks: {
          label: (context) => ` ${formatRupiah(context.raw)}`,
        },
      },
    },
    scales: {
      y: {
        ticks: {
          // Format angka di sumbu Y (misal: Rp 12.5 jt)
          callback: (value) => `Rp ${(value / 1000000).toFixed(1)} jt`,
          color: '#94a3b8',
        },
        grid: { color: 'rgba(51, 65, 85, 0.3)' }, // Garis horizontal tipis
      },
      x: {
        ticks: { color: '#94a3b8' },
        grid: { display: false }, // Hilangkan garis vertikal agar grafik terlihat bersih
      },
    },
  };

  // ============================================================================
  // 2. MEMPERSIAPKAN DATA UNTUK GRAFIK DONAT (DOUGHNUT CHART)
  // ============================================================================
  // Ambil hanya transaksi yang bertipe 'expense' (pengeluaran)
  const pengeluaranSaja = transactions.filter((t) => t.type === 'expense');

  /**
   * Mengelompokkan pengeluaran berdasarkan kategori:
   * Contoh hasil kategoriMap:
   * {
   *   "Makanan & Minuman": 180000,
   *   "Belanja": 650000,
   *   "Tagihan & Utilitas": 2500000
   * }
   */
  const kategoriMap = {};
  pengeluaranSaja.forEach((t) => {
    kategoriMap[t.category] = (kategoriMap[t.category] || 0) + Number(t.amount);
  });

  // Ambil daftar nama kategori untuk labels
  const doughnutLabels = Object.keys(kategoriMap);
  // Ambil daftar nominal untuk data
  const doughnutValues = Object.values(kategoriMap);

  /**
   * 🟢 BOLEH DIGANTI:
   * Palet warna untuk setiap potongan donat kategori.
   */
  const warnaKategori = [
    '#f97316', // Orange (Makanan)
    '#3b82f6', // Biru (Transport)
    '#eab308', // Kuning (Tagihan)
    '#ec4899', // Pink (Belanja)
    '#8b5cf6', // Ungu (Hiburan)
    '#14b8a6', // Toska (Kesehatan)
    '#64748b', // Abu-abu (Lain-lain)
  ];

  const doughnutData = {
    labels: doughnutLabels,
    datasets: [
      {
        data: doughnutValues,
        backgroundColor: warnaKategori.slice(0, doughnutLabels.length),
        borderColor: '#0f172a', // Garis batas antar potongan donat
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom', // Letakkan daftar kategori di bagian bawah donat
        labels: { color: '#cbd5e1', boxWidth: 12 },
      },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.label}: ${formatRupiah(context.raw)}`,
        },
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* KOTAK GRAFIK 1: BAR CHART (ARUS KAS) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
        <h3 className="text-base font-semibold text-white mb-1">
          Grafik Arus Kas
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Perbandingan total uang masuk vs uang keluar
        </p>
        <div className="h-64">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      {/* KOTAK GRAFIK 2: DOUGHNUT CHART (KATEGORI PENGELUARAN) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
        <h3 className="text-base font-semibold text-white mb-1">
          Kategori Pengeluaran
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Pembagian alokasi pengeluaran Anda
        </p>
        <div className="h-64">
          {doughnutValues.length > 0 ? (
            <Doughnut data={doughnutData} options={doughnutOptions} />
          ) : (
            <div className="h-full flex items-center justify-center text-xs text-slate-400">
              Belum ada data pengeluaran
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
