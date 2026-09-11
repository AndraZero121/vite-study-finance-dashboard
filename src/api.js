/**
 * ==============================================================================
 * DUMMY REST API (UNTUK PEMBELAJARAN PEMULA)
 * ==============================================================================
 * File ini bertindak seolah-olah sebagai server backend (REST API nyata).
 * 
 * Mengapa kita menggunakan file ini?
 * - Dalam aplikasi nyata, data dikirim ke database (MySQL, PostgreSQL, MongoDB).
 * - Untuk pembelajaran frontend tanpa perlu ribet menginstal database, kita
 *   menggunakan 'localStorage' browser sebagai tempat penyimpanan data.
 * - Menggunakan fungsi 'async/await' dan Promise dengan jeda buatan (setTimeout)
 *   agar terasa seperti berkomunikasi dengan server nyata melalui jaringan internet.
 * ==============================================================================
 */

// 🟡 HATI-HATI JIKA MENGUBAH:
// STORAGE_KEY adalah nama 'kunci' unik tempat data disimpan di browser Anda.
// Jika diubah, data lama di browser tidak terbaca dan data awal baru akan dimuat.
const STORAGE_KEY = 'belajar_keuangan_transaksi';

/**
 * 🟢 BOLEH DIGANTI/DITAMBAH:
 * Daftar pilihan kategori pengeluaran yang muncul di dropdown form input.
 * Anda bebas menambah kategori baru (misal: 'Sedekah', 'Cicilan', 'Liburan').
 */
export const KATEGORI_PENGELUARAN = [
  'Makanan & Minuman',
  'Transportasi',
  'Tagihan & Utilitas',
  'Belanja',
  'Hiburan',
  'Kesehatan',
  'Pendidikan',
  'Lain-lain',
];

/**
 * 🟢 BOLEH DIGANTI/DITAMBAH:
 * Daftar pilihan kategori pemasukan yang muncul di dropdown form input.
 */
export const KATEGORI_PEMASUKAN = [
  'Gaji Pokok',
  'Freelance & Proyek',
  'Investasi & Dividen',
  'Bonus & Hadiah',
  'Lain-lain',
];

/**
 * 🟢 BOLEH DIGANTI:
 * Data awal (Seed Data) yang akan otomatis dimuat saat pertama kali membuka web.
 * Anda bebas mengganti judul, nominal (amount), atau tanggalnya.
 * Format data transaksi:
 * - id       : Angka/string unik sebagai identitas transaksi
 * - title    : Nama/judul pengeluaran atau pemasukan
 * - amount   : Nominal angka (Rupiah) tanpa titik atau koma
 * - type     : 'income' (pemasukan) atau 'expense' (pengeluaran)
 * - category : Nama kategori yang sesuai
 * - date     : Tanggal transaksi dengan format YYYY-MM-DD
 */
const DATA_AWAL = [
  {
    id: 1,
    title: 'Gaji Pokok Bulanan',
    amount: 12000000,
    type: 'income',
    category: 'Gaji Pokok',
    date: '2026-09-01',
  },
  {
    id: 2,
    title: 'Sewa Kost & Listrik',
    amount: 2500000,
    type: 'expense',
    category: 'Tagihan & Utilitas',
    date: '2026-09-02',
  },
  {
    id: 3,
    title: 'Belanja Mingguan',
    amount: 650000,
    type: 'expense',
    category: 'Belanja',
    date: '2026-09-03',
  },
  {
    id: 4,
    title: 'Proyek Desain Web',
    amount: 3500000,
    type: 'income',
    category: 'Freelance & Proyek',
    date: '2026-09-04',
  },
  {
    id: 5,
    title: 'Makan & Kopi',
    amount: 180000,
    type: 'expense',
    category: 'Makanan & Minuman',
    date: '2026-09-05',
  },
  {
    id: 6,
    title: 'Bensin & Transport',
    amount: 200000,
    type: 'expense',
    category: 'Transportasi',
    date: '2026-09-06',
  },
];

/**
 * FUNGSI HELPER 1: formatRupiah
 * Mengubah angka mentah (contoh: 50000) menjadi format mata uang Rupiah ("Rp 50.000").
 * Menggunakan fitur bawaan JavaScript: Intl.NumberFormat
 * 
 * @param {number} angka - Nilai nominal yang akan diformat
 * @returns {string} String berformat Rupiah
 */
export function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0, // Tidak menampilkan desimal perak (,00)
  }).format(angka || 0);
}

/**
 * FUNGSI HELPER 2: jedaJaringan
 * Memberikan jeda waktu buatan selama 200 milidetik menggunakan Promise dan setTimeout.
 * Ini mensimulasikan latensi (waktu tunggu) jaringan seperti koneksi internet asli.
 */
const jedaJaringan = () => new Promise((resolve) => setTimeout(resolve, 200));

/**
 * FUNGSI HELPER 3: ambilDataLokal
 * Membaca data dari localStorage browser.
 * - localStorage.getItem(STORAGE_KEY) : Mengambil data string teks dari memori browser.
 * - JSON.parse(data)                  : Mengubah teks JSON kembali menjadi array JavaScript.
 * - Jika data masih kosong, fungsi ini otomatis menyimpan DATA_AWAL ke localStorage.
 */
function ambilDataLokal() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DATA_AWAL));
    return DATA_AWAL;
  }
  return JSON.parse(data);
}

/**
 * FUNGSI HELPER 4: simpanDataLokal
 * Menyimpan array transaksi JavaScript ke dalam localStorage browser.
 * - JSON.stringify(data) : Mengubah array/objek menjadi teks JSON agar bisa disimpan di browser.
 */
function simpanDataLokal(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/**
 * ==============================================================================
 * OBJECT 'api' - FUNGSI CRUD LENGKAP
 * ==============================================================================
 * CRUD singkatan dari:
 * - C (Create) : Membuat / Menambah data baru
 * - R (Read)   : Membaca / Mengambil data
 * - U (Update) : Memperbarui / Mengedit data yang ada
 * - D (Delete) : Menghapus data
 * ==============================================================================
 */
export const api = {
  /**
   * 1. READ (GET): Mengambil seluruh data transaksi
   * Dipanggil saat web pertama kali dibuka atau setelah data berubah.
   */
  async getTransactions() {
    await jedaJaringan(); // Tunggu sejenak simulasi loading jaringan
    return ambilDataLokal(); // Kembalikan array transaksi
  },

  /**
   * 2. CREATE (POST): Menambahkan satu transaksi baru
   * @param {Object} transaksiBaru - Objek transaksi yang dikirim dari form input
   */
  async createTransaction(transaksiBaru) {
    await jedaJaringan();
    const daftar = ambilDataLokal(); // Ambil data lama

    // Buat objek transaksi baru
    const item = {
      id: Date.now(), // Date.now() menghasilkan angka milidetik saat ini sebagai ID unik
      title: transaksiBaru.title,
      amount: Number(transaksiBaru.amount), // Pastikan berupa tipe angka (Number)
      type: transaksiBaru.type, // 'income' atau 'expense'
      category: transaksiBaru.category,
      date: transaksiBaru.date,
    };

    // Gabungkan item baru di posisi paling atas: [itemBaru, ...dataLama]
    const daftarBaru = [item, ...daftar];
    simpanDataLokal(daftarBaru); // Simpan kembali ke localStorage
    return item; // Kembalikan data transaksi yang baru dibuat
  },

  /**
   * 3. UPDATE (PUT): Memperbarui transaksi yang sudah ada berdasarkan ID
   * @param {number|string} id - ID transaksi yang akan diedit
   * @param {Object} dataUpdate - Nilai-nilai baru yang ingin diubah
   */
  async updateTransaction(id, dataUpdate) {
    await jedaJaringan();
    const daftar = ambilDataLokal();

    // Cari posisi transaksi yang memiliki ID yang cocok
    const index = daftar.findIndex((item) => item.id === id);
    if (index === -1) throw new Error('Transaksi tidak ditemukan');

    // Perbarui nilai transaksi pada indeks tersebut
    daftar[index] = {
      ...daftar[index], // Salin nilai lama
      title: dataUpdate.title,
      amount: Number(dataUpdate.amount),
      type: dataUpdate.type,
      category: dataUpdate.category,
      date: dataUpdate.date,
    };

    simpanDataLokal(daftar); // Simpan perubahan ke localStorage
    return daftar[index]; // Kembalikan data yang sudah diperbarui
  },

  /**
   * 4. DELETE (DELETE): Menghapus transaksi berdasarkan ID
   * @param {number|string} id - ID transaksi yang ingin dihapus
   */
  async deleteTransaction(id) {
    await jedaJaringan();
    const daftar = ambilDataLokal();

    // Gunakan .filter() untuk membuang item dengan ID yang ingin dihapus
    const daftarBaru = daftar.filter((item) => item.id !== id);
    simpanDataLokal(daftarBaru); // Simpan hasil saringan ke localStorage
    return true; // Beri tahu bahwa proses hapus berhasil
  },

  /**
   * 5. RESET: Mengembalikan database browser ke kondisi awal
   * Sangat berguna jika Anda ingin menghapus eksperimen dan mulai dari data bersih.
   */
  async resetData() {
    await jedaJaringan();
    simpanDataLokal(DATA_AWAL);
    return DATA_AWAL;
  },
};
