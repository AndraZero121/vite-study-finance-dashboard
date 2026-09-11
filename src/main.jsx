import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Memuat seluruh styling Tailwind CSS v4 ke seluruh aplikasi
import App from './App.jsx' // Mengimpor komponen utama aplikasi

/**
 * ==============================================================================
 * MAIN.JSX - TITIK MASUK REACT (REACT ENTRY POINT)
 * ==============================================================================
 * File ini bertugas untuk:
 * 1. Mengambil elemen HTML <div id="root"></div> dari file index.html.
 * 2. Mengaktifkan 'createRoot' dari ReactDOM untuk mengontrol elemen tersebut.
 * 3. Menjalankan komponen utama <App /> di dalam mode pengawasan <StrictMode>.
 *
 * CATATAN PEMULA:
 * - <StrictMode> adalah fitur pembantu React saat masa pengembangan (development)
 *   yang memeriksa apakah ada kode usang (deprecated) atau efek samping yang berbahaya.
 * - 🔴 JANGAN MENGUBAH ATAU MENGHAPUS file ini kecuali Anda paham betul cara kerja ReactDOM.
 * ==============================================================================
 */

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
