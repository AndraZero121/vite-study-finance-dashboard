# 💰 DompetPintar - Dashboard Pemantau Keuangan Pribadi

Selamat datang di proyek **DompetPintar**! Proyek ini adalah sebuah sistem mockup frontend *Dashboard Pemantau Keuangan Pribadi* yang dirancang **khusus untuk pemula** yang ingin mempelajari ekosistem modern web development: **React 19**, **Vite 8**, **Tailwind CSS v4**, **Chart.js**, dan operasi **CRUD** menggunakan **Dummy REST API**.

---

## 📌 Daftar Isi

1. [Fitur Utama](#-fitur-utama)
2. [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
3. [Panduan Instalasi & Menjalankan](#-panduan-instalasi--menjalankan)
4. [Struktur Folder & File](#-struktur-folder--file)
5. [Cara Kerja Aplikasi (Konsep Dasar Pemula)](#-cara-kerja-aplikasi-konsep-dasar-pemula)
6. [Penjelasan File, Function & Syntax](#-penjelasan-file-function--syntax)
7. [Panduan Kustomisasi: Boleh Diganti vs JANGAN Diganti](#-panduan-kustomisasi-bagian-mana-yang-boleh-diganti-dan-tidak)
8. [Cara Update & Menambah Fitur Baru](#-cara-update--menambah-fitur-baru)
9. [Tips & Pemecahan Masalah (Troubleshooting)](#-tips--pemecahan-masalah-troubleshooting)

---

## 🌟 Fitur Utama

- **Ringkasan Finansial Realtime**: Total Saldo Bersih, Total Pemasukan, dan Total Pengeluaran otomatis dihitung.
- **Visualisasi Data Interaktif (Chart.js)**:
  - *Bar Chart*: Perbandingan total pemasukan vs pengeluaran.
  - *Doughnut Chart*: Persentase alokasi pengeluaran berdasarkan kategori (makanan, belanja, tagihan, dll).
- **Operasi CRUD Lengkap**:
  - **Create**: Tambah transaksi baru dengan validasi dan preview format Rupiah.
  - **Read**: Tampilkan daftar transaksi dalam tabel responsif.
  - **Update**: Edit transaksi langsung dari tabel menggunakan form terpadu.
  - **Delete**: Hapus transaksi dengan dialog konfirmasi.
- **Fitur Pencarian & Filter**: Cari transaksi berdasarkan judul dan filter berdasarkan tipe (Semua, Pemasukan, Pengeluaran).
- **Persistensi Data (Dummy REST API)**: Data otomatis tersimpan di `localStorage` browser sehingga tidak hilang saat halaman di-refresh.
- **Responsif**: Tampilan rapi di layar ponsel (mobile), tablet, maupun laptop/desktop.

---

## 🛠 Teknologi yang Digunakan

| Teknologi | Versi | Peran / Alasan Penggunaan |
| :--- | :--- | :--- |
| **React** | 19.x | Library JavaScript untuk membangun antarmuka pengguna berbasis komponen. |
| **Vite** | 8.x | Build tool super cepat tanpa konfigurasi rumit. |
| **JavaScript (ES Modules)** | Modern | Murni JavaScript tanpa kompilator rumit (tanpa React Compiler / Babel plugin). |
| **Tailwind CSS** | v4 | Framework CSS modern tanpa perlu file `tailwind.config.js` (cukup `@import "tailwindcss";`). |
| **Chart.js & react-chartjs-2** | 4.x / 5.x | Library untuk membuat grafik visual batang dan donat yang interaktif. |
| **Lucide React** | 1.x | Kumpulan icon modern yang ringan dan mudah digunakan. |
| **Bun** (atau Node.js/NPM) | 1.x / 18+ | Package manager dan runtime JavaScript yang cepat. |

---

## 🚀 Panduan Instalasi & Menjalankan

### Prasyarat:
Pastikan di komputer Anda sudah terpasang salah satu dari:
- **Bun** (Sangat direkomendasikan): [bun.sh](https://bun.sh/)
- Atau **Node.js** (versi 18 ke atas) + **NPM**: [nodejs.org](https://nodejs.org/)

---

### Langkah 1: Masuk ke Folder Proyek
Buka terminal / command prompt, lalu arahkan ke folder proyek ini:
```bash
cd /home/shiroko/workspace/dev/vite/finance-dashboard
```

---

### Langkah 2: Instal Dependensi (Package)

Jika menggunakan **Bun** (rekomendasi):
```bash
bun install
```

Jika menggunakan **NPM**:
```bash
npm install
```

> **Catatan Pemula**: Perintah ini akan mengunduh folder `node_modules` yang berisi semua library yang tertulis di `package.json`.

---

### Langkah 3: Menjalankan Server Pengembangan (Dev Server)

Dengan **Bun**:
```bash
bun run dev
```

Dengan **NPM**:
```bash
npm run dev
```

Setelah dijalankan, terminal akan menampilkan URL lokal, biasanya:
```
  VITE v8.2.2  ready in 250 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```
Buka browser Anda dan kunjungi `http://localhost:5173`. Setiap kali Anda mengedit dan menyimpan file kode, browser akan otomatis memperbarui tampilan secara instan (Fitur *Hot Module Replacement* / HMR).

---

### Langkah 4: Memeriksa Kode (Linting) & Build Produksi

- **Memeriksa error kode dengan linter (oxlint)**:
  ```bash
  bun run lint
  # atau: npm run lint
  ```
- **Membuat versi siap deploy (Build)**:
  ```bash
  bun run build
  # atau: npm run build
  ```
  Hasil build akan ditaruh di folder `dist/` dalam bentuk file HTML, CSS, dan JS statis yang siap di-upload ke hosting (seperti Vercel, Netlify, atau GitHub Pages).

---

## 📁 Struktur Folder & File

Struktur proyek dibuat seringkas mungkin agar pemula tidak bingung berpindah-pindah folder:

```
finance-dashboard/
├── index.html                   # File HTML utama (memuat Google Fonts & div #root)
├── package.json                 # Daftar dependensi library dan script proyek
├── vite.config.js               # Konfigurasi Vite (React + Tailwind v4)
├── public/                      # File statis (misal: favicon)
└── src/                         # Folder kode sumber aplikasi
    ├── api.js                   # Dummy REST API: CRUD data ke localStorage
    ├── App.jsx                  # Komponen Utama: Mengelola state & menggabungkan UI
    ├── index.css                # CSS Tailwind v4 murni (@import "tailwindcss";)
    ├── main.jsx                 # Titik masuk React (merender App ke div #root)
    └── components/              # Folder kumpulan komponen antarmuka
        ├── StatCards.jsx        # Komponen 3 kartu ringkasan saldo
        ├── FinanceCharts.jsx    # Komponen 2 grafik Chart.js (Bar & Doughnut)
        ├── TransactionForm.jsx  # Komponen formulir tambah & edit transaksi
        └── TransactionList.jsx  # Komponen tabel riwayat transaksi + pencarian
```

---

## 🧠 Cara Kerja Aplikasi (Konsep Dasar Pemula)

Bagi pemula yang baru belajar React, pahami 3 konsep penting ini dalam proyek DompetPintar:

### 1. Alur Data Satu Arah (One-Way Data Flow)
React menggunakan konsep aliran data dari atas ke bawah (parent ke child):
```
                       ┌──────────────────────┐
                       │       App.jsx        │
                       │ (Menyimpan State:    │
                       │  transactions)       │
                       └──────────┬───────────┘
                                  │
         ┌────────────────────────┼────────────────────────┐
         │ (Props: transactions)  │ (Props: transactions)  │ (Props: onSubmit, onEdit, onDelete)
         ▼                        ▼                        ▼
┌──────────────────┐    ┌──────────────────┐    ┌─────────────────────────────────┐
│  StatCards.jsx   │    │ FinanceCharts.jsx│    │ TransactionForm & List          │
│ (Hitung saldo)   │    │ (Gambar grafik)  │    │ (Input & tampilkan tabel data)  │
└──────────────────┘    └──────────────────┘    └─────────────────────────────────┘
```
1. Komponen `App.jsx` bertindak sebagai **"Otak Utama"**. Semua data transaksi disimpan di dalam state `transactions`.
2. `App.jsx` membagikan data tersebut ke komponen anak (`StatCards`, `FinanceCharts`, `TransactionList`) melalui **Props**.
3. Saat pengguna menambah/mengedit/menghapus transaksi, komponen anak memanggil fungsi callback (`handleSubmit`, `handleDelete`) yang mengubah state di `App.jsx`.
4. Begitu state berubah, React secara otomatis menggambar ulang (re-render) tampilan kartu saldo, grafik, dan tabel secara instan!

### 2. Apa itu Dummy REST API (`src/api.js`)?
Aplikasi ini tidak memerlukan server Node.js/Express atau database MySQL yang rumit. Sebagai gantinya, file `src/api.js` bertindak seolah-olah seperti REST API asli:
- Menyimpan data di **`localStorage`** (memori penyimpanan browser Anda).
- Menggunakan `async` dan `await` serta jeda buatan (200 milidetik) agar terasa seperti berkomunikasi dengan server nyata melalui jaringan internet.

---

## 🔍 Penjelasan File, Function & Syntax

Berikut adalah panduan detail setiap file dan fungsi yang digunakan:

### 1. `src/api.js` (Server Tiruan & Pengelola Data)
File ini mengekspor data kategori dan objek `api` untuk operasi data.

- **`formatRupiah(angka)`**:
  - *Syntax*: `new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' })`
  - *Kegunaan*: Mengubah angka murni (misal: `50000`) menjadi format mata uang Indonesia yang rapi (`Rp 50.000`).
- **`api.getTransactions()`**:
  - *Operasi*: **READ** (Mengambil data).
  - *Cara Kerja*: Membaca string JSON dari `localStorage.getItem()`, lalu mengubahnya kembali menjadi array JavaScript menggunakan `JSON.parse()`.
- **`api.createTransaction(transaksiBaru)`**:
  - *Operasi*: **CREATE** (Menambah data).
  - *Cara Kerja*: Memberikan `id` unik berbasis waktu `Date.now()`, memasukkannya ke bagian terdepan array `[item, ...daftarLama]`, lalu menyimpannya ke `localStorage`.
- **`api.updateTransaction(id, dataUpdate)`**:
  - *Operasi*: **UPDATE** (Mengubah data).
  - *Cara Kerja*: Mencari indeks data lama dengan `.findIndex()`, menimpa nilai lama dengan nilai baru, lalu menyimpan kembali.
- **`api.deleteTransaction(id)`**:
  - *Operasi*: **DELETE** (Menghapus data).
  - *Cara Kerja*: Menggunakan `.filter()` untuk membuang item yang memiliki ID yang cocok.
- **`api.resetData()`**:
  - *Kegunaan*: Mengembalikan isi `localStorage` ke data contoh bawaan (`DATA_AWAL`).

---

### 2. `src/App.jsx` (Komponen Induk)
File ini adalah pusat kendali aplikasi.

- **`useState`**:
  - `const [transactions, setTransactions] = useState([]);`: Menyimpan daftar transaksi aktif.
  - `const [editingTransaction, setEditingTransaction] = useState(null);`: Menyimpan data transaksi yang sedang diedit (atau `null` jika sedang tidak mengedit).
  - `const [loading, setLoading] = useState(true);`: Menandakan apakah data masih sedang dimuat dari API.
  - `const [notification, setNotification] = useState('');`: Menampilkan pesan notifikasi pop-up hijau di bagian atas.
- **`useEffect`**:
  - *Syntax*: `useEffect(() => { ... }, []);`
  - *Kegunaan*: Dijalankan sekali saat aplikasi pertama kali dibuka oleh browser untuk memanggil `api.getTransactions()`.
- **`handleSubmitTransaction(formData)`**:
  - Menentukan apakah harus membuat transaksi baru (`api.createTransaction`) atau memperbarui transaksi lama (`api.updateTransaction`) tergantung pada nilai `editingTransaction`.
- **`handleDeleteTransaction(id)`**:
  - Menghapus transaksi dari database lokal dan menghapusnya dari state `transactions`.

---

### 3. `src/components/StatCards.jsx` (Kartu Saldo)
Menampilkan 3 kartu ringkasan finansial di bagian atas dashboard.

- **Method Array Penting**:
  - `.filter((t) => t.type === 'income')`: Memilih hanya transaksi bertipe pemasukan.
  - `.reduce((total, t) => total + Number(t.amount), 0)`: Menjumlahkan seluruh nominal transaksi dari awal hingga akhir.
- **Kalkulasi Saldo**:
  `totalSaldo = totalPemasukan - totalPengeluaran;`

---

### 4. `src/components/FinanceCharts.jsx` (Grafik Interaktif)
Menampilkan grafik batang dan donat menggunakan library **Chart.js** & **react-chartjs-2**.

- **`ChartJS.register(...)`**:
  - Wajib dipanggil sekali di awal untuk mendaftarkan modul grafik seperti `BarElement`, `ArcElement`, `Tooltip`, dan `Legend`.
- **Bar Chart (Grafik Batang)**:
  - Digunakan untuk membandingkan 2 nilai besar: Total Pemasukan vs Total Pengeluaran.
  - `labels: ['Pemasukan', 'Pengeluaran']`
  - `data: [totalPemasukan, totalPengeluaran]`
- **Doughnut Chart (Grafik Donat)**:
  - Digunakan untuk melihat kemana saja uang Anda keluar berdasarkan kategori.
  - Mengelompokkan transaksi pengeluaran menggunakan objek pemetaan `kategoriMap[item.category]`.

---

### 5. `src/components/TransactionForm.jsx` (Form Input)
Formulir dinamis untuk input data.

- **Dua Fungsi dalam Satu Form**:
  - Jika `editingTransaction` kosong (`null`), judul form adalah **"Tambah Transaksi"**.
  - Jika pengguna mengklik tombol edit di tabel, props `editingTransaction` terisi, data langsung muncul di input, dan judul form berubah menjadi **"Edit Transaksi"** dengan tombol **"Simpan Perubahan"**.
- **Controlled Inputs**:
  - Setiap input dikontrol oleh state: `value={title}` dan `onChange={(e) => setTitle(e.target.value)}`.

---

### 6. `src/components/TransactionList.jsx` (Tabel Riwayat)
Menampilkan riwayat transaksi dalam bentuk tabel yang rapi dan responsif.

- **Fitur Pencarian & Filter Sekaligus**:
  ```javascript
  const transaksiTersaring = transactions.filter((item) => {
    const cocokJudul = item.title.toLowerCase().includes(search.toLowerCase());
    const cocokTipe = filterType === 'all' || item.type === filterType;
    return cocokJudul && cocokTipe;
  });
  ```
- **Looping Data**:
  - Menggunakan `.map((item) => <tr key={item.id}>...</tr>)` untuk merender setiap baris tabel.
- **Konfirmasi Hapus**:
  - Menggunakan `window.confirm("Hapus transaksi?")` bawaan browser sebelum menjalankan fungsi `onDelete`.

---

## 🛡 Panduan Kustomisasi: Bagian Mana yang Boleh Diganti dan Tidak?

Bagi Anda yang ingin bereksperimen, gunakan panduan lampu lalu lintas berikut:

### 🟢 1. Boleh Diganti Bebas (Aman untuk Latihan Pemula)

Bagian-bagian ini sangat aman untuk diubah tanpa khawatir merusak sistem:

1. **Nama & Teks Antarmuka**:
   - Ganti teks `"DompetPintar"` di `src/App.jsx` menjadi nama pilihan Anda.
   - Ganti judul, subtitle, atau pesan notifikasi.
2. **Warna & Tampilan (Tailwind CSS)**:
   - Ganti warna tema di class HTML. Contoh:
     - `bg-slate-950` bisa diganti menjadi `bg-neutral-900` atau `bg-gray-900`.
     - `text-emerald-400` bisa diganti menjadi `text-teal-400`, `text-green-500`, atau `text-blue-400`.
3. **Daftar Kategori di `src/api.js`**:
   - Tambahkan kategori baru pada array `KATEGORI_PENGELUARAN` atau `KATEGORI_PEMASUKAN`. Contoh:
     ```javascript
     export const KATEGORI_PENGELUARAN = [
       'Makanan & Minuman',
       'Transportasi',
       'Tagihan & Utilitas',
       'Belanja',
       'Cicilan & Hutang',   // <-- Kategori baru
       'Sedekah & Donasi',    // <-- Kategori baru
     ];
     ```
4. **Data Simulasi Awal (`DATA_AWAL` di `src/api.js`)**:
   - Anda bebas mengubah nominal, judul, atau tanggal pada array `DATA_AWAL` untuk menyesuaikan data contoh Anda sendiri.
5. **Warna Grafik di `src/components/FinanceCharts.jsx`**:
   - Ubah array warna `warnaKategori` untuk mengganti warna potongan donat pada grafik pengeluaran.

---

### 🟡 2. Boleh Diganti dengan Hati-Hati (Harus Paham Logikanya)

1. **Struktur Objek Transaksi**:
   - Objek transaksi saat ini memiliki properti: `{ id, title, amount, type, category, date }`.
   - Jika Anda ingin menambah kolom baru (misal: `notes` / catatan atau `paymentMethod` / metode bayar):
     - Anda **wajib** menambahkan inputnya di `TransactionForm.jsx`.
     - Anda **wajib** menambahkan kolomnya di `TransactionList.jsx`.
     - Anda **wajib** menyesuaikan fungsi simpan di `src/api.js`.
2. **Kunci Penyimpanan `STORAGE_KEY` di `src/api.js`**:
   - Jika Anda mengubah nilai `STORAGE_KEY`, data yang lama tidak akan terbaca dan aplikasi akan memuat data awal baru.

---

### 🔴 3. JANGAN Diganti Sembarangan (Bisa Menyebabkan Error)

Hindari mengubah bagian-bagian ini kecuali Anda sudah memahami konfigurasi tingkat lanjut:

1. **`vite.config.js`**:
   ```javascript
   export default defineConfig({
     plugins: [react(), tailwindcss()],
   })
   ```
   Jangan menghapus plugin `react()` atau `tailwindcss()`. Plugin ini memastikan React dan Tailwind CSS v4 berjalan dengan benar.
2. **Baris Pertama di `src/index.css`**:
   ```css
   @import "tailwindcss";
   ```
   Jangan hapus baris ini! Tailwind CSS v4 menggunakan syntax import ini untuk mengaktifkan seluruh class utilitas.
3. **`src/main.jsx` & `index.html`**:
   - Jangan menghapus `<div id="root"></div>` di `index.html`.
   - Jangan mengubah baris `createRoot(document.getElementById('root')).render(<App />)` di `src/main.jsx`.
4. **Modul Registrasi Chart.js**:
   - Di `src/components/FinanceCharts.jsx`, jangan menghapus baris `ChartJS.register(...)`. Jika modul seperti `CategoryScale` atau `BarElement` dihapus, Chart.js akan gagal merender dan menampilkan layar putih kosong (blank screen).

---

## 🔄 Cara Update & Menambah Fitur Baru

Jika Anda ingin mengembangkan aplikasi ini lebih lanjut, berikut contoh skenario praktis yang bisa dicoba:

### Skenario: Menambahkan Kolom "Catatan Tambahan" (Notes)

1. **Langkah 1**: Buka `src/components/TransactionForm.jsx`.
   - Tambahkan state: `const [notes, setNotes] = useState(editingTransaction ? editingTransaction.notes || '' : '');`
   - Tambahkan input `<textarea>` di bawah tanggal.
   - Sertakan `notes` di dalam objek saat memanggil `onSubmit({ title, amount, type, category, date, notes })`.
2. **Langkah 2**: Buka `src/api.js`.
   - Pada fungsi `createTransaction` dan `updateTransaction`, pastikan `notes: transaksiBaru.notes || ''` ikut disimpan.
3. **Langkah 3**: Buka `src/components/TransactionList.jsx`.
   - Tambahkan kolom `<th>Catatan</th>` pada header tabel.
   - Tampilkan `{item.notes || '-'}` pada baris `<td>`.

---

## 💡 Tips & Pemecahan Masalah (Troubleshooting)

### 1. Data Tidak Berubah Saat Diedit atau Tampilan Menjadi Kacau?
- Klik tombol **"Reset Data Demo"** di kanan atas dashboard. Ini akan mereset `localStorage` kembali ke data awal yang bersih.
- Atau buka Developer Tools di browser Anda (`F12`), pilih tab **Application** -> **Local Storage** -> klik kanan dan pilih **Clear**, lalu refresh browser.

### 2. Tampilan Tidak Memiliki Gaya / Teks Berantakan (CSS Tidak Jalan)?
- Pastikan di `src/index.css` terdapat baris `@import "tailwindcss";`.
- Pastikan `src/main.jsx` mengimpor file css: `import './index.css';`.
- Pastikan server Vite dijalankan ulang dengan `bun run dev`.

### 3. Grafik Tidak Muncul?
- Periksa konsol browser (`F12` -> tab **Console**).
- Pastikan ada minimal 1 transaksi pengeluaran agar grafik donat dapat menghitung persentase.

---

## 📜 Lisensi & Penutup

Proyek ini bersifat **Open Source** dan bebas digunakan, dipelajari, serta dimodifikasi oleh siapa saja. Dibuat dengan tujuan edukasi agar konsep dasar React dan web development modern dapat dipahami dengan mudah tanpa terbebani oleh konfigurasi yang rumit.

*Selamat belajar dan selamat berkoding! 🚀*
