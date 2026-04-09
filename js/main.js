import { ref, query, limitToLast, get } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";
import { db1, db2 }      from './config.js';
import { createCharts }  from './charts.js';
import { updateUI }      from './ui.js';

// ── Initialise charts for both panels ─────────────────────────────────────────
const charts = {
    left:  createCharts('1'),
    right: createCharts('2')
};

// ── Data fetchers ──────────────────────────────────────────────────────────────
async function fetchLeft() {
    try {
        const snapshot = await get(query(ref(db1, 'AHT20'), limitToLast(300)));
        if (snapshot.exists()) {
            const data = [];
            snapshot.forEach(child => data.push(child.val()));
            data.sort((a, b) => a.unix - b.unix);
            updateUI(data, '1', true, charts);
        }
    } catch (err) {
        console.error('[DB1] Fetch error:', err);
    }
}

async function fetchRight() {
    try {
        const snapshot = await get(query(ref(db2, 'SensorData'), limitToLast(300)));
        if (snapshot.exists()) {
            const data = [];
            snapshot.forEach(child => data.push(child.val()));
            data.sort((a, b) => a.Timestamp - b.Timestamp);
            updateUI(data, '2', false, charts);
        }
    } catch (err) {
        console.error('[DB2] Fetch error:', err);
    }
}

// ── Export dashboard as PNG ────────────────────────────────────────────────────
window.exportToPNG = function () {
    const target = document.getElementById('dashboard-container');
    window.scrollTo(0, 0);
    html2canvas(target, {
        scale: 1.5,
        useCORS: true,
        backgroundColor: '#ffffff'
    }).then(canvas => {
        const link      = document.createElement('a');
        link.download   = 'AHT20_Dual_Report.png';
        link.href       = canvas.toDataURL('image/png');
        link.click();
    });
};

// ── Initial fetch + polling every 5 s ─────────────────────────────────────────
fetchLeft();
fetchRight();
setInterval(() => { fetchLeft(); fetchRight(); }, 5_000);
