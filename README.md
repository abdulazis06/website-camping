# EcoCamp — Reservasi Lahan Camping & Glamping Pulau Jawa

Platform web pemesanan lahan perkemahan (**Kavling Tenda / Pitch**), **Glamping**, dan **Campervan Spot** di seluruh provinsi di Pulau Jawa. Dibangun dengan HTML5, Tailwind CSS, Vanilla JavaScript, serta antarmuka *frosted glass* dengan navigasi sidebar interaktif.

---

## Preview Tampilan

### Beranda & Navigasi Glassmorphism
![Beranda EcoCamp](docs/preview-home.png)

### Katalog Lokasi Camping (Filter Provinsi, Kota & Tipe)
![Katalog Lokasi EcoCamp](docs/preview-catalog.png)

### Detail Spot, Kalender Kuota Real-Time & Add-on Alat
![Detail & Booking EcoCamp](docs/preview-detail.png)

### Portal Mitra Owner (Pendapatan, Okupansi & Check-in)
![Dashboard Mitra Owner](docs/preview-owner.png)

---

## Fitur Utama

- **Katalog 83+ Lokasi Pulau Jawa** (`campsites-data.js`): Filter berdasarkan **Provinsi**, **Kota/Kabupaten**, **Tipe Akomodasi** (*Kavling Tenda*, *Glamping*, *Campervan*), pencarian kata kunci, dan pengurutan harga/rating.
- **Kalender Kuota Real-Time & Sewa Alat (`detail.html`)**: Validasi sisa slot per tanggal secara langsung untuk mencegah *overbooking*, lengkap dengan pilihan *add-on* perlengkapan camping dan sistem ulasan/diskusi lokasi.
- **Alur Pembayaran & Struk Digital (`payment.html` & `receipt.html`)**: Simulasi pembayaran (QRIS, Virtual Account Bank, E-Wallet) dengan konfirmasi instan dan struk digital berkode booking (`ECO-xxxxx`) siap cetak.
- **Sidebar Frosted Glass Interaktif (`sidebar.js` & `sidebar-boot.js`)**: Mode *expand/collapse*, indikator menu aktif bergeser (*sliding pill*), menu kontekstual sesuai role, dan pencarian cepat `Ctrl+K` / `⌘K`.
- **Multi-Role Demo & Portal Terpisah (`login.html`, `profile.html`)**:
  - **Camper (`user-dashboard.html`)**: Pantau pesanan aktif, riwayat selesai/batal, buka struk, dan beri ulasan.
  - **Mitra Owner (`owner-dashboard.html`)**: Ajukan spot baru, pantau pendapatan bersih & okupansi harian, serta verifikasi check-in tamu.
  - **Admin Platform (`admin-dashboard.html`)**: Kurasi pengajuan spot mitra, kelola katalog, dan monitoring transaksi & fee platform.

---

## Struktur Proyek

```text
website-camping/
├── index.html              # Halaman beranda & spot terfavorit
├── campsites.html          # Katalog & filter lokasi Pulau Jawa
├── detail.html             # Detail lokasi, kalender kuota, sewa alat & ulasan
├── payment.html            # Ringkasan pesanan & simulasi pembayaran
├── receipt.html            # Struk pemesanan digital (print-ready)
├── login.html              # Autentikasi & akses demo instan 3 role
├── profile.html            # Profil pengguna & ringkasan aktivitas
├── user-dashboard.html     # Dashboard Camper
├── owner-dashboard.html    # Dashboard Mitra Owner
├── admin-dashboard.html    # Panel Super Admin
├── app.js                  # State management (LocalStorage) & utilitas global
├── campsites-data.js       # Dataset lokasi camping Pulau Jawa
├── sidebar-boot.js         # Pre-paint boot agar bebas FOUC saat pindah halaman
├── sidebar.js              # Komponen frosted glass sidebar & modal pencarian ⌘K
├── theme.css               # Design tokens & styling frosted glass
└── docs/                   # Screenshot preview untuk README
```

---

## Cara Menjalankan Secara Lokal

1. Clone repository ini:
   ```bash
   git clone https://github.com/abdulazis06/website-camping.git
   cd website-camping
   ```
2. Jalankan server statis lokal (disarankan agar `localStorage` sinkron sempurna di semua browser):
   ```bash
   python -m http.server 8000
   ```
   Lalu buka `http://localhost:8000/index.html` di browser (atau gunakan ekstensi **Live Server** di VS Code).

---

## Akun Demo Instan

Di halaman [login.html](login.html), tersedia 3 tombol akses demo 1-klik:
- **Demo Camper**: `user@ecocamp.com`
- **Demo Owner**: `owner@ecocamp.com`
- **Demo Admin**: `admin@ecocamp.com`
