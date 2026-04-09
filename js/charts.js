import { calcPsychrometrics } from './psychrometrics.js';

const COMMON_OPTIONS = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    plugins: { legend: { display: false } }
};

/**
 * Create all four charts for a sensor panel.
 * @param {string} suffix - '1' for left panel, '2' for right panel
 * @returns {{ tr: Chart, th: Chart, cf: Chart, ps: Chart }}
 */
export function createCharts(suffix) {
    Chart.defaults.font.size = 10;

    // Temperature & RH trend
    const tr = new Chart(document.getElementById('tempRhChart' + suffix), {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                { label: 'Temp (°C)', borderColor: '#ef4444', borderWidth: 1.5, pointRadius: 0, data: [], yAxisID: 'y' },
                { label: 'RH (%)',    borderColor: '#3b82f6', borderWidth: 1.5, pointRadius: 0, data: [], yAxisID: 'y1' }
            ]
        },
        options: {
            ...COMMON_OPTIONS,
            scales: {
                x:  { ticks: { maxTicksLimit: 8 } },
                y:  { position: 'left' },
                y1: { position: 'right' }
            }
        }
    });

    // Thermo trend (HI, DP, Enthalpy)
    const th = new Chart(document.getElementById('thermoChart' + suffix), {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                { label: 'Heat Index', borderColor: '#f97316', borderWidth: 1, pointRadius: 0, data: [] },
                { label: 'Dew Point',  borderColor: '#0ea5e9', borderWidth: 1, pointRadius: 0, data: [] },
                { label: 'Enthalpy',   borderColor: '#10b981', borderWidth: 1, pointRadius: 0, data: [], yAxisID: 'yh' }
            ]
        },
        options: {
            ...COMMON_OPTIONS,
            scales: {
                x:  { ticks: { maxTicksLimit: 6 } },
                y:  { position: 'left' },
                yh: { position: 'right' }
            }
        }
    });

    // Comfort trend (density, thermal comfort level, sleep comfort level)
    const cf = new Chart(document.getElementById('comfortChart' + suffix), {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                { label: 'Density (ρ)',     borderColor: '#6366f1', borderWidth: 1,   pointRadius: 0, data: [], yAxisID: 'y' },
                { label: 'Thermal Comfort', borderColor: '#eab308', borderWidth: 1.5, pointRadius: 0, data: [], yAxisID: 'yc', stepper: true },
                { label: 'Sleep Comfort',   borderColor: '#8b5cf6', borderWidth: 1.5, pointRadius: 0, data: [], yAxisID: 'yc', stepper: true }
            ]
        },
        options: {
            ...COMMON_OPTIONS,
            scales: {
                x:  { ticks: { maxTicksLimit: 6 } },
                y:  { position: 'left' },
                yc: { position: 'right', min: 0, max: 6, ticks: { stepSize: 1 } }
            }
        }
    });

    // Psychrometric chart (scatter + RH iso-lines)
    const rhLevels = [100, 80, 60, 40, 20];
    const lineColors = ['#2563eb', '#60a5fa', '#93c5fd', '#bfdbfe', '#e0f2fe'];
    const datasets = rhLevels.map((rh, i) => {
        const pts = [];
        for (let t = 0; t <= 50; t += 5) pts.push({ x: t, y: calcPsychrometrics(t, rh).HR });
        return { label: `RH ${rh}%`, data: pts, borderColor: lineColors[i], borderWidth: 1, fill: false, pointRadius: 0, showLine: true };
    });
    // Current-point marker (index 5 — updated live)
    datasets.push({ label: 'Now', data: [{ x: 0, y: 0 }], backgroundColor: '#ef4444', borderColor: '#b91c1c', pointRadius: 5, type: 'scatter' });

    const ps = new Chart(document.getElementById('psychroChart' + suffix), {
        type: 'scatter',
        data: { datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: { legend: { display: false } },
            scales: { x: { min: 0, max: 50 }, y: { min: 0, max: 30 } }
        }
    });

    return { tr, th, cf, ps };
}
