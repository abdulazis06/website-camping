// app.js - Shared state, auth/profile helpers, booking lifecycle, SVG line icons, and utilities for EcoCamp
// Note: DEFAULT_CAMPSITES & CAMPSITES_DATA_VERSION are loaded from campsites-data.js

const FALLBACK_CAMPSITES = typeof DEFAULT_CAMPSITES !== 'undefined' ? DEFAULT_CAMPSITES : [];
const DATA_VER = typeof CAMPSITES_DATA_VERSION !== 'undefined' ? CAMPSITES_DATA_VERSION : 'java-real-v1';

const DEFAULT_GEAR_RENTALS = [
    {
        id: "gear-1",
        name: "Paket Kayu Bakar + Korek Api",
        price: 35000,
        unit: "ikat",
        pricingType: "flat",
        icon: "wood",
        desc: "Kayu akasia kering siap bakar untuk api unggun malam hari."
    },
    {
        id: "gear-2",
        name: "Kompor Portable + Gas Hi-Cook",
        price: 40000,
        unit: "set/malam",
        pricingType: "per_night",
        icon: "flame",
        desc: "Kompor 1 tungku siap pakai beserta 1 tabung gas baru."
    },
    {
        id: "gear-3",
        name: "Sleeping Bag Polar Tebal",
        price: 25000,
        unit: "buah/malam",
        pricingType: "per_night",
        icon: "moon",
        desc: "Lapisan polar tebal yang menahan suhu dingin hingga 8°C."
    },
    {
        id: "gear-4",
        name: "Matras Angin Otomatis (Air Bed)",
        price: 35000,
        unit: "buah/malam",
        pricingType: "per_night",
        icon: "tent",
        desc: "Matras angin tebal untuk isolasi dari kelembaban tanah."
    },
    {
        id: "gear-5",
        name: "Lampu Tenda LED Rechargeable",
        price: 20000,
        unit: "buah/malam",
        pricingType: "per_night",
        icon: "lamp",
        desc: "Penerangan 3 mode pencahayaan tahan hingga 12 jam."
    },
    {
        id: "gear-6",
        name: "Set Meja & 2 Kursi Lipat",
        price: 50000,
        unit: "set/malam",
        pricingType: "per_night",
        icon: "chair",
        desc: "Set kursi dan meja lipat ergonomis untuk area luar tenda."
    },
    {
        id: "gear-7",
        name: "Peralatan Masak Camping (Nesting)",
        price: 30000,
        unit: "set/malam",
        pricingType: "per_night",
        icon: "cook",
        desc: "Panci dan wajan aluminium anti lengket lengkap dengan mangkok dan spatula."
    }
];

function toLocalISODate(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function addDaysISO(baseDate, days) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + days);
    return toLocalISODate(d);
}

// Line icon helper (16px/18px, stroke 1.5, inherits currentColor)
function getIconSvg(name, size = 18) {
    const paths = {
        tent: '<path d="M3 20h18L12 4 3 20z"/><path d="M12 4v16"/><path d="M9.5 20L12 15l2.5 5"/>',
        wood: '<path d="M4 17l8-10 8 10"/><path d="M7 20h10"/><path d="M12 7v13"/>',
        flame: '<path d="M12 3q1 4 4 6.5t3 5.5a7 7 0 1 1-14 0 5 5 0 0 1 1.5-3.5 5 5 0 0 0 1.5 2.5Q9 9 12 3z"/>',
        moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
        lamp: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
        chair: '<path d="M6 12h12"/><path d="M6 20V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13"/><path d="M6 16h12"/>',
        cook: '<path d="M4 11h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1z"/><path d="M8 7V5"/><path d="M12 7V4"/><path d="M16 7V5"/>',
        pack: '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 14h8"/>',
        glamping: '<path d="M12 3l1.9 4.2L18 9l-4.1 1.8L12 15l-1.9-4.2L6 9l4.1-1.8L12 3z"/><path d="M5 19h14"/>',
        campervan: '<path d="M3 16V9a3 3 0 0 1 3-3h9l4 4v6h-2"/><path d="M7 16h8"/><circle cx="6.5" cy="16.5" r="2"/><circle cx="15.5" cy="16.5" r="2"/><path d="M8 10h4v3H8z"/>',
        card: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
        shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
        printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
        receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/>',
        alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
        search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
        user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
        star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
        reply: '<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',
        trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>'
    };
    const key = paths[name] ? name : 'pack';
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[key]}</svg>`;
}

// Inisialisasi LocalStorage dengan data default yang aman
function initStorage() {
    try {
        const storedVersion = localStorage.getItem('campsites_version');
        const rawCampsites = localStorage.getItem('campsites');
        let hydratedCampsites = null;
        if (!rawCampsites || storedVersion !== DATA_VER) {
            hydratedCampsites = JSON.parse(JSON.stringify(FALLBACK_CAMPSITES));
        } else {
            const parsed = JSON.parse(rawCampsites);
            if (!Array.isArray(parsed) || parsed.length === 0 || !parsed[0].province) {
                hydratedCampsites = JSON.parse(JSON.stringify(FALLBACK_CAMPSITES));
            } else {
                hydratedCampsites = parsed;
            }
        }

        // Hydrate multi-vendor ownership & approval fields cleanly without overwriting existing edits
        let campChanged = (!rawCampsites || storedVersion !== DATA_VER);
        const westProvinces = new Set(['Banten', 'DKI Jakarta', 'Jawa Barat']);
        hydratedCampsites.forEach(c => {
            if (!c.ownerId) {
                const isWest = westProvinces.has(c.province);
                c.ownerId = isWest ? 3 : 4;
                c.ownerName = isWest ? 'Pengelola Priangan Camp' : 'Pengelola Bromo & Ijen';
                campChanged = true;
            }
            if (!c.approvalStatus) {
                c.approvalStatus = 'approved';
                campChanged = true;
            }
            if (c.isOpen === undefined) {
                c.isOpen = true;
                campChanged = true;
            }
        });
        if (campChanged) {
            localStorage.setItem('campsites', JSON.stringify(hydratedCampsites));
            localStorage.setItem('campsites_version', DATA_VER);
        }

        const storedGear = localStorage.getItem('gear_rentals');
        if (!storedGear) {
            localStorage.setItem('gear_rentals', JSON.stringify(DEFAULT_GEAR_RENTALS));
        } else {
            const parsedGear = JSON.parse(storedGear);
            if (Array.isArray(parsedGear)) {
                const iconMap = {
                    '🪵': 'wood',
                    '🔥': 'flame',
                    '🛌': 'moon',
                    '⛺': 'tent',
                    '💡': 'lamp',
                    '🪑': 'chair',
                    '🍳': 'cook'
                };
                let changed = false;
                parsedGear.forEach(item => {
                    if (iconMap[item.icon]) {
                        item.icon = iconMap[item.icon];
                        changed = true;
                    }
                });
                if (changed) {
                    localStorage.setItem('gear_rentals', JSON.stringify(parsedGear));
                }
            }
        }

        const now = new Date();
        const upcomingIn = addDaysISO(now, 3);
        const upcomingOut = addDaysISO(now, 5);

        if (!localStorage.getItem('bookings')) {
            localStorage.setItem('bookings', JSON.stringify([
                {
                    id: 1728123456790,
                    bookingCode: "ECO-90412",
                    userId: 1,
                    userName: "Budi Santoso",
                    campsiteId: 8,
                    campsite: "Terminal Wisata Grafika Cikole",
                    location: "Cikole, Lembang, Kab. Bandung Barat",
                    checkIn: upcomingIn,
                    checkOut: upcomingOut,
                    nights: 2,
                    pricePerNight: 480000,
                    addOns: [
                        { id: "gear-5", name: "Lampu Tenda LED Rechargeable", price: 20000, qty: 1, unit: "buah/malam", pricingType: "per_night", subtotal: 40000 }
                    ],
                    subtotalCampsite: 960000,
                    subtotalAddOns: 40000,
                    adminFee: 5000,
                    total: 1005000,
                    paymentMethod: "qris",
                    status: "Confirmed",
                    paidAt: new Date(now.getTime() - 86400000).toISOString()
                },
                {
                    id: 1728123456789,
                    bookingCode: "ECO-89210",
                    userId: 1,
                    userName: "Budi Santoso",
                    campsiteId: 5,
                    campsite: "Kampung Cai Ranca Upas",
                    location: "Ciwidey, Kab. Bandung",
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
        } else if (localStorage.getItem('bookings_lifecycle_seeded') !== '1') {
            const existingBookings = JSON.parse(localStorage.getItem('bookings')) || [];
            const hasUpcoming = existingBookings.some(b => b.bookingCode === 'ECO-90412');
            if (!hasUpcoming && existingBookings.length <= 2) {
                existingBookings.unshift({
                    id: 1728123456790,
                    bookingCode: "ECO-90412",
                    userId: 1,
                    userName: "Budi Santoso",
                    campsiteId: 8,
                    campsite: "Terminal Wisata Grafika Cikole",
                    location: "Cikole, Lembang, Kab. Bandung Barat",
                    checkIn: upcomingIn,
                    checkOut: upcomingOut,
                    nights: 2,
                    pricePerNight: 480000,
                    addOns: [
                        { id: "gear-5", name: "Lampu Tenda LED Rechargeable", price: 20000, qty: 1, unit: "buah/malam", pricingType: "per_night", subtotal: 40000 }
                    ],
                    subtotalCampsite: 960000,
                    subtotalAddOns: 40000,
                    adminFee: 5000,
                    total: 1005000,
                    paymentMethod: "qris",
                    status: "Confirmed",
                    paidAt: new Date(now.getTime() - 86400000).toISOString()
                });
                localStorage.setItem('bookings', JSON.stringify(existingBookings));
            }
            localStorage.setItem('bookings_lifecycle_seeded', '1');
        }

        const defaultUsers = [
            {
                id: 1,
                name: "Budi Santoso",
                email: "user@ecocamp.com",
                password: "user123",
                role: "user",
                phone: "081234567890",
                city: "Bandung",
                bio: "Suka camping keluarga di kawasan hutan pinus dan pegunungan Jawa Barat.",
                createdAt: "2026-09-01T08:00:00.000Z"
            },
            {
                id: 2,
                name: "Admin Platform",
                email: "admin@ecocamp.com",
                password: "admin123",
                role: "admin",
                phone: "081122334455",
                city: "Jakarta",
                bio: "Tim operasional pusat EcoCamp untuk kurasi lokasi mitra, monitoring transaksi, dan moderasi.",
                createdAt: "2026-09-01T08:00:00.000Z"
            },
            {
                id: 3,
                name: "Pengelola Priangan Camp",
                businessName: "Mitra Wisata Alam Jawa Barat",
                email: "owner@ecocamp.com",
                password: "owner123",
                role: "owner",
                phone: "081322445566",
                city: "Bandung",
                bio: "Mitra pengelola resmi area camping wilayah Jawa Barat, Banten, dan DKI Jakarta.",
                createdAt: "2026-09-01T08:00:00.000Z"
            },
            {
                id: 4,
                name: "Pengelola Bromo & Ijen",
                businessName: "Mitra Wisata Jawa Timur",
                email: "owner.jatim@ecocamp.com",
                password: "owner123",
                role: "owner",
                phone: "081577889900",
                city: "Probolinggo",
                bio: "Mitra pengelola resmi area camping wilayah Jawa Timur, Jawa Tengah, dan DI Yogyakarta.",
                createdAt: "2026-09-01T08:00:00.000Z"
            }
        ];

        const rawUsers = localStorage.getItem('users');
        if (!rawUsers) {
            localStorage.setItem('users', JSON.stringify(defaultUsers));
        } else {
            const parsedUsers = JSON.parse(rawUsers);
            if (Array.isArray(parsedUsers)) {
                let updated = false;
                parsedUsers.forEach(u => {
                    const seed = defaultUsers.find(d => d.email === u.email);
                    if (seed) {
                        if (!u.password) { u.password = seed.password; updated = true; }
                        if (!u.phone) { u.phone = seed.phone; updated = true; }
                        if (!u.city) { u.city = seed.city; updated = true; }
                        if (!u.bio) { u.bio = seed.bio; updated = true; }
                        if (seed.businessName && !u.businessName) { u.businessName = seed.businessName; updated = true; }
                    }
                });
                defaultUsers.forEach(seed => {
                    if (!parsedUsers.some(u => (u.email || '').toLowerCase() === seed.email)) {
                        parsedUsers.push(seed);
                        updated = true;
                    }
                });
                if (updated) localStorage.setItem('users', JSON.stringify(parsedUsers));
            }
        }

        // Hydrate ownerId on existing bookings for clean multi-vendor filtering
        const rawBookings = localStorage.getItem('bookings');
        if (rawBookings) {
            const parsedBookings = JSON.parse(rawBookings);
            if (Array.isArray(parsedBookings)) {
                const campList = JSON.parse(localStorage.getItem('campsites')) || [];
                let bChanged = false;
                parsedBookings.forEach(b => {
                    if (!b.ownerId) {
                        const matchedCamp = campList.find(c => Number(c.id) === Number(b.campsiteId));
                        if (matchedCamp && matchedCamp.ownerId) {
                            b.ownerId = matchedCamp.ownerId;
                            b.ownerName = matchedCamp.ownerName || 'Mitra EcoCamp';
                            bChanged = true;
                        }
                    }
                });
                if (bChanged) localStorage.setItem('bookings', JSON.stringify(parsedBookings));
            }
        }

        if (!localStorage.getItem('currentUser')) {
            localStorage.setItem('currentUser', JSON.stringify(null));
        }

        if (!localStorage.getItem('ec_reviews')) {
            localStorage.setItem('ec_reviews', JSON.stringify([
                {
                    id: 1732700001001,
                    campsiteId: 57,
                    userId: 1,
                    userName: "Budi Santoso",
                    userRole: "user",
                    rating: 5,
                    comment: "Sunrise di sekitar Cemoro Lawang dan Seruni Point benar-benar bersih pemandangannya. Pastikan bawa jaket tebal dan sleeping bag polar karena suhu malam turun cukup dingin.",
                    createdAt: "2026-11-18T07:15:00.000Z",
                    replies: [
                        {
                            id: 1732700001002,
                            userId: 4,
                            userName: "Pengelola Bromo & Ijen",
                            userRole: "owner",
                            text: "Terima kasih ulasannya Pak Budi. Di lokasi juga tersedia sewa kayu bakar dan kompor portable jika perlu tambahan penghangat.",
                            createdAt: "2026-11-18T10:20:00.000Z"
                        }
                    ]
                },
                {
                    id: 1732700002001,
                    campsiteId: 5,
                    userId: 1,
                    userName: "Budi Santoso",
                    userRole: "user",
                    rating: 5,
                    comment: "Lahan tendanya luas dan rata, cocok buat keluarga. Anak-anak senang bisa lihat area penangkaran rusa di pagi hari.",
                    createdAt: "2026-10-14T09:00:00.000Z",
                    replies: []
                },
                {
                    id: 1732700003001,
                    campsiteId: 28,
                    userId: 1,
                    userName: "Budi Santoso",
                    userRole: "user",
                    rating: 5,
                    comment: "Camping di dekat Telaga Cebong praktis banget karena dekat titik naik Bukit Sikunir. Toilet umum cukup terawat.",
                    createdAt: "2026-11-02T06:45:00.000Z",
                    replies: []
                }
            ]));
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

// Daftar akun baru (localStorage, tanpa backend/Laragon)
function registerUser({ name, email, phone, password, role = 'user', businessName = '', city = '' }) {
    const cleanName = (name || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPhone = (phone || '').trim();
    const safeRole = role === 'owner' ? 'owner' : 'user';
    const cleanBiz = (businessName || '').trim();
    const cleanCity = (city || '').trim();
    if (!cleanName || !cleanEmail || !password) {
        return { ok: false, error: 'Nama, email, dan password wajib diisi.' };
    }
    if (safeRole === 'owner' && !cleanBiz) {
        return { ok: false, error: 'Nama pengelola / lokasi usaha wajib diisi untuk akun mitra.' };
    }
    if (password.length < 6) {
        return { ok: false, error: 'Password minimal 6 karakter.' };
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => (u.email || '').toLowerCase() === cleanEmail)) {
        return { ok: false, error: 'Email sudah terdaftar. Silakan masuk.' };
    }

    const newUser = {
        id: Date.now(),
        name: cleanName,
        email: cleanEmail,
        password,
        role: safeRole,
        phone: cleanPhone,
        city: cleanCity,
        ...(safeRole === 'owner' ? { businessName: cleanBiz } : {}),
        bio: '',
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return { ok: true, user: newUser };
}

// Role & multi-vendor helpers
function getRoleLabel(role) {
    if (role === 'admin') return 'Platform Admin';
    if (role === 'owner') return 'Mitra Owner';
    return 'Camper member';
}

function getDashboardHref(user) {
    if (!user) return 'login.html';
    if (user.role === 'admin') return 'admin-dashboard.html';
    if (user.role === 'owner') return 'owner-dashboard.html';
    return 'user-dashboard.html';
}

function isCampsiteApproved(camp) {
    return !camp?.approvalStatus || camp.approvalStatus === 'approved';
}

function getPublicCampsites() {
    try {
        const all = JSON.parse(localStorage.getItem('campsites')) || [];
        return all.filter(isCampsiteApproved);
    } catch (e) {
        return [];
    }
}

function getOwnerCampsites(ownerId) {
    try {
        const all = JSON.parse(localStorage.getItem('campsites')) || [];
        return all.filter(c => Number(c.ownerId) === Number(ownerId));
    } catch (e) {
        return [];
    }
}

function getOwnerBookings(ownerId) {
    try {
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        const mySpotIds = new Set(getOwnerCampsites(ownerId).map(c => Number(c.id)));
        return bookings.filter(b => mySpotIds.has(Number(b.campsiteId)) || Number(b.ownerId) === Number(ownerId));
    } catch (e) {
        return [];
    }
}

function getBookingNights(booking) {
    const explicit = Number(booking?.nights);
    if (Number.isFinite(explicit) && explicit > 0) return explicit;
    if (booking?.checkIn && booking?.checkOut) {
        const dIn = new Date(booking.checkIn);
        const dOut = new Date(booking.checkOut);
        const diff = Math.round((dOut - dIn) / 86400000);
        if (Number.isFinite(diff) && diff > 0) return diff;
    }
    return 1;
}

function getBookingRevenueBreakdown(booking) {
    const nights = getBookingNights(booking);
    let pricePerNight = Number(booking?.pricePerNight || 0);
    if (!pricePerNight && booking?.campsiteId) {
        try {
            const camps = JSON.parse(localStorage.getItem('campsites') || '[]');
            const matched = camps.find(c => Number(c.id) === Number(booking.campsiteId));
            if (matched) pricePerNight = Number(matched.price || 0);
        } catch (e) {}
    }
    const subCamp = Number(booking?.subtotalCampsite || (pricePerNight * nights));
    const subGear = Number(booking?.subtotalAddOns || 0);
    const platformFee = Number(booking?.adminFee ?? 5000);
    const computed = subCamp + subGear + (subCamp > 0 ? platformFee : 0);
    const gross = Number(booking?.total || booking?.totalPrice || booking?.amount || computed || 0);
    const ownerNet = Math.max(0, gross - (gross > 0 ? platformFee : 0));
    return { gross, platformFee: gross > 0 ? platformFee : 0, ownerNet };
}

// Shared SVG Analytics Charts (Zero-dependency, reactive to live localStorage data)
function formatCompactIDR(val) {
    const n = Number(val || 0);
    if (n >= 1000000) return `Rp ${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1).replace('.', ',')}jt`;
    if (n >= 1000) return `Rp ${Math.round(n / 1000)}rb`;
    return `Rp ${n}`;
}

function renderMonthlyRevenueChart(container, bookings, opts = {}) {
    if (!container) return;
    const mode = opts.mode || 'owner';
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
    const baseYear = 2026;
    const buckets = [
        { key: '2026-09', label: 'Sep 26', primary: 0, secondary: 0, count: 0 },
        { key: '2026-10', label: 'Okt 26', primary: 0, secondary: 0, count: 0 },
        { key: '2026-11', label: 'Nov 26', primary: 0, secondary: 0, count: 0 },
        { key: '2026-12', label: 'Des 26', primary: 0, secondary: 0, count: 0 }
    ];
    const bucketMap = new Map(buckets.map(b => [b.key, b]));

    (bookings || []).forEach(b => {
        if (b.status === 'Canceled') return;
        const dateRef = (b.checkIn || b.paidAt || '2026-11-01').slice(0, 7);
        let bucket = bucketMap.get(dateRef);
        if (!bucket && /^\d{4}-\d{2}$/.test(dateRef)) {
            const [y, m] = dateRef.split('-').map(Number);
            bucket = { key: dateRef, label: `${monthNames[(m - 1) % 12]} ${String(y).slice(-2)}`, primary: 0, secondary: 0, count: 0 };
            buckets.push(bucket);
            bucketMap.set(dateRef, bucket);
        }
        if (!bucket) return;
        const br = getBookingRevenueBreakdown(b);
        bucket.primary += (mode === 'admin' ? br.gross : br.ownerNet);
        bucket.secondary += br.platformFee;
        bucket.count += 1;
    });

    buckets.sort((a, b) => a.key.localeCompare(b.key));
    const displayBuckets = buckets.slice(-6);
    const maxVal = Math.max(100000, ...displayBuckets.map(b => b.primary));

    container.innerHTML = `
        <div class="space-y-3">
            <div style="grid-template-columns: repeat(${displayBuckets.length}, minmax(0, 1fr));" class="grid gap-3 sm:gap-4 items-end h-44 pt-6 px-2 border-b border-[#14221c]/10 relative" role="img" aria-label="Grafik pendapatan bulanan">
                <div class="absolute inset-x-0 top-6 bottom-0 pointer-events-none flex flex-col justify-between">
                    <div class="border-t border-dashed border-[#14221c]/10"></div>
                    <div class="border-t border-dashed border-[#14221c]/10"></div>
                    <div class="border-t border-dashed border-[#14221c]/10"></div>
                </div>
                ${displayBuckets.map(b => {
                    const pct = b.primary > 0 ? Math.max(10, Math.round((b.primary / maxVal) * 100)) : 4;
                    const secPct = b.secondary > 0 ? Math.max(6, Math.round((b.secondary / maxVal) * 100)) : 0;
                    const tooltip = `${b.label}: ${formatIDR(b.primary)} (${b.count} order)${mode === 'admin' ? ' · Fee ' + formatIDR(b.secondary) : ''}`;
                    return `
                        <div class="relative z-10 flex flex-col items-center justify-end h-full group" title="${escapeHtml(tooltip)}">
                            <span class="text-[11px] font-mono tabular-nums font-semibold ${b.primary > 0 ? 'text-[#141c19]' : 'text-[#66756e]'} mb-1.5 whitespace-nowrap">
                                ${b.primary > 0 ? formatCompactIDR(b.primary) : 'Rp 0'}
                            </span>
                            <div class="w-full max-w-[46px] flex items-end justify-center gap-1 h-[108px]">
                                <div class="w-full rounded-t-lg transition-all duration-300 ${b.primary > 0 ? 'bg-[#144533] group-hover:bg-[#0e3426]' : 'bg-[#dfe6e1]'}" style="height: ${pct}%"></div>
                                ${mode === 'admin' && secPct > 0 ? `<div class="w-2.5 rounded-t-md bg-[#d97706] flex-shrink-0" style="height: ${Math.max(8, secPct * 2)}%"></div>` : ''}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
            <div style="grid-template-columns: repeat(${displayBuckets.length}, minmax(0, 1fr));" class="grid gap-3 sm:gap-4 px-2 text-center">
                ${displayBuckets.map(b => `
                    <div>
                        <div class="text-xs font-semibold text-[#141c19]">${b.label}</div>
                        <div class="text-[11px] font-mono tabular-nums text-[#66756e]">${b.count} order</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderDonutBreakdownChart(container, slices, opts = {}) {
    if (!container) return;
    const total = slices.reduce((sum, s) => sum + (Number(s.value) || 0), 0);
    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const segmentsSvg = total === 0
        ? `<circle cx="60" cy="60" r="${radius}" fill="none" stroke="#dfe6e1" stroke-width="14"/>`
        : slices.filter(s => s.value > 0).map(s => {
            const frac = s.value / total;
            const dash = frac * circumference;
            const seg = `<circle cx="60" cy="60" r="${radius}" fill="none" stroke="${s.color}" stroke-width="14" stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" stroke-linecap="butt"/>`;
            offset += dash;
            return seg;
        }).join('');

    const wrapClass = opts.vertical
        ? 'flex flex-col items-center gap-4'
        : 'flex flex-col sm:flex-row items-center gap-5';

    container.innerHTML = `
        <div class="${wrapClass}">
            <div class="relative w-[124px] h-[124px] flex-shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 120 120" class="w-full h-full -rotate-90" role="img" aria-label="${escapeHtml(opts.centerLabel || 'Diagram komposisi')}">
                    <circle cx="60" cy="60" r="${radius}" fill="none" stroke="#eef3ef" stroke-width="14"/>
                    ${segmentsSvg}
                </svg>
                <div class="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                    <span class="text-xl font-bold font-mono tabular-nums text-[#141c19] leading-none">${opts.centerValue ?? total}</span>
                    <span class="text-[11px] text-[#66756e] mt-1">${escapeHtml(opts.centerLabel || 'Total')}</span>
                </div>
            </div>
            <div class="flex-1 w-full space-y-2.5">
                ${slices.map(s => {
                    const pct = total > 0 ? Math.round((s.value / total) * 100) : 0;
                    return `
                        <div class="flex items-center justify-between gap-3 text-xs">
                            <div class="flex items-center gap-2 min-w-0">
                                <span class="w-2.5 h-2.5 rounded-full flex-shrink-0" style="background:${s.color}" aria-hidden="true"></span>
                                <span class="font-medium text-[#141c19] truncate">${escapeHtml(s.label)}</span>
                            </div>
                            <span class="font-mono tabular-nums text-[#43514a] flex-shrink-0"><strong class="text-[#141c19]">${s.value}</strong> (${pct}%)</span>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderHorizontalBarChart(container, items) {
    if (!container) return;
    if (!items || items.length === 0) {
        container.innerHTML = `<p class="text-xs text-[#66756e]">Belum ada data untuk ditampilkan.</p>`;
        return;
    }
    const maxVal = Math.max(1, ...items.map(i => Number(i.value) || 0));
    container.innerHTML = `
        <div class="space-y-3">
            ${items.map(item => {
                const pct = Math.max(4, Math.round(((Number(item.value) || 0) / maxVal) * 100));
                return `
                    <div class="space-y-1">
                        <div class="flex items-center justify-between gap-2 text-xs">
                            <span class="font-semibold text-[#141c19] truncate">${escapeHtml(item.label)}</span>
                            <span class="font-mono tabular-nums text-[#43514a] flex-shrink-0">${escapeHtml(item.valueLabel || String(item.value))}</span>
                        </div>
                        <div class="w-full h-2 rounded-full bg-[#eaf0ec] overflow-hidden">
                            <div class="h-full rounded-full transition-all duration-300" style="width: ${pct}%; background-color: ${item.color || '#144533'};"></div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// Masuk akun terdaftar
function loginUser(email, password) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const found = users.find(u => (u.email || '').toLowerCase() === cleanEmail);
    if (!found) {
        return { ok: false, error: 'Akun dengan email tersebut belum terdaftar.' };
    }
    if (found.password && found.password !== password) {
        return { ok: false, error: 'Password tidak sesuai.' };
    }
    localStorage.setItem('currentUser', JSON.stringify(found));
    return { ok: true, user: found };
}

// Update profil user aktif
function updateUserProfile({ name, email, phone, city, bio, businessName, newPassword }) {
    const current = getCurrentUser();
    if (!current) return { ok: false, error: 'Sesi pengguna tidak ditemukan.' };

    const cleanName = (name || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanName || !cleanEmail) {
        return { ok: false, error: 'Nama dan email wajib diisi.' };
    }
    if (newPassword && newPassword.length < 6) {
        return { ok: false, error: 'Password baru minimal 6 karakter.' };
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const duplicate = users.find(u => u.id !== current.id && (u.email || '').toLowerCase() === cleanEmail);
    if (duplicate) {
        return { ok: false, error: 'Email tersebut sudah dipakai akun lain.' };
    }

    const idx = users.findIndex(u => u.id === current.id);
    const updatedUser = {
        ...(idx !== -1 ? users[idx] : current),
        name: cleanName,
        email: cleanEmail,
        phone: (phone || '').trim(),
        city: (city || '').trim(),
        bio: (bio || '').trim(),
        ...(current.role === 'owner' && businessName !== undefined ? { businessName: (businessName || '').trim() } : {}),
        ...(newPassword ? { password: newPassword } : {})
    };

    if (idx !== -1) users[idx] = updatedUser;
    else users.push(updatedUser);

    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    return { ok: true, user: updatedUser };
}

// Status siklus hidup pesanan: ongoing | completed | canceled
function getBookingState(booking) {
    if (!booking) return { key: 'canceled', label: 'Dibatalkan', tone: 'danger', detail: '' };
    if (booking.status === 'Canceled') {
        return { key: 'canceled', sub: 'canceled', label: 'Dibatalkan', tone: 'danger', detail: 'Pesanan dibatalkan' };
    }
    const todayISO = toLocalISODate(new Date());
    if (booking.status === 'Completed' || (booking.checkOut && todayISO > booking.checkOut)) {
        return { key: 'completed', sub: 'completed', label: 'Selesai', tone: 'positive', detail: 'Sudah check-out' };
    }
    if (booking.status === 'CheckedIn') {
        return { key: 'ongoing', sub: 'checked-in', label: 'Ongoing · Check-in', tone: 'amber', detail: 'Tamu sudah check-in di lokasi' };
    }
    if (booking.checkIn && booking.checkOut && todayISO >= booking.checkIn && todayISO <= booking.checkOut) {
        return { key: 'ongoing', sub: 'in-stay', label: 'Sedang berlangsung', tone: 'amber', detail: 'Jadwal menginap hari ini' };
    }
    // Upcoming confirmed trip
    let detail = 'Jadwal mendatang';
    if (booking.checkIn) {
        const [ty, tm, td] = todayISO.split('-').map(Number);
        const [cy, cm, cd] = booking.checkIn.split('-').map(Number);
        const diffDays = Math.round((new Date(cy, cm - 1, cd) - new Date(ty, tm - 1, td)) / 86400000);
        if (diffDays === 1) detail = 'Check-in besok';
        else if (diffDays > 1) detail = `Check-in ${diffDays} hari lagi`;
    }
    return { key: 'ongoing', sub: 'upcoming', label: 'Ongoing · Terjadwal', tone: 'amber', detail };
}

// Proteksi halaman berdasarkan role
function requireAuth(roleRequired = null) {
    const user = getCurrentUser();
    if (!user) {
        const current = window.location.pathname.split('/').pop() || 'index.html';
        window.location.href = `login.html?next=${encodeURIComponent(current + window.location.search)}`;
        return null;
    }
    if (roleRequired && user.role !== roleRequired) {
        alert('Akses ditolak. Anda tidak memiliki izin untuk halaman ini.');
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
            return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#ffffff]/95 text-[#141c19] border border-[#14221c]/10 shadow-sm"><span class="w-1.5 h-1.5 rounded-full bg-[#d97706]" aria-hidden="true"></span>Glamping</span>`;
        case 'campervan':
            return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#ffffff]/95 text-[#141c19] border border-[#14221c]/10 shadow-sm"><span class="w-1.5 h-1.5 rounded-full bg-[#15803d]" aria-hidden="true"></span>Campervan</span>`;
        case 'pitch':
        default:
            return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#ffffff]/95 text-[#141c19] border border-[#14221c]/10 shadow-sm"><span class="w-1.5 h-1.5 rounded-full bg-[#144533]" aria-hidden="true"></span>Kavling tenda</span>`;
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

            return targetTime >= checkInTime && targetTime < checkOutTime;
        }).length;

        return Math.max(0, maxCap - booked);
    } catch (e) {
        return 8;
    }
}

// Escape HTML untuk keamanan komentar/ulasan user
function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Ulasan, Rating & Balasan Komentar per Lokasi
function getCampsiteReviews(campsiteId) {
    try {
        const all = JSON.parse(localStorage.getItem('ec_reviews')) || [];
        return all
            .filter(r => Number(r.campsiteId) === Number(campsiteId))
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } catch (e) {
        return [];
    }
}

function getCampsiteRatingStats(camp) {
    const baseRating = Number(camp?.rating || 4.8);
    const baseCount = Number(camp?.reviewsCount || 15);
    const userReviews = getCampsiteReviews(camp?.id);
    if (userReviews.length === 0) {
        return { rating: baseRating.toFixed(1), count: baseCount, userReviews };
    }
    const sumUser = userReviews.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
    const totalCount = baseCount + userReviews.length;
    const avg = ((baseRating * baseCount) + sumUser) / totalCount;
    return {
        rating: avg.toFixed(1),
        count: totalCount,
        userReviews
    };
}

function addCampsiteReview({ campsiteId, rating, comment }) {
    const user = getCurrentUser();
    if (!user) return { ok: false, error: 'Silakan masuk terlebih dahulu untuk mengirim ulasan.' };
    const cleanRating = parseInt(rating, 10);
    const cleanComment = (comment || '').trim();
    if (!cleanRating || cleanRating < 1 || cleanRating > 5) {
        return { ok: false, error: 'Pilih rating antara 1 sampai 5 bintang.' };
    }
    if (cleanComment.length < 3) {
        return { ok: false, error: 'Komentar minimal 3 karakter.' };
    }

    const all = JSON.parse(localStorage.getItem('ec_reviews')) || [];
    const newReview = {
        id: Date.now(),
        campsiteId: Number(campsiteId),
        userId: user.id,
        userName: user.name,
        userRole: user.role || 'user',
        rating: cleanRating,
        comment: cleanComment,
        createdAt: new Date().toISOString(),
        replies: []
    };
    all.unshift(newReview);
    localStorage.setItem('ec_reviews', JSON.stringify(all));
    return { ok: true, review: newReview };
}

function addReviewReply({ reviewId, text }) {
    const user = getCurrentUser();
    if (!user) return { ok: false, error: 'Silakan masuk terlebih dahulu untuk membalas komentar.' };
    const cleanText = (text || '').trim();
    if (cleanText.length < 2) {
        return { ok: false, error: 'Balasan tidak boleh kosong.' };
    }

    const all = JSON.parse(localStorage.getItem('ec_reviews')) || [];
    const idx = all.findIndex(r => Number(r.id) === Number(reviewId));
    if (idx === -1) return { ok: false, error: 'Ulasan tidak ditemukan.' };

    const reply = {
        id: Date.now(),
        userId: user.id,
        userName: user.name,
        userRole: user.role || 'user',
        text: cleanText,
        createdAt: new Date().toISOString()
    };
    all[idx].replies = Array.isArray(all[idx].replies) ? all[idx].replies : [];
    all[idx].replies.push(reply);
    localStorage.setItem('ec_reviews', JSON.stringify(all));
    return { ok: true, reply };
}

function getReviewAuthorBadge(entry, camp) {
    if (!entry) return '';
    if (entry.userRole === 'admin') {
        return `<span class="px-2 py-0.5 rounded text-[11px] font-medium bg-[#eaf0ec] text-[#144533] border border-[#144533]/20">Admin EcoCamp</span>`;
    }
    if (entry.userRole === 'owner') {
        const isSpotOwner = camp && Number(camp.ownerId) === Number(entry.userId);
        return isSpotOwner
            ? `<span class="px-2 py-0.5 rounded text-[11px] font-medium bg-[#fef3c7] text-[#b45309] border border-[#fde68a]">Pengelola Spot</span>`
            : `<span class="px-2 py-0.5 rounded text-[11px] font-medium bg-[#f2f5f3] text-[#43514a] border border-[#14221c]/10">Mitra Owner</span>`;
    }
    return '';
}

function canModerateReviewEntry(user, entry, camp) {
    if (!user || !entry) return false;
    if (user.role === 'admin') return true;
    if (entry.userId === user.id) return true;
    if (user.role === 'owner' && camp && Number(camp.ownerId) === Number(user.id)) return true;
    return false;
}

function deleteCampsiteReview(reviewId) {
    const user = getCurrentUser();
    if (!user) return false;
    let all = JSON.parse(localStorage.getItem('ec_reviews')) || [];
    const target = all.find(r => Number(r.id) === Number(reviewId));
    if (!target) return false;
    const campsites = JSON.parse(localStorage.getItem('campsites')) || [];
    const camp = campsites.find(c => Number(c.id) === Number(target.campsiteId));
    if (!canModerateReviewEntry(user, target, camp)) return false;
    all = all.filter(r => Number(r.id) !== Number(reviewId));
    localStorage.setItem('ec_reviews', JSON.stringify(all));
    return true;
}

function deleteReviewReply(reviewId, replyId) {
    const user = getCurrentUser();
    if (!user) return false;
    const all = JSON.parse(localStorage.getItem('ec_reviews')) || [];
    const idx = all.findIndex(r => Number(r.id) === Number(reviewId));
    if (idx === -1 || !Array.isArray(all[idx].replies)) return false;
    const reply = all[idx].replies.find(rp => Number(rp.id) === Number(replyId));
    if (!reply) return false;
    const campsites = JSON.parse(localStorage.getItem('campsites')) || [];
    const camp = campsites.find(c => Number(c.id) === Number(all[idx].campsiteId));
    if (!canModerateReviewEntry(user, reply, camp)) return false;
    all[idx].replies = all[idx].replies.filter(rp => Number(rp.id) !== Number(replyId));
    localStorage.setItem('ec_reviews', JSON.stringify(all));
    return true;
}

// Fungsi Logout Global
function logoutUser() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

initStorage();

// Load web fonts asynchronously so CSSOM never blocks first paint during navigation
if (typeof document !== 'undefined' && !document.getElementById('ec-google-fonts')) {
    const fontLink = document.createElement('link');
    fontLink.id = 'ec-google-fonts';
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:ital,wght@0,400..700;1,400..600&display=swap';
    document.head.appendChild(fontLink);
}

// Muat Sidebar secara otomatis jika belum dipasang langsung di <head>
if (typeof document !== 'undefined' && !document.querySelector('script[src*="sidebar.js"]')) {
    const sidebarScript = document.createElement('script');
    sidebarScript.src = 'sidebar.js';
    document.head.appendChild(sidebarScript);
}
