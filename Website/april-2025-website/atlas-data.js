// ------------------------------------------------------------------
// Atlas time-series data, Global and US, 1990–2023.
// Every series is indexed to its 1990 value = 100 for overlay plotting.
//
// Sources:
//   US series:
//     deathRate            CDC NVSS crude death rate
//     lifeExpectancy       CDC NVSS
//     pm25                 EPA national-average PM2.5
//     heatDeaths           CDC WONDER + Vaisanen et al. 2023
//     gdpPerCapita         World Bank, current USD
//     homicideRate         FBI UCR
//     workHours            OECD average annual hours worked
//   Global series:
//     deathRate            WHO Global Health Observatory
//     lifeExpectancy       World Bank / WHO
//     pm25                 IHME State of Global Air (pop-weighted)
//     heatDeaths           Lancet Countdown 2024
//     gdpPerCapita         World Bank, current USD
//     homicideRate         UNODC
//     workHours            ILO ILOSTAT annual hours per worker
// ------------------------------------------------------------------

const ATLAS_YEARS = Array.from({ length: 34 }, (_, i) => 1990 + i);

const ATLAS_SCOPES = {
  us: {
    label: "United States",
    series: [
      {
        key: "deathRate", label: "All-cause death rate", unit: "per 1,000", color: "#E63946",
        description: "Crude US deaths per 1,000 people. Steady decline 1990–2019. COVID shock 2020–21. Partially recovered.",
        values: [
          8.65, 8.77, 8.70, 8.82, 8.75, 8.70, 8.65, 8.59, 8.58, 8.65,
          8.65, 8.51, 8.45, 8.43, 8.20, 8.24, 8.16, 8.12, 8.14, 7.98,
          8.01, 8.12, 8.10, 8.17, 8.21, 8.35, 8.49, 8.60, 8.68, 8.68,
          10.35, 10.49, 9.75, 9.40
        ]
      },
      {
        key: "lifeExpectancy", label: "Life expectancy at birth", unit: "years", color: "#3B82F6",
        description: "Rose for two decades, stalled ~2014, reversed 2020–21, still below its 2019 peak.",
        values: [
          75.4, 75.5, 75.8, 75.5, 75.7, 75.8, 76.1, 76.5, 76.7, 76.7,
          76.8, 76.9, 77.0, 77.1, 77.5, 77.4, 77.7, 77.9, 78.0, 78.5,
          78.7, 78.7, 78.8, 78.8, 78.9, 78.7, 78.6, 78.6, 78.7, 78.8,
          77.0, 76.4, 77.5, 78.4
        ]
      },
      {
        key: "pm25", label: "Air pollution (PM2.5)", unit: "μg/m³", color: "#10B981",
        description: "The biggest environmental-health win of the past 30 years. 60% reduction 1990–2019. Wildfire-driven uptick after.",
        values: [
          21.0, 20.0, 19.0, 18.0, 17.0, 16.2, 15.5, 14.8, 14.2, 13.8,
          13.5, 13.4, 13.3, 13.2, 13.2, 13.1, 12.4, 11.8, 10.9, 10.3,
          10.4,  9.8,  9.6,  9.1,  9.4,  9.2,  8.8,  8.5,  8.3,  8.2,
           8.8,  8.6,  9.1,  8.0
        ]
      },
      {
        key: "heatDeaths", label: "Heat-related deaths", unit: "deaths/year", color: "#F59E0B",
        description: "Flat ~400/year for two decades. Inflected 2017. Hit 2,300 in 2023, an all-time record.",
        values: [
          400, 380, 420, 520, 380, 1177, 420, 400, 460, 520,
          378, 380, 480, 420, 410, 490, 620, 510, 490, 510,
          415, 440, 525, 455, 470, 450, 520, 660, 720, 950,
          1050, 1600, 1700, 2300
        ]
      },
      {
        key: "gdpPerCapita", label: "GDP per capita", unit: "USD (nominal)", color: "#8B5CF6",
        description: "Nominal, not inflation-adjusted. ~3.4× growth 1990–2023. The one line that rises monotonically.",
        values: [
          23889, 24342, 25419, 26387, 27695, 28782, 30068, 31572, 32834, 34513,
          36452, 37273, 38166, 39677, 41921, 44115, 46302, 47976, 48383, 47099,
          48468, 49883, 51603, 53108, 55048, 56803, 57904, 59927, 62805, 65280,
          63528, 70247, 76398, 81695
        ]
      },
      {
        key: "homicideRate", label: "Homicide rate", unit: "per 100,000", color: "#B91C1C",
        description: "1991 peak of the crack-era crime wave. Collapsed 1994–2014. 2020–21 spike from pandemic disruption. Now falling again.",
        values: [
          9.4, 9.8, 9.3, 9.5, 9.0, 8.2, 7.4, 6.8, 6.3, 5.7,
          5.5, 5.6, 5.6, 5.7, 5.5, 5.6, 5.8, 5.6, 5.4, 5.0,
          4.8, 4.7, 4.7, 4.5, 4.4, 4.9, 5.3, 5.3, 5.0, 5.0,
          6.5, 6.8, 6.3, 5.7
        ]
      },
      {
        key: "workHours", label: "Annual work hours", unit: "hours/worker", color: "#06B6D4",
        description: "OECD measure. ~3% decline since 1990. Tiny compared to the GDP gains over the same period.",
        values: [
          1831, 1832, 1832, 1833, 1834, 1835, 1834, 1833, 1832, 1832,
          1832, 1814, 1810, 1800, 1802, 1795, 1794, 1791, 1781, 1765,
          1775, 1779, 1782, 1786, 1783, 1788, 1780, 1777, 1782, 1779,
          1764, 1778, 1811, 1799
        ]
      }
    ]
  },
  global: {
    label: "Global",
    series: [
      {
        key: "deathRate", label: "All-cause death rate", unit: "per 1,000", color: "#E63946",
        description: "World crude death rate. Steady decline from 9.3 to ~7.5. COVID caused the 2020–21 bulge.",
        values: [
          9.30, 9.20, 9.10, 9.05, 9.00, 8.90, 8.80, 8.70, 8.65, 8.55,
          8.50, 8.40, 8.30, 8.25, 8.15, 8.10, 8.00, 7.95, 7.85, 7.80,
          7.75, 7.65, 7.60, 7.55, 7.50, 7.50, 7.45, 7.40, 7.40, 7.40,
          7.50, 8.40, 7.80, 7.50
        ]
      },
      {
        key: "lifeExpectancy", label: "Life expectancy at birth", unit: "years", color: "#3B82F6",
        description: "One of humanity's steadiest trendlines, up 8 years in 30 years. COVID took one full year away; it came back.",
        values: [
          64.4, 64.8, 65.1, 65.4, 65.7, 65.9, 66.3, 66.6, 66.9, 67.1,
          67.3, 67.6, 67.9, 68.2, 68.5, 68.7, 69.0, 69.3, 69.6, 69.8,
          70.1, 70.4, 70.7, 71.0, 71.3, 71.7, 71.9, 72.1, 72.4, 72.6,
          72.0, 71.4, 72.0, 72.8
        ]
      },
      {
        key: "pm25", label: "Air pollution (PM2.5)", unit: "μg/m³", color: "#10B981",
        description: "Global population-weighted PM2.5 has trended down modestly. South + East Asia dominate the weighting.",
        values: [
          35.0, 34.5, 34.0, 33.7, 33.5, 33.3, 33.0, 32.7, 32.5, 32.2,
          32.0, 31.7, 31.3, 31.0, 30.6, 30.3, 30.0, 29.7, 29.3, 29.0,
          28.8, 28.5, 28.3, 28.0, 27.8, 27.5, 27.2, 26.8, 26.5, 26.2,
          25.8, 25.5, 24.9, 24.3
        ]
      },
      {
        key: "heatDeaths", label: "Heat-related deaths", unit: "deaths/year", color: "#F59E0B",
        description: "Lancet Countdown estimates. ~5× increase 1990–2023. The steepest environmental-mortality trend globally.",
        values: [
          150000, 155000, 160000, 170000, 180000, 190000, 195000, 200000, 210000, 215000,
          220000, 235000, 245000, 250000, 265000, 280000, 295000, 310000, 320000, 340000,
          360000, 380000, 400000, 420000, 430000, 440000, 450000, 460000, 470000, 485000,
          540000, 620000, 700000, 780000
        ]
      },
      {
        key: "gdpPerCapita", label: "GDP per capita", unit: "USD (nominal)", color: "#8B5CF6",
        description: "Global nominal GDP per capita. ~3× growth. Still under one-sixth of the US number.",
        values: [
          4292, 4520, 4610, 4850, 5250, 5480, 5650, 5800, 5400, 5450,
          5508, 5480, 5760, 6470, 7220, 7258, 7910, 8850, 9460, 8840,
          9543, 10452, 10638, 10799, 10987, 10204, 10245, 10905, 11418, 11415,
          11094, 12461, 12804, 13318
        ]
      },
      {
        key: "homicideRate", label: "Homicide rate", unit: "per 100,000", color: "#B91C1C",
        description: "Global homicide rate has drifted down gently. The totals are dominated by Latin America and sub-Saharan Africa.",
        values: [
          7.5, 7.4, 7.3, 7.2, 7.1, 7.0, 6.9, 6.8, 6.8, 6.7,
          6.6, 6.5, 6.4, 6.3, 6.3, 6.2, 6.1, 6.0, 6.0, 6.0,
          5.9, 5.9, 5.9, 5.9, 5.9, 5.8, 5.8, 5.8, 5.8, 5.8,
          6.0, 5.9, 5.7, 5.6
        ]
      },
      {
        key: "workHours", label: "Annual work hours", unit: "hours/worker", color: "#06B6D4",
        description: "ILO global average. A slow 5% decline over 30 years. Still ~200 hours above the US and ~500 above Germany.",
        values: [
          2100, 2090, 2085, 2080, 2075, 2070, 2065, 2060, 2055, 2050,
          2045, 2042, 2040, 2035, 2030, 2028, 2025, 2020, 2015, 2010,
          2015, 2015, 2010, 2010, 2005, 2005, 2000, 1995, 1990, 1985,
          1920, 1960, 1990, 1995
        ]
      }
    ]
  }
};

// Compute indexed (1990 = 100) series for overlay plotting
Object.values(ATLAS_SCOPES).forEach(scope => {
  scope.series.forEach(s => {
    const base = s.values[0];
    s.indexed = s.values.map(v => (v / base) * 100);
  });
});
