import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// ==============================================================================
// KONFIGURASI VITE (UNTUK PEMULA)
// ==============================================================================
// File ini adalah file konfigurasi utama dari bundler Vite.
//
// 1. react()          : Plugin resmi React agar Vite memahami sintaks JSX (.jsx).
//                       Dikonfigurasi murni tanpa tambahan compiler/babel.
// 2. tailwindcss()    : Plugin resmi Tailwind CSS v4 untuk Vite.
//                       Dengan plugin ini, Anda TIDAK MEMERLUKAN 'tailwind.config.js'.
//
// CATATAN PEMULA:
// 🔴 JANGAN MENGHAPUS plugin di dalam array `plugins`. Keduanya wajib agar
//    React dan Tailwind berjalan dengan semestinya.
// ==============================================================================

export default defineConfig({
  plugins: [
    react(),        // Mengaktifkan dukungan React Fast Refresh & JSX
    tailwindcss(),  // Mengaktifkan dukungan pemrosesan Tailwind CSS v4
  ],
})
