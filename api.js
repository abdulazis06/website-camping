// api.js - Jembatan frontend ke backend
const API_BASE = 'http://localhost:3000/api';

async function fetchCampsites() {
    try {
        const response = await fetch(`${API_BASE}/campsites`);
        if (!response.ok) throw new Error('Gagal mengambil data campsite');
        return await response.json();
    } catch (error) {
        console.error('Error fetching campsites:', error);
        return []; // Fallback ke array kosong jika server down
    }
}
