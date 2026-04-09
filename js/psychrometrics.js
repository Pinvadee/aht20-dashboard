export const P = 101.325; // kPa - atmospheric pressure

export const dayColors = [
    'background-color: #ef4444; color: white;',
    'background-color: #fde047; color: #333;',
    'background-color: #f9a8d4; color: #333;',
    'background-color: #22c55e; color: white;',
    'background-color: #f97316; color: white;',
    'background-color: #3b82f6; color: white;',
    'background-color: #a855f7; color: white;'
];

/**
 * Calculate psychrometric properties from dry-bulb temperature and relative humidity.
 * @param {number} T  - Dry-bulb temperature (°C)
 * @param {number} RH - Relative humidity (%)
 * @returns {object}  - { HR, DP, h, v, rho, WB, HI, tcText, tcVal, scText, scVal }
 */
export function calcPsychrometrics(T, RH) {
    const Pws = 0.61078 * Math.exp((17.27 * T) / (T + 237.3));
    const Pw = Pws * (RH / 100);
    let W = 0.62198 * Pw / (P - Pw);
    if (W < 0) W = 0;

    const HR  = W * 1000; // g/kg
    const alpha = Math.log(Pw / 0.61078);
    const DP  = (237.3 * alpha) / (17.27 - alpha);               // Dew Point °C
    const h   = 1.006 * T + W * (2501 + 1.84 * T);              // Enthalpy kJ/kg
    const v   = (0.287042 * (T + 273.15) / P) * (1 + 1.6078 * W); // Specific volume m³/kg
    const rho = (1 + W) / v;                                     // Density kg/m³

    // Wet-bulb temperature (Stull approximation)
    const WB = T * Math.atan(0.151977 * Math.pow(RH + 8.313659, 0.5))
             + Math.atan(T + RH)
             - Math.atan(RH - 1.676331)
             + 0.00391838 * Math.pow(RH, 1.5) * Math.atan(0.023101 * RH)
             - 4.686035;

    // Heat Index (NWS formula in °F → convert back to °C)
    let TF  = T * 1.8 + 32;
    let HIF = -42.379
            + 2.04901523 * TF
            + 10.14333127 * RH
            - 0.22475541 * TF * RH
            - 0.00683783 * TF * TF
            - 0.05481717 * RH * RH
            + 0.00122874 * TF * TF * RH
            + 0.00085282 * TF * RH * RH
            - 0.00000199 * TF * TF * RH * RH;
    if (HIF < 80) HIF = 0.5 * (TF + 61.0 + ((TF - 68.0) * 1.2) + (RH * 0.094));
    const HI = (HIF - 32) / 1.8;

    // Thermal Comfort classification
    let tcText = "Neutral/Comfortable";
    let tcVal  = 3;
    if      (T > 29)                              { tcText = "Hot (Uncomfortable)"; tcVal = 5; }
    else if (T > 26 || (T > 24 && RH > 70))      { tcText = "Warm/Humid";          tcVal = 4; }
    else if (T >= 23 && T <= 26 && RH >= 40 && RH <= 60) { tcText = "Ideal Comfort"; tcVal = 3; }
    else if (T >= 20 && T < 23)                   { tcText = "Cool";               tcVal = 2; }
    else if (T < 20)                              { tcText = "Cold";               tcVal = 1; }

    // Sleep Comfort classification
    let scText = "Ideal for Sleep";
    let scVal  = 2;
    if      (T < 18)                              { scText = "Too Cold";        scVal = 1; }
    else if (T >= 18 && T <= 22)                  { scText = "Ideal Sleep";     scVal = 2; }
    else if (T > 22 && T <= 25 && RH <= 60)       { scText = "Acceptable";      scVal = 3; }
    else                                          { scText = "Too Warm/Humid";  scVal = 4; }

    return { HR, DP, h, v, rho, WB, HI, tcText, tcVal, scText, scVal };
}

/**
 * Format Unix timestamp (seconds) to HH:MM string (UTC).
 * @param {number} unixSec
 * @returns {string}
 */
export function formatChartTime(unixSec) {
    const d = new Date(unixSec * 1000);
    return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
}
