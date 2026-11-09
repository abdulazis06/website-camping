// app.js - Shared state, initial mock data, and global utilities for EcoCamp

const DEFAULT_CAMPSITES = [
    {
        id: 1,
        title: "Ranca Upas Highland Camp",
        category: "pitch",
        location: "Ciwidey, Bandung",
        price: 150000,
        capacityPerDay: 8,
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
        desc: "Kawasan camping sejuk dikelilingi hutan cemara dan penangkaran rusa alami. Cocok untuk tenda keluarga.",
        facilities: ["Toilet Bersih", "Listrik 220V", "Akses Air Bersih", "Penangkaran Rusa", "Api Unggun"],
        rating: 4.8,
        reviewsCount: 24
    },
    {
        id: 2,
        title: "Segara Anak Rinjani Camp",
        category: "pitch",
        location: "Sembalun, Lombok",
        price: 350000,
        capacityPerDay: 5,
        image: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80",
        desc: "Pemandangan spektakuler menghadap Danau Segara Anak di atas awan. Titik terbaik menikmati sunrise.",
        facilities: ["View Kaldera", "Spot Fotografi", "Pemandu Tersedia", "Area Api Unggun"],
        rating: 4.9,
        reviewsCount: 18
    },
    {
        id: 3,
        title: "Pine Forest Lembang Glamping",
        category: "glamping",
        location: "Lembang, Bandung Barat",
        price: 650000,
        capacityPerDay: 6,
        image: "https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=800&q=80",
        desc: "Glamping mewah berkapasitas kasur empuk di bawah naungan pohon pinus tinggi dengan udara super sejuk.",
        facilities: ["Kasur Springbed", "Listrik & Colokan", "Water Heater", "Sarapan Termasuk", "WiFi Area"],
        rating: 4.9,
        reviewsCount: 32
    },
    {
        id: 4,
        title: "Bobocabin Cikole Forest Sanctuary",
        category: "glamping",
        location: "Cikole, Lembang",
        price: 750000,
        capacityPerDay: 4,
        image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80",
        desc: "Kabin glamping modern dengan teknologi smart window, view langsung ke rimbunnya hutan pinus berkabut.",
        facilities: ["Smart Window", "Kasur King Size", "Kamar Mandi Dalam", "Water Heater", "Colokan & Port USB"],
        rating: 4.9,
        reviewsCount: 45
    },
    {
        id: 5,
        title: "Sari Ater Campervan Park",
        category: "campervan",
        location: "Subang, Jawa Barat",
        price: 300000,
        capacityPerDay: 6,
        image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80",
        desc: "Area parkir kavling khusus campervan dengan hookup listrik 220V, saluran air bersih, dan akses kolam air panas.",
        facilities: ["Hookup Listrik 220V", "Saluran Air Bersih", "Akses Pemandian Air Panas", "Keamanan 24 Jam", "Drainase Limbah"],
        rating: 4.7,
        reviewsCount: 16
    },
    {
        id: 6,
        title: "Batur Caldera Van Site",
        category: "campervan",
        location: "Kintamani, Bali",
        price: 450000,
        capacityPerDay: 5,
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
        desc: "Spot campervan eksklusif di bibir kaldera Gunung Batur dengan pemandangan danau dan lautan awan menakjubkan.",
        facilities: ["Panorama Gunung Batur", "Listrik 220V", "Toilet Khusus Camper", "Spot Barbeque", "Cafe Terdekat"],
        rating: 4.8,
        reviewsCount: 21
    }
];

const DEFAULT_GEAR_RENTALS = [
    {
        id: "gear-1",
        name: "Paket Kayu Bakar + Korek Api",
        price: 35000,
        unit: "ikat",
        pricingType: "flat",
        icon: "🪵",
        desc: "Kayu akasia kering pilihan siap bakar untuk api unggun hangat di malam hari."
    },
    {
        id: "gear-2",
        name: "Kompor Portable + Gas Hi-Cook",
        price: 40000,
        unit: "set/malam",
        pricingType: "per_night",
        icon: "🔥",
        desc: "Kompor 1 tungku siap pakai beserta 1 tabung gas baru untuk memasak praktis."
    },
    {
        id: "gear-3",
        name: "Sleeping Bag Polar Tebal",
        price: 25000,
        unit: "buah/malam",
        pricingType: "per_night",
        icon: "🛌",
        desc: "Lapisan polar lembut dan tebal yang mampu menahan suhu dingin hingga 8°C."
    },
    {
        id: "gear-4",
        name: "Matras Angin Otomatis (Air Bed)",
        price: 35000,
        unit: "buah/malam",
        pricingType: "per_night",
        icon: "⛺",
        desc: "Matras angin tebal empuk yang memproteksi tubuh dari kelembaban tanah."
    },
    {
        id: "gear-5",
        name: "Lampu Tenda LED Rechargeable",
        price: 20000,
        unit: "buah/malam",
        pricingType: "per_night",
        icon: "💡",
        desc: "Penerangan 3 mode pencahayaan tahan hingga 12 jam nonstop."
    },
    {
        id: "gear-6",
        name: "Set Meja & 2 Kursi Lipat",
        price: 50000,
        unit: "set/malam",
        pricingType: "per_night",
        icon: "🪑",
        desc: "Set kursi dan meja lipat ergonomis untuk bersantai dan seduh kopi di luar tenda."
    },
    {
        id: "gear-7",
        name: "Peralatan Masak Camping (Nesting)",
        price: 30000,
        unit: "set/malam",
        pricingType: "per_night",
        icon: "🍳",
        desc: "Panci dan wajan aluminium anti lengket lengkap dengan mangkok kecil dan spatula."
    }
];

// Inisialisasi LocalStorage dengan data default yang aman
function initStorage() {
    try {
        const storedCampsites = localStorage.getItem('campsites');
        if (!storedCampsites) {
            localStorage.setItem('campsites', JSON.stringify(DEFAULT_CAMPSITES));
        } else {
            // Migrasi data jika struktur lama belum memiliki properti baru
            const parsed = JSON.parse(storedCampsites);
            if (!Array.isArray(parsed) || parsed.length < 4 || !parsed[0].category) {
                localStorage.setItem('campsites', JSON.stringify(DEFAULT_CAMPSITES));
            }
        }

        if (!localStorage.getItem('gear_rentals')) {
            localStorage.setItem('gear_rentals', JSON.stringify(DEFAULT_GEAR_RENTALS));
        }

        if (!localStorage.getItem('bookings')) {
            localStorage.setItem('bookings', JSON.stringify([
                {
                    id: 1728123456789,
                    bookingCode: "ECO-89210",
                    userId: 1,
                    userName: "Budi Santoso",
                    campsiteId: 1,
                    campsite: "Ranca Upas Highland Camp",
                    location: "Ciwidey, Bandung",
                    checkIn: "2026-10-10",
                    checkOut: "2026-10-12",
                    nights: 2,
                    pricePerNight: 150000,
                    addOns: [
                        { id: "gear-1", name: "Paket Kayu Bakar + Korek Api", price: 35000, qty: 2, unit: "ikat", pricingType: "flat", subtotal: 70000 }
                    ],
                    subtotalCampsite: 300000,
                    subtotalAddOns: 70000,
                    adminFee: 5000,
                    total: 375000,
                    paymentMethod: "qris",
                    status: "Confirmed",
                    paidAt: "2026-10-05T08:30:00.000Z"
                }
            ]));
        }

        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([
                { id: 1, name: "Budi Santoso", email: "user@ecocamp.com", role: "user" },
                { id: 2, name: "Admin Eksekutif", email: "admin@ecocamp.com", role: "admin" }
            ]));
        }

        if (!localStorage.getItem('currentUser')) {
            localStorage.setItem('currentUser', JSON.stringify(null));
        }
    } catch (error) {
        console.error("Gagal menginisialisasi localStorage:", error);
    }
}

// Mendapatkan user yang sedang aktif
function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem('currentUser'));
    } catch (e) {
        return null;
    }
}

// Proteksi halaman berdasarkan role
function requireAuth(roleRequired = null) {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return null;
    }
    if (roleRequired && user.role !== roleRequired) {
        alert('Akses ditolak! Anda tidak memiliki izin untuk halaman ini.');
        window.location.href = 'index.html';
        return null;
    }
    return user;
}

// Format mata uang Rupiah
function formatIDR(amount) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount || 0);
}

// Helper badge kategori
function getCategoryBadge(category) {
    switch (category) {
        case 'glamping':
            return `<span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/30">✨ Glamping Mewah</span>`;
        case 'campervan':
            return `<span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">🚐 Campervan Spot</span>`;
        case 'pitch':
        default:
            return `<span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">🏕️ Kavling Tenda</span>`;
    }
}

// Hitung sisa kuota kapasitas per tanggal
function getRemainingSlots(campsiteId, dateStr) {
    try {
        const campsites = JSON.parse(localStorage.getItem('campsites')) || [];
        const camp = campsites.find(c => c.id === campsiteId);
        if (!camp) return 0;

        const maxCap = camp.capacityPerDay || 8;
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];

        const targetTime = new Date(dateStr).getTime();

        const booked = bookings.filter(b => {
            if (b.campsiteId !== campsiteId) return false;
            if (b.status === 'Canceled') return false;

            const checkInTime = new Date(b.checkIn).getTime();
            const checkOutTime = new Date(b.checkOut).getTime();

            // Tanggal camping aktif dari checkIn sampai sebelum checkOut (hari malam)
            return targetTime >= checkInTime && targetTime < checkOutTime;
        }).length;

        return Math.max(0, maxCap - booked);
    } catch (e) {
        return 8;
    }
}

// Fungsi Logout Global
function logoutUser() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Jalankan inisialisasi penyimpanan saat script dimuat
initStorage();
