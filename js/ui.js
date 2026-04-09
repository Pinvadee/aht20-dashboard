import { calcPsychrometrics, formatChartTime, dayColors } from './psychrometrics.js';

/**
 * Update all UI elements and charts for one sensor panel.
 * @param {Array}   dataArray  - Sorted array of sensor records
 * @param {string}  suffix     - '1' (left) or '2' (right)
 * @param {boolean} isLeft     - true = Outdoor (pleng), false = Indoor (penguin)
 * @param {object}  charts     - { left: {tr,th,cf,ps}, right: {tr,th,cf,ps} }
 */
export function updateUI(dataArray, suffix, isLeft, charts) {
    if (!dataArray || dataArray.length === 0) return;

    const latest = dataArray[dataArray.length - 1];
    const temp     = isLeft ? latest.temp      : latest.Temperature;
    const rh       = isLeft ? latest.rh        : latest.Humidity;
    const unixTime = isLeft ? latest.unix       : latest.Timestamp;

    const calc = calcPsychrometrics(temp, rh);

    // --- DateTime display ---
    const d    = new Date(unixTime * 1000);
    const dd   = String(d.getUTCDate()).padStart(2, '0');
    const mm   = String(d.getUTCMonth() + 1).padStart(2, '0');
    const yyyy = d.getUTCFullYear() + 543; // Buddhist Era
    const hh   = String(d.getUTCHours()).padStart(2, '0');
    const min  = String(d.getUTCMinutes()).padStart(2, '0');
    const ss   = String(d.getUTCSeconds()).padStart(2, '0');

    document.getElementById(`datetime-container-${suffix}`).style.display = 'flex';
    const dateBox = document.getElementById(`date-box-${suffix}`);
    dateBox.innerText = `${dd}/${mm}/${yyyy}`;
    dateBox.style     = dayColors[d.getUTCDay()];
    document.getElementById(`time-box-${suffix}`).innerText = `${hh}:${min}:${ss}`;

    // --- Metric value cards ---
    const set = (id, val, unit) => {
        document.getElementById(`val-${id}-${suffix}`).innerHTML =
            `${val} <span class="val-unit">${unit}</span>`;
    };
    set('temp', temp.toFixed(2),      '°C');
    set('rh',   rh.toFixed(2),        '%');
    set('hr',   calc.HR.toFixed(2),   'g/kg');
    set('wb',   calc.WB.toFixed(2),   '°C');
    set('dp',   calc.DP.toFixed(2),   '°C');
    set('h',    calc.h.toFixed(2),    'kJ/kg');
    set('rho',  calc.rho.toFixed(3),  'kg/m³');
    set('v',    calc.v.toFixed(3),    'm³/kg');
    set('hi',   calc.HI.toFixed(2),   '°C');
    document.getElementById(`val-tc-${suffix}`).innerText = calc.tcText;
    document.getElementById(`val-sc-${suffix}`).innerText = calc.scText;

    // --- Update psychrometric chart current-point (dataset index 5) ---
    const ch = isLeft ? charts.left : charts.right;
    ch.ps.data.datasets[5].data = [{ x: temp, y: calc.HR }];
    ch.ps.update();

    // --- Build trend arrays ---
    const lbls = [], dTemp = [], dRh = [], dDp = [], dHi = [], dh = [], drho = [], dtc = [], dsc = [];
    dataArray.forEach(row => {
        const rt = isLeft ? row.temp      : row.Temperature;
        const rr = isLeft ? row.rh        : row.Humidity;
        const ru = isLeft ? row.unix      : row.Timestamp;
        const c  = calcPsychrometrics(rt, rr);

        lbls.push(formatChartTime(ru));
        dTemp.push(rt);   dRh.push(rr);
        dDp.push(c.DP);   dHi.push(c.HI);
        dh.push(c.h);     drho.push(c.rho);
        dtc.push(c.tcVal); dsc.push(c.scVal);
    });

    // Temp & RH
    ch.tr.data.labels           = lbls;
    ch.tr.data.datasets[0].data = dTemp;
    ch.tr.data.datasets[1].data = dRh;
    ch.tr.update();

    // Thermo (HI, DP, Enthalpy)
    ch.th.data.labels           = lbls;
    ch.th.data.datasets[0].data = dHi;
    ch.th.data.datasets[1].data = dDp;
    ch.th.data.datasets[2].data = dh;
    ch.th.update();

    // Comfort (density, tcVal, scVal)
    ch.cf.data.labels           = lbls;
    ch.cf.data.datasets[0].data = drho;
    ch.cf.data.datasets[1].data = dtc;
    ch.cf.data.datasets[2].data = dsc;
    ch.cf.update();
}
