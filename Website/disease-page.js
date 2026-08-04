// ------------------------------------------------------------------
// Shared renderer for per-disease pages.
//
// Each page defines a DISEASE_PAGE_CONFIG object and calls
// renderDiseasePage(config). The config is the single source of
// truth for the hero, stat strip, narrative, and map themes.
// The US map comes from disease-state-data.js (US_STATES / DISEASE_METRICS).
// The world map comes from disease-world-data.js (DISEASE_WORLD).
// ------------------------------------------------------------------

// On /es/ disease pages, disease-data-es.js defines window.MI_DX_ES with Spanish
// overrides for the shared per-slug data (world-map legend labels, trend-card
// blurbs/units/annotations, peer-card labels/notes). dxLocalize() shallow-merges
// the Spanish override onto the English data object; English pages pass through.
function dxLocalize(kind, slug, obj) {
  if (!obj || MI_LOCALE !== "es" || typeof window === "undefined" || !window.MI_DX_ES) return obj;
  const o = window.MI_DX_ES[kind];
  if (!o || !o[slug]) return obj;
  return Object.assign({}, obj, o[slug]);
}

function renderDiseasePage(config) {
  const slug = config.slug;                    // topic key (matches state field + world key)
  const colorLo = config.color[0];
  const colorHi = config.color[1];

  // Data source indirection, disease pages default to US_STATES / DISEASE_WORLD.
  // Crime pages pass { stateSource: CRIME_STATES, worldSource: CRIME_WORLD } and
  // match the same schema, letting one renderer serve both sections.
  config.stateSource = config.stateSource || (typeof US_STATES !== "undefined" ? US_STATES : {});
  config.worldSource = config.worldSource || (typeof DISEASE_WORLD !== "undefined" ? DISEASE_WORLD : {});

  // Inject once: the shared disease-page CSS.
  if (!document.getElementById("disease-page-css")) {
    const st = document.createElement("style");
    st.id = "disease-page-css";
    st.textContent = DISEASE_PAGE_CSS;
    document.head.appendChild(st);
  }

  // ---------- HERO ----------
  const heroEl = document.getElementById("dxHero");
  heroEl.innerHTML = `
    <div>
      <div class="kicker">${t("Disease deep dive")} · ${config.name}</div>
      <h1>${config.heroH1}</h1>
      <p class="lede">${config.heroLede}</p>
      <p class="lede small">${config.heroSmall}</p>
    </div>
    <div>
      <span class="dx-icd">${config.icdLabel || "ICD-10"} <strong>${config.icd}</strong>${config.icdSuffix ? " · " + config.icdSuffix : ""}</span>
    </div>
  `;

  // ---------- STAT STRIP ----------
  const statsEl = document.getElementById("dxStats");
  statsEl.innerHTML = config.stats.map(s => `
    <div class="dx-stat">
      <div class="lab">${s.label}</div>
      <div class="num">${s.value}</div>
      <div class="unit">${s.unit}</div>
      <div class="src">${s.source}</div>
    </div>
  `).join("");

  // ---------- US MAP ----------
  // Pages can opt out with skipUS: true when the HTML omits the #usMap card
  // (e.g. narrative-only pages where state-level data isn't sourceable).
  if (!config.skipUS && document.getElementById("usMap")) {
    renderUSMap({ slug, colorLo, colorHi, cfg: config });
    if (typeof renderFigureMeta === "function") {
      var _crimeUS = (typeof CRIME_STATES !== "undefined" && config.stateSource === CRIME_STATES);
      var _usBase = _crimeUS ? "crime-by-state" : "mortality-by-state";
      renderFigureMeta(document.getElementById("usMap").closest(".chart-card"),
        { csv: "/data/" + _usBase + ".csv", json: "/data/" + _usBase + ".json", anchor: "us-map" });
    }
  }

  // ---------- WORLD MAP ----------
  // Pages can opt out with skipWorld: true when the HTML omits the #worldMap
  // card entirely (e.g. when no sourceable world comparison exists and the
  // page shows an editorial note instead).
  if (!config.skipWorld && document.getElementById("worldMap")) {
    renderWorldMap({ slug, colorLo, colorHi, cfg: config });
    if (typeof renderFigureMeta === "function") {
      var _crimeW = (typeof CRIME_WORLD !== "undefined" && config.worldSource === CRIME_WORLD);
      var _wBase = _crimeW ? "crime-by-country" : "mortality-by-country";
      renderFigureMeta(document.getElementById("worldMap").closest(".chart-card"),
        { csv: "/data/" + _wBase + ".csv", json: "/data/" + _wBase + ".json", anchor: "world-map" });
    }
  }

  // ---------- TREND CHART ----------
  // Auto-inject a time-series card before the narrative if CAUSE_TRENDS has
  // data for this slug. Pages opt out by setting skipTrend: true (none do by default).
  if (!config.skipTrend && typeof CAUSE_TRENDS !== "undefined") {
    const trend = dxLocalize("trend", slug, CAUSE_TRENDS[slug]);
    if (trend) injectTrendCard({ slug, colorLo, colorHi, cfg: config, trend });
  }

  // ---------- PEER COMPARISON (Tier 1 democracies) ----------
  // Auto-inject a "US vs peer democracies" ranked bar chart if PEER_COUNTRIES
  // has data for this slug. Pages opt out with skipPeer: true.
  if (!config.skipPeer && typeof PEER_COUNTRIES !== "undefined") {
    const peer = dxLocalize("peer", slug, PEER_COUNTRIES[slug]);
    if (peer) injectPeerCard({ slug, colorLo, colorHi, cfg: config, peer });
  }

  // ---------- NARRATIVE ----------
  const narEl = document.getElementById("dxNarrative");
  narEl.innerHTML = config.narrative.map(n => `
    <div class="anomaly ${n.direction || "under"}">
      <div class="top"><div class="name">${n.title}</div><div class="ratio">${n.metric}</div></div>
      <div class="body">${n.body}</div>
    </div>
  `).join("");
}

// ==================================================================
// TREND CHART
// Injects a chart card before the narrative and renders a line chart
// of CAUSE_TRENDS[slug].series. Annotation callouts are drawn as labeled
// markers. Colors match the page's accent palette (cfg.color).
// ==================================================================
function injectTrendCard({ slug, colorLo, colorHi, cfg, trend, anchor }) {
  // Determine where to insert. Preference: explicit anchor → #dxTrendAnchor → narrative card.
  let beforeEl = anchor;
  if (!beforeEl) beforeEl = document.getElementById("dxTrendAnchor");
  if (!beforeEl) {
    const narEl = document.getElementById("dxNarrative");
    if (narEl) beforeEl = narEl.closest(".chart-card");
  }
  if (!beforeEl || !beforeEl.parentNode) return;

  const cardId = `trendCard-${slug}`;
  if (document.getElementById(cardId)) return;

  const card = document.createElement("div");
  card.className = "chart-card";
  card.id = cardId;
  card.innerHTML = `
    <div class="chart-title">
      <h2>${t("How it's changed over time")}</h2>
      <div class="sub">${trend.unit} &middot; ${trend.source}</div>
    </div>
    <div class="trend-blurb">${trend.blurb}</div>
    <div class="trend-wrap"><svg class="trend-chart" id="trendChart-${slug}"></svg></div>
    <div class="trend-legend" id="trendLegend-${slug}"></div>
  `;
  beforeEl.parentNode.insertBefore(card, beforeEl);

  renderTrendChart({ slug, colorLo, colorHi, trend });
}

// Public helper for bespoke pages (heart-disease.html). Inserts a trend card
// at #dxTrendAnchor and wires in the right colors. Pass a [lo, hi] color pair.
function renderCauseTrend(slug, colors) {
  if (typeof CAUSE_TRENDS === "undefined") return;
  const trend = dxLocalize("trend", slug, CAUSE_TRENDS[slug]);
  if (!trend) return;
  // Ensure the shared CSS is injected for .trend-* styles.
  if (!document.getElementById("disease-page-css")) {
    const st = document.createElement("style");
    st.id = "disease-page-css";
    st.textContent = DISEASE_PAGE_CSS;
    document.head.appendChild(st);
  }
  injectTrendCard({
    slug,
    colorLo: colors[0], colorHi: colors[1],
    cfg: { name: slug }, trend,
    anchor: document.getElementById("dxTrendAnchor")
  });
}

function renderTrendChart({ slug, colorLo, colorHi, trend }) {
  const svg = document.getElementById(`trendChart-${slug}`);
  if (!svg) return;
  const wrap = svg.parentNode;
  const width = Math.max(320, wrap.clientWidth || 720);
  const height = 260;
  const margin = { top: 20, right: 32, bottom: 36, left: 56 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const data = trend.series.map(([year, val]) => ({ year, val }));
  const xDomain = d3.extent(data, d => d.year);
  const yMax = d3.max(data, d => d.val);
  const x = d3.scaleLinear().domain(xDomain).range([0, innerW]);
  const y = d3.scaleLinear().domain([0, yMax * 1.08]).range([innerH, 0]);

  const s = d3.select(svg)
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .style("width", "100%").style("height", "auto")
    .html("");

  // Gradient fill under the line (page-color accent).
  const gradId = `trendGrad-${slug}`;
  const defs = s.append("defs");
  const grad = defs.append("linearGradient")
    .attr("id", gradId).attr("x1", 0).attr("x2", 0).attr("y1", 0).attr("y2", 1);
  grad.append("stop").attr("offset", "0%").attr("stop-color", colorHi).attr("stop-opacity", 0.38);
  grad.append("stop").attr("offset", "100%").attr("stop-color", colorHi).attr("stop-opacity", 0);

  const g = s.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  // Gridlines.
  const yTicks = y.ticks(4);
  g.append("g").attr("class", "trend-grid")
    .selectAll("line").data(yTicks).join("line")
    .attr("x1", 0).attr("x2", innerW)
    .attr("y1", d => y(d)).attr("y2", d => y(d))
    .attr("stroke", "#D8D0C2").attr("stroke-dasharray", "2 3");

  // Y-axis labels.
  g.append("g").attr("class", "trend-y-axis")
    .selectAll("text").data(yTicks).join("text")
    .attr("x", -10).attr("y", d => y(d)).attr("dy", "0.32em")
    .attr("text-anchor", "end")
    .attr("font-size", 11).attr("font-family", "ui-monospace, monospace")
    .attr("fill", "#6A6459")
    .text(d => d >= 1000 ? (d / 1000).toFixed(d >= 100000 ? 0 : 1) + "k" : d.toFixed(0));

  // X-axis, year ticks at roughly 5-year intervals, always including first and last.
  const years = data.map(d => d.year);
  const yMin = years[0], yLast = years[years.length - 1];
  const step = yLast - yMin <= 25 ? 5 : 10;
  const xTicks = [];
  for (let yr = Math.ceil(yMin / step) * step; yr <= yLast; yr += step) xTicks.push(yr);
  if (xTicks[0] !== yMin) xTicks.unshift(yMin);
  if (xTicks[xTicks.length - 1] !== yLast) xTicks.push(yLast);

  g.append("g").attr("class", "trend-x-axis")
    .selectAll("text").data(xTicks).join("text")
    .attr("x", d => x(d)).attr("y", innerH + 22)
    .attr("text-anchor", "middle")
    .attr("font-size", 11).attr("font-family", "ui-monospace, monospace")
    .attr("fill", "#6A6459")
    .text(d => String(d));

  g.append("line")
    .attr("x1", 0).attr("x2", innerW).attr("y1", innerH).attr("y2", innerH)
    .attr("stroke", "#C6BEAF");

  // Area under curve.
  const area = d3.area()
    .x(d => x(d.year)).y0(innerH).y1(d => y(d.val))
    .curve(d3.curveMonotoneX);
  g.append("path").datum(data).attr("fill", `url(#${gradId})`).attr("d", area);

  // Line.
  const line = d3.line()
    .x(d => x(d.year)).y(d => y(d.val))
    .curve(d3.curveMonotoneX);
  g.append("path").datum(data)
    .attr("fill", "none").attr("stroke", colorHi).attr("stroke-width", 2.25)
    .attr("d", line);

  // Annotation callouts (if any).
  const annotations = trend.annotations || [];
  annotations.forEach(a => {
    // Find nearest data point for this year.
    const pt = data.reduce((acc, d) =>
      !acc || Math.abs(d.year - a.year) < Math.abs(acc.year - a.year) ? d : acc, null);
    if (!pt) return;
    const cx = x(pt.year), cy = y(pt.val);
    const grp = g.append("g").attr("class", "trend-annot");
    grp.append("circle").attr("cx", cx).attr("cy", cy).attr("r", 4.5)
      .attr("fill", "#F4EFE6").attr("stroke", colorHi).attr("stroke-width", 2);
    // Place label above point, flipping to below if near top of chart.
    const labelAbove = cy > 32;
    const labelY = labelAbove ? cy - 10 : cy + 18;
    const text = grp.append("text")
      .attr("x", cx).attr("y", labelY)
      .attr("text-anchor", "middle")
      .attr("font-size", 10.5).attr("font-family", "system-ui, sans-serif")
      .attr("fill", "#F4EFE6").attr("font-weight", 600)
      .text(a.label);
    // Background pill for readability.
    const bbox = text.node().getBBox();
    grp.insert("rect", "text")
      .attr("x", bbox.x - 6).attr("y", bbox.y - 3)
      .attr("width", bbox.width + 12).attr("height", bbox.height + 6)
      .attr("rx", 6).attr("ry", 6)
      .attr("fill", "rgba(30,27,24,0.92)").attr("stroke", "rgba(30,27,24,0.92)");
    // Re-append text so it renders above the pill.
    grp.node().appendChild(text.node());
  });

  // Endpoint value callout.
  const last = data[data.length - 1];
  const lastG = g.append("g");
  lastG.append("circle").attr("cx", x(last.year)).attr("cy", y(last.val)).attr("r", 3.5)
    .attr("fill", colorHi);
  lastG.append("text")
    .attr("x", x(last.year) + 8).attr("y", y(last.val) - 8)
    .attr("font-size", 11.5).attr("font-family", "ui-monospace, monospace")
    .attr("fill", "#1E1B18").attr("font-weight", 700)
    .text(last.val >= 1000 ? last.val.toLocaleString() : last.val.toFixed(last.val < 10 ? 1 : 0));

  // Legend / delta summary below the chart.
  const first = data[0];
  const deltaPct = ((last.val - first.val) / first.val) * 100;
  const arrow = deltaPct >= 0 ? "&uarr;" : "&darr;";
  const sign = deltaPct >= 0 ? "+" : "";
  const deltaColor = deltaPct >= 0 ? "#C0392B" : "#3E7A54";
  const legendEl = document.getElementById(`trendLegend-${slug}`);
  if (legendEl) {
    legendEl.innerHTML = `
      <span class="trend-delta" style="color:${deltaColor};">${arrow} ${sign}${deltaPct.toFixed(0)}%</span>
      <span class="trend-delta-label">${t("between")} ${first.year} ${t("and")} ${last.year}</span>
    `;
  }
}


// ==================================================================
// PEER COMPARISON (Tier 1 democracies)
// Injects a ranked horizontal bar chart card before the narrative.
// US is highlighted in the page accent color; peers are muted.
// Headline computes US-vs-peer-median multiple (or life-years gap).
// ==================================================================
function injectPeerCard({ slug, colorLo, colorHi, cfg, peer, anchor }) {
  let beforeEl = anchor;
  if (!beforeEl) beforeEl = document.getElementById("dxPeerAnchor");
  if (!beforeEl) {
    const narEl = document.getElementById("dxNarrative");
    if (narEl) beforeEl = narEl.closest(".chart-card");
  }
  if (!beforeEl || !beforeEl.parentNode) return;

  const cardId = `peerCard-${slug}`;
  if (document.getElementById(cardId)) return;

  // Sort: higher-is-worse → descending (US outliers up top). Life-expectancy
  // style (higherIsWorse: false) → ascending (US at bottom, as an outlier).
  const higherIsWorse = peer.higherIsWorse !== false;
  const rows = Object.entries(peer.values)
    .map(([country, v]) => ({ country, value: v }))
    .sort((a, b) => higherIsWorse ? b.value - a.value : a.value - b.value);

  const nonUS = rows.filter(r => r.country !== "United States")
    .map(r => r.value).sort((a, b) => a - b);
  const median = nonUS.length ? nonUS[Math.floor(nonUS.length / 2)] : null;
  const us = rows.find(r => r.country === "United States");

  // Headline
  const es = MI_LOCALE === "es";
  let headline = "";
  if (us && median != null) {
    if (!higherIsWorse) {
      const gap = (median - us.value).toFixed(1);
      if (gap > 0) {
        headline = es
          ? `EE. UU. está <strong>${gap} años por debajo</strong> de la mediana de sus pares.`
          : `US sits <strong>${gap} years below</strong> the peer median.`;
      } else {
        headline = es ? `EE. UU. iguala la mediana de sus pares.` : `US matches the peer median.`;
      }
    } else {
      const mult = us.value / median;
      if (mult >= 1.5) {
        headline = es
          ? `EE. UU. es <strong>${mult.toFixed(1)}&times; la mediana de sus pares</strong>, un caso atípico entre las democracias ricas.`
          : `US is <strong>${mult.toFixed(1)}&times; the peer median</strong>, an outlier among rich democracies.`;
      } else if (mult >= 1.1) {
        headline = es
          ? `EE. UU. va a <strong>${mult.toFixed(1)}&times; la mediana de sus pares</strong>.`
          : `US runs <strong>${mult.toFixed(1)}&times; the peer median</strong>.`;
      } else if (mult <= 0.7) {
        headline = es
          ? `EE. UU. está por debajo de la mediana de sus pares, algo poco común en un gráfico de EE. UU. frente a sus pares.`
          : `US is below the peer median, uncommon for a US-vs-peers chart.`;
      } else {
        headline = es
          ? `EE. UU. sigue la mediana de sus pares dentro de un margen estrecho.`
          : `US tracks the peer median within a narrow band.`;
      }
    }
  }

  // Bar scale. Higher-is-worse charts anchor at 0 (dramatises the US
  // outlier). higher-is-better scales start near min so differences are
  // visible without a wall of almost-full bars.
  const maxVal = d3.max(rows, r => r.value);
  const minVal = d3.min(rows, r => r.value);
  const scaleLo = higherIsWorse ? 0 : Math.max(0, minVal - (maxVal - minVal) * 0.25);
  const scaleHi = maxVal;
  const barPct = v => ((v - scaleLo) / (scaleHi - scaleLo)) * 100;

  const rowHtml = rows.map(r => {
    const isUS = r.country === "United States";
    const pct = Math.max(2, Math.min(100, barPct(r.value)));
    const barColor = isUS ? colorHi : "#B4AB99";
    return `
      <div class="peer-row${isUS ? " is-us" : ""}">
        <div class="name">${MI_LOCALE === "es" ? (isUS ? "EE. UU." : esCountryName(r.country, r.country)) : r.country}</div>
        <div class="bar"><div class="bar-fill" style="width:${pct.toFixed(1)}%; background:${barColor}"></div></div>
        <div class="val">${fmtPeerVal(r.value)}</div>
      </div>
    `;
  }).join("");

  const card = document.createElement("div");
  card.className = "chart-card";
  card.id = cardId;
  const peerCount = (typeof PEER_TIER1 !== "undefined" ? PEER_TIER1.length : 25) - 1;

  card.innerHTML = `
    <div class="chart-title">
      <h2>${t("US vs")} ${peerCount} ${t("peer democracies")}</h2>
      <div class="sub">${peer.label} &middot; ${peer.unit} &middot; ${peer.source}</div>
    </div>
    ${headline ? `<div class="peer-headline">${headline}</div>` : ""}
    ${peer.note ? `<div class="peer-note">${peer.note}</div>` : ""}
    <div class="peer-rows">${rowHtml}</div>
    <div class="peer-source">
      ${t("Source:")} <a href="${peer.source_url}" target="_blank" rel="noopener">${peer.source}</a>.
      ${t("Peer set:")} ${peerCount + 1} ${t("OECD high-income countries with full ICD-10 vital registration.")}
    </div>
  `;
  beforeEl.parentNode.insertBefore(card, beforeEl);
}

function fmtPeerVal(v) {
  if (v == null || isNaN(v)) return "\u2014";
  if (v >= 100) return Math.round(v).toLocaleString();
  if (v >= 10) return v.toFixed(1);
  if (v >= 1) return v.toFixed(1);
  if (v >= 0.1) return v.toFixed(2);
  return v.toFixed(2);
}

// Public helper for bespoke pages (e.g. heart-disease.html) that don't run
// renderDiseasePage. Usage: renderPeerChart("firearm", ["#1a0808","#DC2626"]).
function renderPeerChart(slug, colors) {
  if (typeof PEER_COUNTRIES === "undefined") return;
  const peer = dxLocalize("peer", slug, PEER_COUNTRIES[slug]);
  if (!peer) return;
  if (!document.getElementById("disease-page-css")) {
    const st = document.createElement("style");
    st.id = "disease-page-css";
    st.textContent = DISEASE_PAGE_CSS;
    document.head.appendChild(st);
  }
  injectPeerCard({
    slug,
    colorLo: colors[0], colorHi: colors[1],
    cfg: { name: slug }, peer,
    anchor: document.getElementById("dxPeerAnchor")
  });
}

// ==================================================================
// US STATE MAP
// ==================================================================
function renderUSMap({ slug, colorLo, colorHi, cfg }) {
  const source = cfg.stateSource;
  const states = Object.entries(source).map(([fips, s]) => ({
    fips, ...s, val: s[slug]
  })).filter(d => d.val != null);

  if (states.length === 0) {
    document.getElementById("usMap").outerHTML =
      `<div class="dx-no-data">${MI_LOCALE==="es" ? `Aún no hay datos por estado para ${cfg.name}.` : `No US state data available for ${cfg.name} yet.`}</div>`;
    return;
  }
  const vals = states.map(d => d.val);
  const lo = d3.min(vals), hi = d3.max(vals);
  const scale = d3.scaleLinear().domain([lo, hi]).range([0, 1]).clamp(true);
  const color = v => v == null ? "#D8D0C2" : d3.interpolateRgb(colorLo, colorHi)(scale(v));

  // Legend
  const stops = [lo, lo + (hi - lo) * 0.25, lo + (hi - lo) * 0.5, lo + (hi - lo) * 0.75, hi];
  document.getElementById("usLegend").innerHTML = `
    <span>${cfg.usLegendLabel || t("Deaths per 100,000 (age-adjusted)")}</span>
    <div class="legend-bar">
      ${stops.map(v => `<div class="legend-step" style="background:${color(v)}"><span>${Math.round(v)}</span></div>`).join("")}
    </div>
    <span class="legend-marker">${t("Low → High")}</span>
  `;

  const svg = d3.select("#usMap");
  const el = document.getElementById("usMap");
  const W = Math.max(600, el.clientWidth || 1100);
  const H = Math.round(W * 0.58);
  svg.attr("viewBox", `0 0 ${W} ${H}`).attr("width", "100%").attr("height", H);
  const projection = d3.geoAlbersUsa().translate([W / 2, H / 2]).scale(W * 1.2);
  const path = d3.geoPath(projection);

  d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json").then(topo => {
    const features = topojson.feature(topo, topo.objects.states).features;
    svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#F4EFE6");
    const lookup = Object.fromEntries(states.map(s => [s.fips, s]));
    svg.append("g").selectAll("path")
      .data(features)
      .join("path")
      .attr("class", "state")
      .attr("d", path)
      .attr("fill", d => {
        const fips = String(d.id).padStart(2, "0");
        const s = lookup[fips];
        return color(s ? s.val : null);
      })
      .attr("stroke", "#F4EFE6")
      .attr("stroke-width", 0.6)
      .on("mouseenter", (ev, d) => {
        const fips = String(d.id).padStart(2, "0");
        const s = lookup[fips];
        const t = document.getElementById("tooltip");
        if (s) {
          t.innerHTML = `
            <h4>${s.name}</h4>
            <div class="row"><span>${cfg.name}</span><span><strong>${s.val}</strong> ${cfg.usUnit || t("per 100k")}</span></div>
            <div class="muted" style="margin-top:6px;font-size:11px">${cfg.usSource || t("Age-adjusted · CDC WONDER 2022")}</div>
          `;
        } else {
          t.innerHTML = `<h4>${d.properties && d.properties.name || t("Unknown")}</h4>`;
        }
        t.style.opacity = 1;
        moveTip(ev);
      })
      .on("mousemove", moveTip)
      .on("mouseleave", hideTip);
  }).catch(err => {
    svg.append("text").attr("x", W / 2).attr("y", H / 2)
       .attr("text-anchor", "middle").attr("fill", "#6A6459")
       .text(t("Couldn't load US map topology."));
    console.error(err);
  });

  const sorted = [...states].sort((a, b) => b.val - a.val);
  const paint = (containerId, rows) => {
    document.getElementById(containerId).innerHTML = rows.map(r => {
      const pct = scale(r.val);
      return `
        <div class="dx-rank-row">
          <div class="name">${MI_LOCALE==="es" ? (r.iso ? esCountry(r.iso, r.name) : esState(r.name)) : r.name}</div>
          <div class="bar"><div class="bar-fill" style="width:${(pct * 100).toFixed(0)}%;background:${color(r.val)}"></div></div>
          <div class="val">${r.val}</div>
        </div>
      `;
    }).join("");
  };
  paint("usTop", sorted.slice(0, 8));
  paint("usBot", sorted.slice(-8).reverse());
}

// ==================================================================
// WORLD MAP
// ==================================================================
function renderWorldMap({ slug, colorLo, colorHi, cfg }) {
  const spec = dxLocalize("world", slug, cfg.worldSource[slug]);
  if (!spec) {
    document.getElementById("worldMap").outerHTML =
      `<div class="dx-no-data">${MI_LOCALE==="es" ? `Aún no hay datos mundiales para ${cfg.name}.` : `No world data available for ${cfg.name} yet.`}</div>`;
    return;
  }
  const records = spec.values;
  const list = Object.entries(records).map(([iso, r]) => ({ iso, ...r }));
  const vals = list.map(d => d.rate);
  const lo = d3.min(vals), hi = d3.max(vals);
  const scale = d3.scalePow().exponent(0.6).domain([lo, hi]).range([0, 1]).clamp(true);
  const color = v => v == null ? "#D8D0C2" : d3.interpolateRgb(colorLo, colorHi)(scale(v));

  const stops = [lo, lo + (hi - lo) * 0.15, lo + (hi - lo) * 0.35, lo + (hi - lo) * 0.6, hi];
  document.getElementById("worldLegend").innerHTML = `
    <span>${spec.label}</span>
    <div class="legend-bar">
      ${stops.map(v => `<div class="legend-step" style="background:${color(v)}"><span>${Math.round(v)}</span></div>`).join("")}
    </div>
    <span class="legend-marker">${t("Low → High")}</span>
  `;

  const svg = d3.select("#worldMap");
  const el = document.getElementById("worldMap");
  const W = Math.max(600, el.clientWidth || 1100);
  const H = Math.round(W * 0.52);
  svg.attr("viewBox", `0 0 ${W} ${H}`).attr("width", "100%").attr("height", H);
  const projection = d3.geoNaturalEarth1().translate([W / 2, H / 2]).scale(W / 6);
  const path = d3.geoPath(projection);

  d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then(topo => {
    const features = topojson.feature(topo, topo.objects.countries).features;
    svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#F4EFE6");
    svg.append("g").selectAll("path")
      .data(features)
      .join("path")
      .attr("class", "country")
      .attr("d", path)
      .attr("fill", d => {
        const iso = String(d.id).padStart(3, "0");
        const r = records[iso];
        return color(r ? r.rate : null);
      })
      .attr("stroke", "#F4EFE6")
      .attr("stroke-width", 0.5)
      .on("mouseenter", (ev, d) => {
        const iso = String(d.id).padStart(3, "0");
        const r = records[iso];
        const t = document.getElementById("tooltip");
        if (r) {
          t.innerHTML = `
            <h4>${MI_LOCALE==="es" ? esCountry(iso, r.name) : r.name}</h4>
            <div class="row"><span>${cfg.worldRowLabel || cfg.name}</span><span><strong>${r.rate}</strong> ${t("per 100k")}</span></div>
            <div class="muted" style="margin-top:6px;font-size:11px">${t("Age-standardized ·")} ${spec.source}</div>
          `;
        } else {
          t.innerHTML = `<h4>${d.properties && d.properties.name || t("Unknown")}</h4><div class="muted" style="font-size:11px">${t("No GBD data loaded.")}</div>`;
        }
        t.style.opacity = 1;
        moveTip(ev);
      })
      .on("mousemove", moveTip)
      .on("mouseleave", hideTip);
  }).catch(err => {
    svg.append("text").attr("x", W / 2).attr("y", H / 2)
       .attr("text-anchor", "middle").attr("fill", "#6A6459")
       .text(t("Couldn't load world map topology."));
    console.error(err);
  });

  const sorted = [...list].sort((a, b) => b.rate - a.rate);
  const paint = (containerId, rows) => {
    document.getElementById(containerId).innerHTML = rows.map(r => {
      const pct = scale(r.rate);
      return `
        <div class="dx-rank-row">
          <div class="name">${MI_LOCALE==="es" ? (r.iso ? esCountry(r.iso, r.name) : esState(r.name)) : r.name}</div>
          <div class="bar"><div class="bar-fill" style="width:${(pct * 100).toFixed(0)}%;background:${color(r.rate)}"></div></div>
          <div class="val">${r.rate}</div>
        </div>
      `;
    }).join("");
  };
  paint("worldTop", sorted.slice(0, 8));
  paint("worldBot", sorted.slice(-8).reverse());

  // Proxy note if present
  if (spec.note) {
    const el = document.getElementById("worldProxyNote");
    if (el) el.innerHTML = `<em>${spec.note}</em>`;
  }
}

function moveTip(ev) {
  const t = document.getElementById("tooltip");
  t.style.left = (ev.pageX + 12) + "px";
  t.style.top  = (ev.pageY + 12) + "px";
}
function hideTip() { document.getElementById("tooltip").style.opacity = 0; }

// ------------------------------------------------------------------
// Shared CSS for disease pages.
// ------------------------------------------------------------------
const DISEASE_PAGE_CSS = `
.dx-hero {
  display: grid; grid-template-columns: 1fr auto; gap: 24px;
  align-items: end; margin: 0 0 28px;
}
@media (max-width: 720px) { .dx-hero { grid-template-columns: 1fr; } }
.dx-icd {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--paper-warm); border: 1px solid var(--card-border);
  border-radius: 999px; padding: 6px 14px;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 12px; color: var(--ink-soft); letter-spacing: 0.03em;
}
.dx-icd strong { color: var(--accent); font-weight: 600; }

.dx-stats {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 14px; margin: 0 0 28px;
}
@media (max-width: 900px) { .dx-stats { grid-template-columns: repeat(2, 1fr); } }
.dx-stat {
  background: var(--paper-warm); border: 1px solid var(--card-border);
  border-radius: 12px; padding: 18px 18px 16px;
}
.dx-stat .lab { font-size: 11px; color: var(--muted); letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin: 0 0 6px; }
.dx-stat .num { font-family: var(--display, var(--font-serif)); font-size: 32px; color: var(--accent); margin: 0 0 4px; line-height: 1; }
.dx-stat .unit { font-size: 13px; color: var(--ink-soft); }
.dx-stat .src  { font-size: 11px; color: var(--muted); margin-top: 6px; }

.dx-map-wrap {
  background: var(--paper-warm); border: 1px solid var(--card-border);
  border-radius: 10px; padding: 12px 6px 8px;
}
.dx-map-wrap svg { display: block; width: 100%; }
.dx-map-wrap .country, .dx-map-wrap .state { cursor: pointer; transition: opacity 0.12s ease; }
.dx-map-wrap .country:hover, .dx-map-wrap .state:hover { opacity: 0.85; }

.dx-legend {
  display: flex; flex-wrap: wrap; align-items: center;
  gap: 10px; margin: 10px 2px 14px;
  font-size: 12px; color: var(--muted);
}
.dx-legend .legend-bar { display: inline-flex; border: 1px solid var(--card-border); border-radius: 6px; overflow: hidden; }
.dx-legend .legend-step { width: 56px; height: 22px; position: relative; }
.dx-legend .legend-step span { position: absolute; bottom: -17px; left: 50%; transform: translateX(-50%); font-size: 10px; color: var(--muted); white-space: nowrap; }
.dx-legend .legend-marker { color: var(--ink-soft); font-weight: 600; font-size: 11px; }

.dx-ranks { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 14px; }
@media (max-width: 720px) { .dx-ranks { grid-template-columns: 1fr; } }
.dx-rank-title { font-family: var(--font-serif); font-size: 15px; color: var(--ink); margin: 0 0 8px; }
.dx-rank-row {
  display: grid; grid-template-columns: 1fr 1fr auto; gap: 10px;
  align-items: center; padding: 6px 0; border-bottom: 1px solid var(--card-border);
  font-size: 13px;
}
.dx-rank-row:last-child { border-bottom: 0; }
.dx-rank-row .name { color: var(--ink); font-weight: 600; }
.dx-rank-row .bar { height: 6px; background: var(--card-border); border-radius: 3px; overflow: hidden; position: relative; }
.dx-rank-row .bar-fill { position: absolute; inset: 0; border-radius: 3px; }
.dx-rank-row .val { color: var(--ink-soft); font-variant-numeric: tabular-nums; }

.dx-proxy-note {
  margin: 10px 2px 0; padding: 10px 12px;
  background: var(--paper-warm); border: 1px solid var(--card-border);
  border-radius: 8px; color: var(--muted); font-size: 12px; line-height: 1.5;
}
.dx-proxy-note em { color: var(--ink-soft); font-style: normal; }
.dx-no-data {
  background: var(--paper-warm); border: 1px solid var(--card-border);
  border-radius: 8px; padding: 28px; text-align: center;
  color: var(--muted); font-size: 14px;
}

/* ---------- Trend chart (auto-injected time-series card) ---------- */
.trend-blurb {
  color: var(--ink-soft); font-size: 14px; line-height: 1.6;
  max-width: 820px; margin: 0 0 16px;
}
.trend-wrap {
  background: var(--paper-warm); border: 1px solid var(--card-border);
  border-radius: 10px; padding: 10px 12px 8px;
}
.trend-chart { display: block; width: 100%; height: auto; }
.trend-legend {
  display: flex; align-items: baseline; gap: 10px;
  margin: 10px 2px 0; font-size: 12px; color: var(--muted);
}
.trend-delta {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-weight: 700; font-variant-numeric: tabular-nums;
  font-size: 15px; letter-spacing: 0.02em;
}
.trend-delta-label { color: var(--muted); }
.trend-x-axis text, .trend-y-axis text { user-select: none; }

/* ---------- Peer comparison (Tier 1 democracies) ---------- */
.peer-headline {
  color: var(--ink-soft); font-size: 16px; line-height: 1.55;
  margin: 0 0 10px;
}
.peer-headline strong { color: var(--ink); font-weight: 700; }
.peer-note {
  color: var(--muted); font-size: 12px; line-height: 1.55;
  margin: 0 0 18px; max-width: 820px;
}
.peer-rows {
  background: var(--paper-warm); border: 1px solid var(--card-border);
  border-radius: 10px; padding: 10px 16px;
  display: flex; flex-direction: column; gap: 2px;
}
.peer-row {
  display: grid; grid-template-columns: 160px 1fr 72px;
  gap: 12px; align-items: center;
  padding: 7px 0; border-bottom: 1px solid var(--line);
  font-size: 13px;
}
.peer-row:last-child { border-bottom: 0; }
.peer-row .name { color: var(--ink-soft); font-weight: 500; }
.peer-row .bar {
  height: 8px; background: var(--paper-shade); border-radius: 4px;
  overflow: hidden; position: relative;
}
.peer-row .bar-fill {
  position: absolute; inset: 0 auto 0 0;
  border-radius: 4px;
  transition: width 0.2s ease;
}
.peer-row .val {
  color: var(--ink-soft); font-variant-numeric: tabular-nums;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 12px; text-align: right;
}
.peer-row.is-us .name,
.peer-row.is-us .val { color: var(--ink); font-weight: 700; }
.peer-row.is-us { background: rgba(195,58,52,0.05); }
.peer-source {
  margin-top: 14px; font-size: 11px; color: var(--muted); line-height: 1.5;
}
.peer-source a { color: var(--muted); text-decoration: underline; }
.peer-source a:hover { color: var(--ink-soft); }
@media (max-width: 600px) {
  .peer-row { grid-template-columns: 120px 1fr 56px; gap: 8px; font-size: 12px; }
  .peer-row .val { font-size: 11px; }
}
`;
