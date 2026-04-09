# AHT20 Dual Sensor Analytics Dashboard

Real-time comparative psychrometric & thermal comfort assessment dashboard for dual AHT20 temperature/humidity sensors, powered by Firebase Realtime Database and Chart.js.

---

## 📸 Overview

This dashboard displays live environmental data from two AHT20 sensors:

| Panel | Location | Firebase Project |
|-------|----------|-----------------|
| Left  | 🚗 Outdoor Car (pleng)  | `pleng0424` |
| Right | 🚗 Indoor Car (penguin) | `tika00432`  |

Each panel shows:
- **Raw readings** — Temperature (°C), Relative Humidity (%)
- **Psychrometric properties** — Dew Point, Wet Bulb, Humidity Ratio, Enthalpy, Specific Volume, Density
- **Comfort indices** — Heat Index, Thermal Comfort class, Sleep Comfort class
- **Charts** — Psychrometric chart, Temp & RH trend, Thermo trend, Comfort trend

Data refreshes automatically every **5 seconds**.

---

## 🗂️ Project Structure

```
Pleng0424/
├── index.html              # Main dashboard page (HTML only)
├── css/
│   └── styles.css          # Custom styles (body, .card, scrollbar, etc.)
├── js/
│   ├── config.js           # Firebase app initialisation & exports (db1, db2)
│   ├── psychrometrics.js   # Psychrometric calculations & comfort classification
│   ├── charts.js           # Chart.js factory — creates all 4 charts per panel
│   ├── ui.js               # DOM updater — writes values & refreshes charts
│   └── main.js             # Entry point — fetch, poll, exportToPNG
└── README.md
```

---

## ⚙️ Tech Stack

| Library | Version | Purpose |
|---------|---------|---------|
| [Tailwind CSS](https://tailwindcss.com) | CDN | Utility-first styling |
| [Chart.js](https://www.chartjs.org) | CDN | Interactive charts |
| [html2canvas](https://html2canvas.hertzen.com) | 1.4.1 | PNG export |
| [Firebase JS SDK](https://firebase.google.com/docs/web/setup) | 10.8.1 | Realtime Database |

> All dependencies are loaded from CDN — no build step required.

---

## 🧮 Psychrometric Formulas

| Property | Symbol | Formula / Method |
|----------|--------|-----------------|
| Saturation pressure | Pws | Magnus approximation |
| Humidity ratio | W (HR) | `0.62198 × Pw / (P - Pw)` |
| Dew point | DP | Magnus inversion |
| Enthalpy | h | `1.006·T + W·(2501 + 1.84·T)` kJ/kg |
| Specific volume | v | Ideal gas law |
| Density | ρ | `(1 + W) / v` |
| Wet-bulb temperature | WB | Stull (2011) approximation |
| Heat index | HI | NWS Rothfusz regression (°F → °C) |

---

## 🌡️ Comfort Classification

### Thermal Comfort
| Level | Condition |
|-------|-----------|
| Cold | T < 20 °C |
| Cool | 20 ≤ T < 23 °C |
| Ideal Comfort | 23–26 °C & RH 40–60 % |
| Warm/Humid | T > 26 °C or (T > 24 °C & RH > 70 %) |
| Hot (Uncomfortable) | T > 29 °C |

### Sleep Comfort
| Level | Condition |
|-------|-----------|
| Too Cold | T < 18 °C |
| Ideal Sleep | 18–22 °C |
| Acceptable | 22–25 °C & RH ≤ 60 % |
| Too Warm/Humid | Otherwise |

---

## 🚀 Getting Started

Because the JS files use **ES Modules** (`import`/`export`), the page must be served over HTTP — not opened directly as a local file.

### Option A — VS Code Live Server
1. Install the **Live Server** extension.
2. Right-click `index.html` → **Open with Live Server**.

### Option B — Python HTTP server
```bash
cd Pleng0424
python -m http.server 8080
# then open http://localhost:8080
```

### Option C — Node.js serve
```bash
npx serve .
```

---

## 📤 Export

Click the **📥 Export PNG** button in the top-right corner to capture the entire dashboard as a high-resolution PNG (scale 1.5×).

---

## 🔑 Firebase Configuration

Firebase credentials are stored in `js/config.js`.  
Each sensor uses a separate Firebase project:

- **DB1** (`pleng0424`) — path: `AHT20/` — fields: `temp`, `rh`, `unix`
- **DB2** (`tika00432`) — path: `SensorData/` — fields: `Temperature`, `Humidity`, `Timestamp`

> ⚠️ The API keys in this project are restricted to specific Firebase projects and are safe for client-side use with proper Firebase Security Rules.

---

## 📝 License

MIT — feel free to use and adapt.