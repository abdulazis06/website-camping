# Product Requirements Document (PRD) — EcoCamp Platform

## 1. Ringkasan Eksekutif & Visi Produk
* **Nama Produk:** EcoCamp
* **Tipe Bisnis:** *Single Vendor Direct Booking Platform* (Sistem Pemesanan Resmi untuk Pengelola EcoCamp)
* **Deskripsi Singkat:** Platform web pemesanan akomodasi alam bebas dan perlengkapan camping yang memudahkan pelanggan memesan kavling, glamping, maupun spot campervan tanpa ribet dengan konfirmasi instan.
* **Tujuan Utama:** 
  1. Memberikan transparansi ketersediaan slot akomodasi secara *real-time*.
  2. Menyederhanakan proses pemesanan tiket lahan, sewa perlengkapan (*add-ons*), dan pembayaran.
  3. Memudahkan tim internal (Admin EcoCamp) dalam memantau kuota harian, mengelola inventaris, dan mencatat transaksi.

---

## 2. Target Pengguna (User Personas)

### 🧑 A. Camper / Pelanggan (User)
* **Karakteristik:** Pecinta alam, keluarga, atau komunitas yang ingin berkemah dengan nyaman dan terencana.
* **Kebutuhan Utama:**
  * Melihat foto, fasilitas, dan detail tiap tipe akomodasi.
  * Memilih tanggal *check-in* & *check-out* dengan kalender interaktif yang menampilkan ketersediaan slot.
  * Menambah perlengkapan sewa (kayu bakar, kompor, tenda tambahan, dll.).
  * Mendapatkan bukti pemesanan/struk digital resmi untuk ditunjukkan saat *check-in*.
  * Memberikan ulasan dan rating setelah kunjungan.

### 👨‍💼 B. Pengelola / Administrator (Admin)
* **Karakteristik:** Manajemen operasional lapangan EcoCamp.
* **Kebutuhan Utama:**
  * Memantau ringkasan pendapatan, total pesanan, dan daftar tamu yang aktif.
  * Mengatur kuota kapasitas per spot agar tidak terjadi *overbooking*.
  * Menambah, mengedit, atau menonaktifkan spot akomodasi dan item sewa alat.
  * Mengelola pembatalan dan status pesanan pelanggan.

---

## 3. Tipe Layanan & Akomodasi (Product Catalog)

1. **Kavling Tanah / Pitch Tenda (Standard Ground):**
   * Lahan kosong berumput/tanah padat untuk pengunjung yang membawa tenda sendiri.
2. **Glamping (Glamour Camping):**
   * Tenda kubah/safari eksklusif siap huni dengan fasilitas kasur empuk, listrik, dan lampu hias.
3. **Campervan Spot:**
   * Area parkir khusus dengan akses listrik dan sumber air untuk kendaraan berkemah.
4. **Add-on Gear Rental (Penyewaan Alat Tambahan):**
   * Matras, sleeping bag, kompor portable & gas, lampu tenda, paket kayu bakar, kursi lipat, dll.

---

## 4. Fitur Utama & Spesifikasi Fungsional (Core Features)

### 🏕️ 4.1. Katalog & Pencarian Akomodasi
* Menampilkan daftar semua spot camping beserta kategori (*Pitch*, *Glamping*, *Campervan*).
* Filter kategori dan sorting harga.
* Tag fasilitas: Akses Air Bersih, Listrik 220V, Toilet Bersih, View Pegunungan, Ramah Anak.

### 📅 4.2. Kalender Interaktif & Manajemen Kuota Slot
* **Kapasitas Kuota per Spot:** Setiap spot memiliki batas maksimal unit per malam (misal: 10 kavling).
* **Validasi Real-Time:** Kalender otomatis menghitung sisa slot per tanggal. Jika kuota 0, tanggal dinonaktifkan (*Sold Out*).
* **Pencegahan Overbooking:** Tidak bisa memilih rentang tanggal jika ada salah satu malam di antaranya yang sudah penuh.

### 🎒 4.3. Pemesanan & Sewa Perlengkapan (Add-on Gear Rental)
* Form pemesanan terintegrasi di halaman detail:
  * Pemilihan durasi malam (*Check-in* & *Check-out*).
  * Opsi checklist + jumlah (*quantity counter*) untuk sewa perlengkapan tambahan.
  * Kalkulasi total otomatis (*Harga Spot × Malam + Total Biaya Alat*).

### 💳 4.4. Pembayaran & Konfirmasi Instan
* Pilihan metode simulasi pembayaran:
  * QRIS (Scan otomatis)
  * Transfer Bank (BCA, BRI, Mandiri)
  * E-Wallet (GoPay, OVO, DANA)
* **Instant Confirmation:** Status pesanan langsung berubah menjadi `Confirmed` setelah pembayaran berhasil.
* Menghasilkan **Struk Digital (Receipt)** unik dengan QR/Kode Booking (misal: `#ECOCAMP-8921`) yang bisa dicetak (*Print Receipt*).

### 📊 4.5. Dashboard Pelanggan & Ulasan
* Riwayat pesanan aktif dan masa lalu.
* Fitur pembatalan pesanan sesuai kebijakan.
* Form ulasan & rating bintang (1–5) beserta testimoni setelah status pesanan selesai (*Completed*).

### 🛠️ 4.6. Panel Manajemen Admin
* **Statistik Cepat:** Total Pendapatan, Okupansi Hari Ini, Total Booking Aktif.
* **Manajemen Spot:** Tambah, ubah deskripsi/harga, dan tentukan kuota harian.
* **Manajemen Transaksi:** Lihat jadwal kedatangan tamu, konfirmasi pembatalan (*Refund/Cancel*).

---

## 5. Alur Pengguna (User Flow)

```
[ Beranda / Katalog ] 
         │
         ▼
[ Detail Spot Akomodasi ]
         │ ───> (Pilih Tanggal di Kalender Kuota)
         │ ───> (Pilih Add-on Alat Camping)
         ▼
[ Halaman Pembayaran (Payment) ]
         │ ───> (Pilih Metode Pembayaran & Konfirmasi)
         ▼
[ Struk Resmi (Receipt) ] ───> [ Dashboard User (Cek Jadwal & Review) ]
```

---

## 6. Struktur Skema Data (Data Model - LocalStorage)

### 🗄️ A. `campsites` (Data Spot Camping)
```json
{
  "id": 1,
  "title": "Ranca Upas Highland Camp",
  "category": "pitch", // pitch | glamping | campervan
  "location": "Ciwidey, Bandung",
  "price": 150000,
  "capacityPerDay": 10,
  "image": "https://...",
  "desc": "Kawasan camping sejuk...",
  "facilities": ["Toilet", "Listrik", "Sumber Air", "Penangkaran Rusa"],
  "rating": 4.8,
  "reviewsCount": 12
}
```

### 🗄️ B. `gear_rentals` (Katalog Sewa Alat)
```json
{
  "id": "gear-1",
  "name": "Paket Kayu Bakar + Korek",
  "price": 35000,
  "unit": "ikat"
}
```

### 🗄️ C. `bookings` (Transaksi Pemesanan)
```json
{
  "id": 1728123456789,
  "bookingCode": "ECO-98214",
  "userId": 1,
  "userName": "Budi Santoso",
  "campsiteId": 1,
  "campsite": "Ranca Upas Highland Camp",
  "checkIn": "2026-10-10",
  "checkOut": "2026-10-12",
  "nights": 2,
  "addOns": [
    { "gearId": "gear-1", "name": "Paket Kayu Bakar", "qty": 2, "price": 35000 }
  ],
  "subtotalCampsite": 300000,
  "subtotalAddOns": 70000,
  "adminFee": 5000,
  "total": 375000,
  "paymentMethod": "qris",
  "status": "Confirmed", // Confirmed | Canceled | Completed
  "paidAt": "2026-10-05T10:00:00.000Z",
  "review": {
    "rating": 5,
    "comment": "Tempatnya sangat bersih dan udaranya segar!"
  }
}
```

---

## 7. Rencana Tahapan Eksekusi (Implementation Roadmap)

* [x] **Tahap 1: Fondasi & Refactoring Dasar** (Selesai — standardisasi utilitas, format IDR, & DRY script).
* [ ] **Tahap 2: Implementasi Katalog Akomodasi & Data Sewa Alat** (Update `app.js` dengan data kategori & *gear rentals*).
* [ ] **Tahap 3: Penyempurnaan Booking & Add-ons di Detail** (Kalkulasi kuota per tanggal & form pemilihan sewa alat).
* [ ] **Tahap 4: Update Alur Pembayaran & Struk Lengkap** (Rincian *add-ons* tampil di *payment* dan *receipt*).
* [ ] **Tahap 5: Fitur Rating/Review & Pembatalan di Dashboard User**.
* [ ] **Tahap 6: Admin Kuota & Transaksi di Dashboard Admin**.
