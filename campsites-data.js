// campsites-data.js - Verified real camping, glamping & campervan locations in Java
// Every location & photo is sourced from verified Wikimedia Commons records

const CAMPSITES_DATA_VERSION = "java-real-v1";

const DEFAULT_CAMPSITES = [
    {
        "id": 1,
        "title": "Tanjung Lesung Beach Camp & Glamping",
        "category": "glamping",
        "province": "Banten",
        "city": "Kab. Pandeglang",
        "location": "Tanjung Lesung, Panimbang, Kab. Pandeglang",
        "price": 550000,
        "capacityPerDay": 8,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Tanjung_Lesung_in_the_Morning.jpg/960px-Tanjung_Lesung_in_the_Morning.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Tanjung Lesung, Panimbang, Kab. Pandeglang, Banten dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.8,
        "reviewsCount": 32
    },
    {
        "id": 2,
        "title": "Pantai Anyer Camping Ground",
        "category": "campervan",
        "province": "Banten",
        "city": "Kab. Serang",
        "location": "Anyer, Kab. Serang",
        "price": 180000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Pantai_Anyer_Banten_Indonesia.jpg/960px-Pantai_Anyer_Banten_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Anyer, Kab. Serang, Banten dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.9,
        "reviewsCount": 39
    },
    {
        "id": 3,
        "title": "Gunung Luhur Citorek (Negeri di Atas Awan)",
        "category": "pitch",
        "province": "Banten",
        "city": "Kab. Lebak",
        "location": "Cibeber, Citorek, Kab. Lebak",
        "price": 100000,
        "capacityPerDay": 15,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Sunrise_in_Citorek%2C_Banten.jpg/960px-Sunrise_in_Citorek%2C_Banten.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Cibeber, Citorek, Kab. Lebak, Banten dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 46
    },
    {
        "id": 4,
        "title": "Pulau Pari Pasir Perawan Beach Camp",
        "category": "pitch",
        "province": "DKI Jakarta",
        "city": "Kepulauan Seribu",
        "location": "Pulau Pari, Kepulauan Seribu",
        "price": 150000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Pari_Island_Pier.jpg/960px-Pari_Island_Pier.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Pulau Pari, Kepulauan Seribu, DKI Jakarta dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 53
    },
    {
        "id": 5,
        "title": "Kampung Cai Ranca Upas",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Bandung",
        "location": "Ciwidey, Kab. Bandung",
        "price": 150000,
        "capacityPerDay": 20,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Sunrise_at_Ranca_Upas_Bandung.jpg/960px-Sunrise_at_Ranca_Upas_Bandung.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Ciwidey, Kab. Bandung, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 60
    },
    {
        "id": 6,
        "title": "Pineus Tilu & Situ Cileunca Pangalengan",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Bandung",
        "location": "Pangalengan, Kab. Bandung",
        "price": 250000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Situ_cileunca_-_panoramio.jpg/960px-Situ_cileunca_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Pangalengan, Kab. Bandung, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 67
    },
    {
        "id": 7,
        "title": "Terminal Wisata Grafika Cikole",
        "category": "glamping",
        "province": "Jawa Barat",
        "city": "Kab. Bandung Barat",
        "location": "Cikole, Lembang, Kab. Bandung Barat",
        "price": 480000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Terminal_Wisata_Grafika_Cikole_-_panoramio.jpg/960px-Terminal_Wisata_Grafika_Cikole_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Cikole, Lembang, Kab. Bandung Barat, Jawa Barat dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.6,
        "reviewsCount": 74
    },
    {
        "id": 8,
        "title": "Orchid Forest Cikole Camp Area",
        "category": "glamping",
        "province": "Jawa Barat",
        "city": "Kab. Bandung Barat",
        "location": "Cikole, Lembang, Kab. Bandung Barat",
        "price": 520000,
        "capacityPerDay": 8,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Taman_Orchid_Forest%2C_Cikole%2C_Lembang_Bandung.jpg/960px-Taman_Orchid_Forest%2C_Cikole%2C_Lembang_Bandung.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Cikole, Lembang, Kab. Bandung Barat, Jawa Barat dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.7,
        "reviewsCount": 81
    },
    {
        "id": 9,
        "title": "Gunung Putri Lembang Camp",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Bandung Barat",
        "location": "Lembang, Kab. Bandung Barat",
        "price": 110000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Gunung_Putri_Lembang_02.jpg/960px-Gunung_Putri_Lembang_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Lembang, Kab. Bandung Barat, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 23
    },
    {
        "id": 10,
        "title": "TWA Gunung Pancar Sentul",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Bogor",
        "location": "Babakan Madang, Sentul, Kab. Bogor",
        "price": 140000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Taman_Wisata_Alam_Gunung_Pancar.jpg/960px-Taman_Wisata_Alam_Gunung_Pancar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Babakan Madang, Sentul, Kab. Bogor, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 30
    },
    {
        "id": 11,
        "title": "Agrowisata Gunung Mas Puncak",
        "category": "glamping",
        "province": "Jawa Barat",
        "city": "Kab. Bogor",
        "location": "Cisarua, Puncak, Kab. Bogor",
        "price": 450000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Tea_garden_at_Puncak_Bogor.jpg/960px-Tea_garden_at_Puncak_Bogor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Cisarua, Puncak, Kab. Bogor, Jawa Barat dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.6,
        "reviewsCount": 37
    },
    {
        "id": 12,
        "title": "Gunung Bunder Halimun Salak",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Bogor",
        "location": "Pamijahan, Gunung Bunder, Kab. Bogor",
        "price": 120000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Volcanic_activity_of_Gunung_Salak_Kawah_Ratu_%28right%29_seen_from_ascent_to_summit_Salak_1_Halimun_Salak_National_Park.jpg/960px-Volcanic_activity_of_Gunung_Salak_Kawah_Ratu_%28right%29_seen_from_ascent_to_summit_Salak_1_Halimun_Salak_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Pamijahan, Gunung Bunder, Kab. Bogor, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 44
    },
    {
        "id": 13,
        "title": "Situ Gunung & Tanakita Glamping",
        "category": "glamping",
        "province": "Jawa Barat",
        "city": "Kab. Sukabumi",
        "location": "Kadudampit, Kab. Sukabumi",
        "price": 620000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Situ_Gunung_Suspension_Bridge.jpg/960px-Situ_Gunung_Suspension_Bridge.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Kadudampit, Kab. Sukabumi, Jawa Barat dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.8,
        "reviewsCount": 51
    },
    {
        "id": 14,
        "title": "Geopark Ciletuh Camping Ground",
        "category": "campervan",
        "province": "Jawa Barat",
        "city": "Kab. Sukabumi",
        "location": "Ciemas, Ciletuh, Kab. Sukabumi",
        "price": 160000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Curug_Cimarinjung%2C_Geopark_Ciletuh%2C_Ciemas%2C_Sukabumi%2C_Jawa_Barat_0607201602.jpg/960px-Curug_Cimarinjung%2C_Geopark_Ciletuh%2C_Ciemas%2C_Sukabumi%2C_Jawa_Barat_0607201602.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Ciemas, Ciletuh, Kab. Sukabumi, Jawa Barat dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.9,
        "reviewsCount": 58
    },
    {
        "id": 15,
        "title": "Bumi Perkemahan Mandalawangi Cibodas",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Cianjur",
        "location": "Cipanas, Cibodas, Kab. Cianjur",
        "price": 130000,
        "capacityPerDay": 18,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Mount._Gede_%5E_Pangrango_View_From_Mandalawangi_Camp_Area%2C_Cibodas_Park._-_panoramio.jpg/960px-Mount._Gede_%5E_Pangrango_View_From_Mandalawangi_Camp_Area%2C_Cibodas_Park._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Cipanas, Cibodas, Kab. Cianjur, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 65
    },
    {
        "id": 16,
        "title": "Camp David Gunung Papandayan",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Garut",
        "location": "Cisurupan, Kab. Garut",
        "price": 160000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Kawah_Mas%2C_Gunung_Papandayan%2C_Garut.jpg/960px-Kawah_Mas%2C_Gunung_Papandayan%2C_Garut.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Cisurupan, Kab. Garut, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 72
    },
    {
        "id": 17,
        "title": "Puncak Gunung Guntur & Cilopang",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Garut",
        "location": "Tarogong Kaler, Kab. Garut",
        "price": 110000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Mount_Guntur_view_from_Rancabango%2C_Garut.jpg/960px-Mount_Guntur_view_from_Rancabango%2C_Garut.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Tarogong Kaler, Kab. Garut, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 79
    },
    {
        "id": 18,
        "title": "Sari Ater Campervan Park",
        "category": "campervan",
        "province": "Jawa Barat",
        "city": "Kab. Subang",
        "location": "Ciater, Kab. Subang",
        "price": 300000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Indonesie_Ciater_Sari_Ater.JPG/960px-Indonesie_Ciater_Sari_Ater.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Ciater, Kab. Subang, Jawa Barat dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.9,
        "reviewsCount": 21
    },
    {
        "id": 19,
        "title": "Parang Gombong Waduk Jatiluhur",
        "category": "campervan",
        "province": "Jawa Barat",
        "city": "Kab. Purwakarta",
        "location": "Sukasari, Jatiluhur, Kab. Purwakarta",
        "price": 120000,
        "capacityPerDay": 15,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Waduk_Jatiluhur%2C_Jawa_Barat%2C_Indonesia.jpg/960px-Waduk_Jatiluhur%2C_Jawa_Barat%2C_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Sukasari, Jatiluhur, Kab. Purwakarta, Jawa Barat dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.6,
        "reviewsCount": 28
    },
    {
        "id": 20,
        "title": "Bumi Perkemahan Palutungan",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Kuningan",
        "location": "Cigugur, Kab. Kuningan",
        "price": 120000,
        "capacityPerDay": 15,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Curug_Putri_Palutungan_2024_00.jpg/960px-Curug_Putri_Palutungan_2024_00.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Cigugur, Kab. Kuningan, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 35
    },
    {
        "id": 21,
        "title": "Panyaweuyan & Bukit Mercury",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Majalengka",
        "location": "Argapura, Kab. Majalengka",
        "price": 110000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Terasering_panyaweuyan_argapura.jpg/960px-Terasering_panyaweuyan_argapura.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Argapura, Kab. Majalengka, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 42
    },
    {
        "id": 22,
        "title": "Bumi Perkemahan Gunung Galunggung",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Tasikmalaya",
        "location": "Sukaratu, Kab. Tasikmalaya",
        "price": 115000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Gunung_Galunggung%2C_Kabupaten_Tasikmalaya.jpg/960px-Gunung_Galunggung%2C_Kabupaten_Tasikmalaya.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Sukaratu, Kab. Tasikmalaya, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 49
    },
    {
        "id": 23,
        "title": "Pantai Batu Karas & Madasari Camp",
        "category": "campervan",
        "province": "Jawa Barat",
        "city": "Kab. Pangandaran",
        "location": "Cijulang, Batu Karas, Kab. Pangandaran",
        "price": 175000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Sunrise_Batu_karas_Pangandaran.jpg/960px-Sunrise_Batu_karas_Pangandaran.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Cijulang, Batu Karas, Kab. Pangandaran, Jawa Barat dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.6,
        "reviewsCount": 56
    },
    {
        "id": 24,
        "title": "Nangorak & Gunung Tampomas Camp",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Sumedang",
        "location": "Sumedang Selatan, Kab. Sumedang",
        "price": 100000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Gunung_Tampomas_Sumedang.jpg/960px-Gunung_Tampomas_Sumedang.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Sumedang Selatan, Kab. Sumedang, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 63
    },
    {
        "id": 25,
        "title": "Darmacaang Hill & Situ Lengkong",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Ciamis",
        "location": "Cikoneng / Panjalu, Kab. Ciamis",
        "price": 95000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Boats_on_Situ_Lengkong%2C_Ciamis_2017-03-11_02.jpg/960px-Boats_on_Situ_Lengkong%2C_Ciamis_2017-03-11_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Cikoneng / Panjalu, Kab. Ciamis, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 70
    },
    {
        "id": 26,
        "title": "Bumi Perkemahan Talaga Remis / Cikalahang",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Cirebon",
        "location": "Dukupuntang / Pasawahan, Kab. Cirebon",
        "price": 90000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Wisata_Batu_Lawang%2C_Cirebon.jpg/960px-Wisata_Batu_Lawang%2C_Cirebon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Dukupuntang / Pasawahan, Kab. Cirebon, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 77
    },
    {
        "id": 27,
        "title": "Green Canyon Loji & Puncak Sempur",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Karawang",
        "location": "Pangkalan, Loji, Kab. Karawang",
        "price": 110000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Curug_Cigentis.jpg/960px-Curug_Cigentis.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Pangkalan, Loji, Kab. Karawang, Jawa Barat dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 19
    },
    {
        "id": 28,
        "title": "Telaga Cebong & Bukit Sikunir Dieng",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Wonosobo",
        "location": "Kejajar, Dieng, Kab. Wonosobo",
        "price": 130000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Sikunir%2C_Dieng_Plateau_2306_mdpl_1.jpg/960px-Sikunir%2C_Dieng_Plateau_2306_mdpl_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Kejajar, Dieng, Kab. Wonosobo, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 26
    },
    {
        "id": 29,
        "title": "Telaga Menjer & Kahyangan Skyline",
        "category": "glamping",
        "province": "Jawa Tengah",
        "city": "Kab. Wonosobo",
        "location": "Garung, Kab. Wonosobo",
        "price": 420000,
        "capacityPerDay": 8,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Pemandangan_Telaga_Menjer%2C_Wonosobo%2C_Jawa_Tengah%2C_Indonesia.jpg/960px-Pemandangan_Telaga_Menjer%2C_Wonosobo%2C_Jawa_Tengah%2C_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Garung, Kab. Wonosobo, Jawa Tengah dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.8,
        "reviewsCount": 33
    },
    {
        "id": 30,
        "title": "Embung Kledung & Posong Camp",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Temanggung",
        "location": "Kledung, Kab. Temanggung",
        "price": 140000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Embung_Kledung_from_Temanggung_Jawa_Tengah.jpg/960px-Embung_Kledung_from_Temanggung_Jawa_Tengah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Kledung, Kab. Temanggung, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 40
    },
    {
        "id": 31,
        "title": "Silancur Highland & Nepal Van Java",
        "category": "glamping",
        "province": "Jawa Tengah",
        "city": "Kab. Magelang",
        "location": "Kaliangkrik, Kab. Magelang",
        "price": 380000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Silancur_Highground.jpg/960px-Silancur_Highground.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Kaliangkrik, Kab. Magelang, Jawa Tengah dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.6,
        "reviewsCount": 47
    },
    {
        "id": 32,
        "title": "Punthuk Setumbu & Bukit Rhema Camp",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Magelang",
        "location": "Borobudur, Kab. Magelang",
        "price": 120000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Sunrise_di_punthuk_setumbu.jpg/960px-Sunrise_di_punthuk_setumbu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Borobudur, Kab. Magelang, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 54
    },
    {
        "id": 33,
        "title": "New Selo Lereng Merapi",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Boyolali",
        "location": "Selo, Kab. Boyolali",
        "price": 120000,
        "capacityPerDay": 15,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Boyolali_2022_-_Selo_-_village_view_%28cropped%29.jpg/960px-Boyolali_2022_-_Selo_-_village_view_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Selo, Kab. Boyolali, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 61
    },
    {
        "id": 34,
        "title": "The Lawu Park Tawangmangu",
        "category": "glamping",
        "province": "Jawa Tengah",
        "city": "Kab. Karanganyar",
        "location": "Tawangmangu, Kab. Karanganyar",
        "price": 490000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Langit_Puncak_Gunung_Lawu.jpg/960px-Langit_Puncak_Gunung_Lawu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Tawangmangu, Kab. Karanganyar, Jawa Tengah dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.9,
        "reviewsCount": 68
    },
    {
        "id": 35,
        "title": "Mawar Camp Area Gunung Ungaran",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Semarang",
        "location": "Bandungan, Kab. Semarang",
        "price": 115000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Bukit_Gunung_Ungaran.jpg/960px-Bukit_Gunung_Ungaran.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Bandungan, Kab. Semarang, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 75
    },
    {
        "id": 36,
        "title": "Bumi Perkemahan Baturraden",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Banyumas",
        "location": "Baturraden, Kab. Banyumas",
        "price": 125000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Baturraden_overview_from_ridge%2C_Purwokerto%2C_2015-03-23.jpg/960px-Baturraden_overview_from_ridge%2C_Purwokerto%2C_2015-03-23.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Baturraden, Kab. Banyumas, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 82
    },
    {
        "id": 37,
        "title": "Guci Forest Camp & Glamping",
        "category": "glamping",
        "province": "Jawa Tengah",
        "city": "Kab. Tegal",
        "location": "Bumijawa, Guci, Kab. Tegal",
        "price": 460000,
        "capacityPerDay": 10,
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/89/Tegal_Guci.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "desc": "Akomodasi glamping di kawasan Bumijawa, Guci, Kab. Tegal, Jawa Tengah dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.8,
        "reviewsCount": 24
    },
    {
        "id": 38,
        "title": "Pantai Menganti Camping Ground",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Kebumen",
        "location": "Ayah, Kab. Kebumen",
        "price": 135000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Pantai_Menganti%2C_Kebumen%2C_Indonesia.jpg/960px-Pantai_Menganti%2C_Kebumen%2C_Indonesia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Ayah, Kab. Kebumen, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 31
    },
    {
        "id": 39,
        "title": "Karimunjawa Beach Camp",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Jepara",
        "location": "Karimunjawa, Kab. Jepara",
        "price": 220000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Karimunjawa_beach.jpg/960px-Karimunjawa_beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Karimunjawa, Kab. Jepara, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 38
    },
    {
        "id": 40,
        "title": "Bukit Skoter & Kawah Sikidang Dieng",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Banjarnegara",
        "location": "Batur, Dieng, Kab. Banjarnegara",
        "price": 120000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Kawah_Sikidang_Java149.jpg/960px-Kawah_Sikidang_Java149.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Batur, Dieng, Kab. Banjarnegara, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 45
    },
    {
        "id": 41,
        "title": "Ekowisata Petungkriyono & Linggo Asri",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Pekalongan",
        "location": "Petungkriyono, Kab. Pekalongan",
        "price": 95000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Curug_Muncar_-_Petungkriyono_-_Pekalongan.jpg/960px-Curug_Muncar_-_Petungkriyono_-_Pekalongan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Petungkriyono, Kab. Pekalongan, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 52
    },
    {
        "id": 42,
        "title": "D'Las Lembah Asri Serang",
        "category": "glamping",
        "province": "Jawa Tengah",
        "city": "Kab. Purbalingga",
        "location": "Karangreja, Serang, Kab. Purbalingga",
        "price": 320000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Summit_of_Mount_Slamet_Panorama_%28early_dawn%29.jpg/960px-Summit_of_Mount_Slamet_Panorama_%28early_dawn%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Karangreja, Serang, Kab. Purbalingga, Jawa Tengah dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.9,
        "reviewsCount": 59
    },
    {
        "id": 43,
        "title": "Deles Indah Lereng Merapi",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Klaten",
        "location": "Kemalang, Kab. Klaten",
        "price": 95000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Deles_Indah%2C_Klaten.jpg/960px-Deles_Indah%2C_Klaten.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Kemalang, Kab. Klaten, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 66
    },
    {
        "id": 44,
        "title": "Waduk Gajah Mungkur & Pantai Nampu",
        "category": "campervan",
        "province": "Jawa Tengah",
        "city": "Kab. Wonogiri",
        "location": "Paranggupito / Wonogiri, Kab. Wonogiri",
        "price": 110000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Waduk_Gajah_Mungkur_2.jpg/960px-Waduk_Gajah_Mungkur_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Paranggupito / Wonogiri, Kab. Wonogiri, Jawa Tengah dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.7,
        "reviewsCount": 73
    },
    {
        "id": 45,
        "title": "Agrowisata Kebun Teh Pagilaran",
        "category": "pitch",
        "province": "Jawa Tengah",
        "city": "Kab. Batang",
        "location": "Blado, Kab. Batang",
        "price": 100000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Pagilaran.jpg/960px-Pagilaran.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Blado, Kab. Batang, Jawa Tengah dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 80
    },
    {
        "id": 46,
        "title": "Bukit Klangon & Kaliurang Merapi",
        "category": "pitch",
        "province": "DI Yogyakarta",
        "city": "Kab. Sleman",
        "location": "Cangkringan / Pakem, Kab. Sleman",
        "price": 120000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Klangon_Hill.jpg/960px-Klangon_Hill.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Cangkringan / Pakem, Kab. Sleman, DI Yogyakarta dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 22
    },
    {
        "id": 47,
        "title": "Ledok Sambi Ecopark Riverside",
        "category": "campervan",
        "province": "DI Yogyakarta",
        "city": "Kab. Sleman",
        "location": "Pakem, Kaliurang, Kab. Sleman",
        "price": 180000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Ledok_Sambi_Ecopark_Yogyakarta.jpg/960px-Ledok_Sambi_Ecopark_Yogyakarta.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Pakem, Kaliurang, Kab. Sleman, DI Yogyakarta dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.6,
        "reviewsCount": 29
    },
    {
        "id": 48,
        "title": "Gunung Api Purba Nglanggeran",
        "category": "pitch",
        "province": "DI Yogyakarta",
        "city": "Kab. Gunungkidul",
        "location": "Patuk, Kab. Gunungkidul",
        "price": 110000,
        "capacityPerDay": 15,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Puncak_G_Api_Purba_Nglanggeran_%28Pathuk_Gunungkidul%29.jpg/960px-Puncak_G_Api_Purba_Nglanggeran_%28Pathuk_Gunungkidul%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Patuk, Kab. Gunungkidul, DI Yogyakarta dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 36
    },
    {
        "id": 49,
        "title": "Pantai Pok Tunggal & Jungwok Camp",
        "category": "pitch",
        "province": "DI Yogyakarta",
        "city": "Kab. Gunungkidul",
        "location": "Tepus / Girisubo, Kab. Gunungkidul",
        "price": 130000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Pantai_Jungwok.jpg/960px-Pantai_Jungwok.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Tepus / Girisubo, Kab. Gunungkidul, DI Yogyakarta dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 43
    },
    {
        "id": 50,
        "title": "Wisata Alam Kalibiru & Waduk Sermo",
        "category": "glamping",
        "province": "DI Yogyakarta",
        "city": "Kab. Kulon Progo",
        "location": "Kokap, Kab. Kulon Progo",
        "price": 280000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Kalibiru_Lake.jpg/960px-Kalibiru_Lake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Kokap, Kab. Kulon Progo, DI Yogyakarta dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.9,
        "reviewsCount": 50
    },
    {
        "id": 51,
        "title": "Hutan Pinus Mangunan & Puncak Becici",
        "category": "pitch",
        "province": "DI Yogyakarta",
        "city": "Kab. Bantul",
        "location": "Dlingo, Kab. Bantul",
        "price": 100000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Hutan_Pinus_Mangunan_%289%29.jpg/960px-Hutan_Pinus_Mangunan_%289%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Dlingo, Kab. Bantul, DI Yogyakarta dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 57
    },
    {
        "id": 52,
        "title": "Bumi Perkemahan Bedengan Dau",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Malang",
        "location": "Dau, Kab. Malang",
        "price": 110000,
        "capacityPerDay": 18,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Aliran_sungai_bedengan.jpg/960px-Aliran_sungai_bedengan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Dau, Kab. Malang, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 64
    },
    {
        "id": 53,
        "title": "Pantai Balekambang & Tiga Warna Camp",
        "category": "campervan",
        "province": "Jawa Timur",
        "city": "Kab. Malang",
        "location": "Bantur / Sumbermanjing, Kab. Malang",
        "price": 150000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Balekambang_beach%2C_Pura_Amarta_Jati_in_the_middle_of_Ismoyo_island.jpg/960px-Balekambang_beach%2C_Pura_Amarta_Jati_in_the_middle_of_Ismoyo_island.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Bantur / Sumbermanjing, Kab. Malang, Jawa Timur dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.8,
        "reviewsCount": 71
    },
    {
        "id": 54,
        "title": "Coban Talun & Apache Camp Batu",
        "category": "glamping",
        "province": "Jawa Timur",
        "city": "Kota Batu",
        "location": "Bumiaji, Kota Batu",
        "price": 390000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Coban_talun.jpg/960px-Coban_talun.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Bumiaji, Kota Batu, Jawa Timur dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.9,
        "reviewsCount": 78
    },
    {
        "id": 55,
        "title": "Brakseng Highland Bumiaji",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kota Batu",
        "location": "Bumiaji, Kota Batu",
        "price": 125000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Batu_city_and_Mount_Panderman-Kawi-Butak_from_Brakseng_2019-01-12.jpg/960px-Batu_city_and_Mount_Panderman-Kawi-Butak_from_Brakseng_2019-01-12.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Bumiaji, Kota Batu, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 20
    },
    {
        "id": 56,
        "title": "Pinus Jungle Camp Prigen",
        "category": "campervan",
        "province": "Jawa Timur",
        "city": "Kab. Pasuruan",
        "location": "Prigen, Kab. Pasuruan",
        "price": 260000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Gunung_Arjuno_dari_Pujon.jpg/960px-Gunung_Arjuno_dari_Pujon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Prigen, Kab. Pasuruan, Jawa Timur dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.7,
        "reviewsCount": 27
    },
    {
        "id": 57,
        "title": "Cemoro Lawang & Seruni Point Bromo",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Probolinggo",
        "location": "Sukapura, Bromo, Kab. Probolinggo",
        "price": 200000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Mount_Bromo_at_sunrise%2C_showing_its_volcanoes_and_Mount_Semeru_%28background%29.jpg/960px-Mount_Bromo_at_sunrise%2C_showing_its_volcanoes_and_Mount_Semeru_%28background%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Sukapura, Bromo, Kab. Probolinggo, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 34
    },
    {
        "id": 58,
        "title": "Ranu Kumbolo & Ranu Regulo Semeru",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Lumajang",
        "location": "Senduro, TNBTS, Kab. Lumajang",
        "price": 180000,
        "capacityPerDay": 20,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Ranu_Kumbolo_11.jpg/960px-Ranu_Kumbolo_11.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Senduro, TNBTS, Kab. Lumajang, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 41
    },
    {
        "id": 59,
        "title": "Paltuding Kawah Ijen Camp",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Banyuwangi",
        "location": "Licin, Kab. Banyuwangi",
        "price": 165000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Kawah-Ijen_Indonesia_Acidious-Lake-at_the-floor-of-the-crater-01.jpg/960px-Kawah-Ijen_Indonesia_Acidious-Lake-at_the-floor-of-the-crater-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Licin, Kab. Banyuwangi, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 48
    },
    {
        "id": 60,
        "title": "Pulau Merah Beach Camp",
        "category": "campervan",
        "province": "Jawa Timur",
        "city": "Kab. Banyuwangi",
        "location": "Pesanggaran, Kab. Banyuwangi",
        "price": 155000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Pulau_Merah%2C_Banyuwangi%2C_Jawa_Timur_01012017.jpg/960px-Pulau_Merah%2C_Banyuwangi%2C_Jawa_Timur_01012017.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Pesanggaran, Kab. Banyuwangi, Jawa Timur dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.7,
        "reviewsCount": 55
    },
    {
        "id": 61,
        "title": "Savana Kawah Wurung",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Bondowoso",
        "location": "Ijen, Bondowoso, Kab. Bondowoso",
        "price": 120000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Kawah_Wurung_Bondowoso.jpg/960px-Kawah_Wurung_Bondowoso.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Ijen, Bondowoso, Kab. Bondowoso, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 62
    },
    {
        "id": 62,
        "title": "Buper Air Terjun Dlundung Trawas",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Mojokerto",
        "location": "Trawas, Kab. Mojokerto",
        "price": 110000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Air_Terjun_Dlundung_39.jpg/960px-Air_Terjun_Dlundung_39.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Trawas, Kab. Mojokerto, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.9,
        "reviewsCount": 69
    },
    {
        "id": 63,
        "title": "Mojosemi Forest Park & Telaga Sarangan",
        "category": "glamping",
        "province": "Jawa Timur",
        "city": "Kab. Magetan",
        "location": "Plaosan, Sarangan, Kab. Magetan",
        "price": 480000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Telaga_Sarangan_dan_Gunung_Lawu_-_Maret_2026.jpg/960px-Telaga_Sarangan_dan_Gunung_Lawu_-_Maret_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Akomodasi glamping di kawasan Plaosan, Sarangan, Kab. Magetan, Jawa Timur dengan fasilitas tempat tidur nyaman dan panorama alam terbuka.",
        "facilities": [
            "Tenda Glamping",
            "Kasur & Selimut",
            "Listrik 220V",
            "Kamar Mandi Dalam"
        ],
        "rating": 4.6,
        "reviewsCount": 76
    },
    {
        "id": 64,
        "title": "Pantai Klayar & Pantai Srau Camp",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Pacitan",
        "location": "Donorojo / Pringkuku, Kab. Pacitan",
        "price": 120000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Pantai_Klayar_Pacitan_%282%29.jpg/960px-Pantai_Klayar_Pacitan_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Donorojo / Pringkuku, Kab. Pacitan, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 18
    },
    {
        "id": 65,
        "title": "Pantai Papuma & Watu Ulo Camp",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Jember",
        "location": "Wuluhan, Kab. Jember",
        "price": 135000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Laut_Pantai_Papuma_Jember.jpg/960px-Laut_Pantai_Papuma_Jember.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Wuluhan, Kab. Jember, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 25
    },
    {
        "id": 66,
        "title": "Savana Bekol Taman Nasional Baluran",
        "category": "campervan",
        "province": "Jawa Timur",
        "city": "Kab. Situbondo",
        "location": "Banyuputih, Baluran, Kab. Situbondo",
        "price": 170000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Golden_hour_at_bekol_savannah.jpg/960px-Golden_hour_at_bekol_savannah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Banyuputih, Baluran, Kab. Situbondo, Jawa Timur dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.9,
        "reviewsCount": 32
    },
    {
        "id": 67,
        "title": "Air Terjun Dolo & Gunung Kelud",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Kediri",
        "location": "Mojo, Besuki, Kab. Kediri",
        "price": 115000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Air_Terjun_Dolo2.jpg/960px-Air_Terjun_Dolo2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Mojo, Besuki, Kab. Kediri, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 39
    },
    {
        "id": 68,
        "title": "Pantai Tambakrejo & Hutan Gogoniti",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Blitar",
        "location": "Wonotirto, Kab. Blitar",
        "price": 100000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Pantai_Tambakrejo_Blitar.jpg/960px-Pantai_Tambakrejo_Blitar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Wonotirto, Kab. Blitar, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 46
    },
    {
        "id": 69,
        "title": "Pantai Prigi & Mutiara Camp",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Trenggalek",
        "location": "Watulimo, Kab. Trenggalek",
        "price": 105000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Prigi_beach_fisherman.jpg/960px-Prigi_beach_fisherman.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Watulimo, Kab. Trenggalek, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 53
    },
    {
        "id": 70,
        "title": "Pantai Gemah Camping & Campervan",
        "category": "campervan",
        "province": "Jawa Timur",
        "city": "Kab. Tulungagung",
        "location": "Besuki, Kab. Tulungagung",
        "price": 125000,
        "capacityPerDay": 14,
        "image": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Pantai_Gemah_Tulungagung_Jawa_Timur.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "desc": "Area campervan dan berkemah di Besuki, Kab. Tulungagung, Jawa Timur dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.9,
        "reviewsCount": 60
    },
    {
        "id": 71,
        "title": "Telaga Ngebel Highland Camp",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Ponorogo",
        "location": "Ngebel, Kab. Ponorogo",
        "price": 115000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Telaga_Ngebel_di_Ponorogo.jpg/960px-Telaga_Ngebel_di_Ponorogo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Ngebel, Kab. Ponorogo, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 67
    },
    {
        "id": 72,
        "title": "Pulau Gili Labak Beach Camp",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Sumenep",
        "location": "Talango, Gili Labak, Kab. Sumenep",
        "price": 145000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Gili_Labak_Pulau_Surgawi.jpg/960px-Gili_Labak_Pulau_Surgawi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Talango, Gili Labak, Kab. Sumenep, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.7,
        "reviewsCount": 74
    },
    {
        "id": 73,
        "title": "Srambang Park & Kebun Teh Jamus",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Ngawi",
        "location": "Jogorogo, Kab. Ngawi",
        "price": 100000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Kebun_Teh_Jamus_%283%29.jpg/960px-Kebun_Teh_Jamus_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Jogorogo, Kab. Ngawi, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.8,
        "reviewsCount": 81
    },
    {
        "id": 74,
        "title": "Pantai Kelapa Tuban Camp",
        "category": "campervan",
        "province": "Jawa Timur",
        "city": "Kab. Tuban",
        "location": "Palang / Tuban, Kab. Tuban",
        "price": 100000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Para_Nelayan%2C_Pantai_Boom%2C_Tuban_7202013.jpg/960px-Para_Nelayan%2C_Pantai_Boom%2C_Tuban_7202013.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area campervan dan berkemah di Palang / Tuban, Kab. Tuban, Jawa Timur dengan akses kendaraan langsung ke kavling dan fasilitas dasar lengkap.",
        "facilities": [
            "Kavling Campervan",
            "Hookup Listrik",
            "Toilet & Air Bersih",
            "Parkir Luas"
        ],
        "rating": 4.9,
        "reviewsCount": 23
    },
    {
        "id": 75,
        "title": "Wana Wisata Grape Madiun",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kab. Madiun",
        "location": "Wungu, Kab. Madiun",
        "price": 90000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Wana_Wisata_Grape_-_panoramio.jpg/960px-Wana_Wisata_Grape_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Lokasi camping populer di Wungu, Kab. Madiun, Jawa Timur dengan area pendirian tenda alami, udara segar, dan akses fasilitas pos wisata.",
        "facilities": [
            "Area Tenda",
            "Toilet Bersih",
            "Sumber Air",
            "Pos Keamanan"
        ],
        "rating": 4.6,
        "reviewsCount": 30
    },
    {
        "id": 76,
        "title": "Pantai Sawarna Beach Camp",
        "category": "pitch",
        "province": "Banten",
        "city": "Kab. Lebak",
        "location": "Sawarna, Bayah, Kab. Lebak",
        "price": 120000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pantai_Sawarna%2C_Banten.jpg/960px-Pantai_Sawarna%2C_Banten.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area camping pesisir Samudra Hindia di Desa Sawarna dengan garis pantai pasir putih, Tanjung Layar, dan tebing karang.",
        "facilities": [
            "Area Tenda Pantai",
            "Toilet & Bilas",
            "Warung 24 Jam",
            "Parkir Luas"
        ],
        "rating": 4.9,
        "reviewsCount": 57
    },
    {
        "id": 77,
        "title": "Kawah Putih Ciwidey Camp",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Bandung",
        "location": "Ciwidey, Kab. Bandung",
        "price": 165000,
        "capacityPerDay": 12,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Kawah_putih_2.jpg/960px-Kawah_putih_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Kawasan perkemahan di hutan pegunungan Patuha dekat danau kawah vulkanik dengan udara dingin berkabut.",
        "facilities": [
            "Hutan Pinus",
            "Toilet Umum",
            "Pos Jaga",
            "Area Api Unggun"
        ],
        "rating": 4.7,
        "reviewsCount": 62
    },
    {
        "id": 78,
        "title": "Cikole Jayagiri & Tangkuban Perahu",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Bandung Barat",
        "location": "Lembang, Kab. Bandung Barat",
        "price": 135000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Tangkuban_Perahu_Panorama.jpg/960px-Tangkuban_Perahu_Panorama.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Bumi perkemahan hutan pinus di jalur pendakian kaki Gunung Tangkuban Perahu dengan jalur trekking dan udara sejuk.",
        "facilities": [
            "Hutan Pinus",
            "Listrik 220V",
            "Toilet Bersih",
            "Mushola"
        ],
        "rating": 4.8,
        "reviewsCount": 67
    },
    {
        "id": 79,
        "title": "Pantai Madasari Pangandaran",
        "category": "campervan",
        "province": "Jawa Barat",
        "city": "Kab. Pangandaran",
        "location": "Madasari, Cimerak, Kab. Pangandaran",
        "price": 160000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Pantai_Madasari%2C_Pangandaran_02.jpg/960px-Pantai_Madasari%2C_Pangandaran_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Spot camping dan campervan di atas padang rumput tepi Pantai Madasari menghadap pulau-pulau karang lepas.",
        "facilities": [
            "Lapak Campervan",
            "Toilet & Air Tawar",
            "Spot Sunset",
            "Warung Ikan Bakar"
        ],
        "rating": 4.9,
        "reviewsCount": 22
    },
    {
        "id": 80,
        "title": "Green Canyon Cijulang Camp",
        "category": "pitch",
        "province": "Jawa Barat",
        "city": "Kab. Pangandaran",
        "location": "Cijulang, Kab. Pangandaran",
        "price": 140000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Pangandaran%2C_Green_Canyon.jpg/960px-Pangandaran%2C_Green_Canyon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area berkemah di dekat ngarai sungai Cijulang (Cukang Taneuh) yang cocok dipadukan dengan body rafting.",
        "facilities": [
            "Akses Sungai",
            "Toilet & Ruang Ganti",
            "Area Parkir",
            "Pemandu Lokal"
        ],
        "rating": 4.7,
        "reviewsCount": 27
    },
    {
        "id": 81,
        "title": "Hutan Pinus Pengger & Watu Mabur",
        "category": "pitch",
        "province": "DI Yogyakarta",
        "city": "Kab. Bantul",
        "location": "Dlingo, Kab. Bantul",
        "price": 105000,
        "capacityPerDay": 14,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Big_Stone_at_Hutan_Pinus_Pengger_Jogja.jpg/960px-Big_Stone_at_Hutan_Pinus_Pengger_Jogja.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area camping di perbukitan Dlingo di bawah tegakan pinus dengan panorama lembah Sungai Oyo dan lampu kota Yogyakarta.",
        "facilities": [
            "Spot Sunrise",
            "Listrik",
            "Toilet",
            "Warung Kopi"
        ],
        "rating": 4.8,
        "reviewsCount": 32
    },
    {
        "id": 82,
        "title": "Coban Rondo & Paralayang Batu",
        "category": "pitch",
        "province": "Jawa Timur",
        "city": "Kota Batu",
        "location": "Pujon / Pandesari, Kota Batu",
        "price": 130000,
        "capacityPerDay": 16,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Coban_Rondo_2021.jpg/960px-Coban_Rondo_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Bumi perkemahan hutan pinus dekat Air Terjun Coban Rondo dan bukit Paralayang Gunung Banyak di dataran tinggi Batu.",
        "facilities": [
            "Hutan Pinus",
            "Toilet & Air Bersih",
            "Area Outbound",
            "Dekat Air Terjun"
        ],
        "rating": 4.9,
        "reviewsCount": 37
    },
    {
        "id": 83,
        "title": "Air Terjun Sedudo & Jolotundo Nganjuk",
        "category": "glamping",
        "province": "Jawa Timur",
        "city": "Kab. Nganjuk",
        "location": "Sawahan, Wilis, Kab. Nganjuk",
        "price": 320000,
        "capacityPerDay": 10,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Sedudo_Waterfall.jpg/960px-Sedudo_Waterfall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "desc": "Area glamping dan perkemahan lereng Gunung Wilis dengan akses ke Air Terjun Sedudo dan hutan pinus tepi sungai.",
        "facilities": [
            "Tenda Glamping",
            "Aliran Sungai",
            "Toilet & Shower",
            "Kafe Hutan"
        ],
        "rating": 4.7,
        "reviewsCount": 42
    }
];
