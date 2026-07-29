// ------------------------------------------------------------------
// MortalityIndex — shared rendering primitives
// ------------------------------------------------------------------
const tooltip = document.getElementById("tooltip");

function fmt$(m) {
  if (m === 0) return "—";
  return "$" + d3.format(",")(m) + "M";
}
function fmt$full(n) {
  return "$" + d3.format(",.0f")(n);
}

// ---------- Site nav ----------
function renderNav(activeKey) {
  const links = [
    { key: "home",        label: "Home",                 href: "/" },
    { key: "treatment",   label: "Funding vs Treatment", href: "funding-vs-treatment.html" },
    { key: "death",       label: "Funding vs Death",     href: "funding-vs-death.html" },
    { key: "cancer",      label: "Cancer Subtypes",      href: "cancer-subtypes.html" },
    { key: "anomalies",   label: "The Anomalies",        href: "anomalies.html" }
  ];
  const el = document.getElementById("sitenav");
  if (!el) return;
  el.innerHTML = `
    <a class="brand" href="/">Mortality<span>Index</span></a>
    <div class="navlinks">
      ${links.map(l => `<a href="${l.href}" class="navlink${l.key === activeKey ? " active" : ""}">${l.label}</a>`).join("")}
    </div>`;
}

// ---------- Shared footer (methodology + signature) ----------
function renderFooter(opts = {}) {
  const el = document.getElementById("sitefooter");
  if (!el) return;
  const methodology = opts.methodology !== false ? `
    <h3>Methodology &amp; sources</h3>
    <p>
      <strong>Deaths.</strong> US deaths for 2023 from the CDC's National Vital Statistics System and National Center for Health Statistics
      (<a href="https://www.cdc.gov/nchs/products/databriefs/db521.htm" target="_blank">Mortality in the United States, 2023</a>,
      <a href="https://www.cdc.gov/nchs/products/databriefs/db522.htm" target="_blank">Drug Overdose Deaths 2003–2023</a>,
      <a href="https://www.cdc.gov/nchs/fastats/leading-causes-of-death.htm" target="_blank">Leading Causes of Death</a>).
      Cancer subtype figures from the <a href="https://seer.cancer.gov/statfacts/html/common.html" target="_blank">SEER Program</a>
      and ACS Cancer Facts &amp; Figures 2023. Terrorism data from
      <a href="https://www.visionofhumanity.org/7-key-findings-from-the-global-terrorism-index-2024/" target="_blank">GTI 2024</a>.
      Shark fatalities from the International Shark Attack File.
    </p>
    <p>
      <strong>Funding.</strong> Approximate combined US funding per cause per year: NIH categorical spending (FY2024
      <a href="https://report.nih.gov/funding/categorical-spending" target="_blank">RCDC table</a>),
      plus major disease-specific charitable funding from
      <a href="https://projects.propublica.org/nonprofits/" target="_blank">ProPublica's Nonprofit Explorer</a> Form 990 filings,
      plus federal non-NIH research (NHTSA, FAA, DHS where relevant).
      These are order-of-magnitude estimates and should be read as directional.
    </p>
    <p>
      <strong>News coverage.</strong> Share-of-coverage percentages adapted from Shen et al. (2018),
      <a href="https://owenshen24.github.io/charting-death/" target="_blank">Death: Reality vs. Reported</a>, summarized by
      <a href="https://ourworldindata.org/does-the-news-reflect-what-we-die-from" target="_blank">Our World in Data</a>.
      Original study used New York Times and Guardian article databases. Recent additions estimated from subsequent reporting.
    </p>` : "";
  el.innerHTML = `
    ${methodology}
    <p class="signature">
      Claude × <a href="https://johnluke.com" target="_blank" rel="noopener">JOHNLUKE</a>
    </p>
    <p style="margin-top:4px;">MortalityIndex · Built 2026 · Data current as of latest CDC 2023 release.</p>`;
}

// ---------- Bubble chart (used by home + cancer subtypes) ----------
function renderBubbles(svgEl, dataset, opts = {}) {
  const svg = d3.select(svgEl);
  const containerWidth = svgEl.clientWidth;
  const W = Math.max(680, containerWidth);
  const mobile = W < 760;
  const H = opts.height || (mobile ? 1500 : 1100);
  svg.attr("viewBox", `0 0 ${W} ${H}`).attr("width", "100%").attr("height", H);
  svg.selectAll("*").remove();

  const cx = [W * 0.18, W * 0.5, W * 0.82];

  const columns = [
    { key: "funding",  label: "Funding",       unit: opts.fundingUnit || "US funding, approx $M/yr (NIH + charities)", valueOf: d => d.funding, fmt: d => fmt$(d.funding) },
    { key: "deaths",   label: "Deaths",        unit: opts.deathUnit   || "US deaths, 2023 (CDC)",                       valueOf: d => d.deaths, fmt: d => d3.format(",")(d.deaths) },
    { key: "news",     label: "News coverage", unit: opts.newsUnit    || "Share of coverage (Shen 2018 + est.)",        valueOf: d => d.newsShare, fmt: d => d.newsShare.toFixed(1) + "%" }
  ];

  const maxR = mobile ? 48 : 72;
  const minR = 3;
  const scales = columns.map(col => {
    const maxV = d3.max(dataset, col.valueOf);
    return v => {
      if (!maxV || v <= 0) return minR * 0.6;
      const r = Math.sqrt(v / maxV) * maxR;
      return Math.max(r, minR);
    };
  });

  const sortKey = { deaths: "deaths", funding: "funding", news: "newsShare" }[opts.sort || "deaths"];
  const ordered = [...dataset].sort((a, b) => b[sortKey] - a[sortKey]);

  const positions = {};
  ordered.forEach(d => { positions[d.id] = {}; });

  const headerY = 46;
  const startY = headerY + 70;
  const endY = H - 40;

  columns.forEach((col, ci) => {
    const radii = ordered.map(d => scales[ci](col.valueOf(d)));
    const totalH = d3.sum(radii) * 2 + (radii.length - 1) * 4;
    const available = endY - startY;
    const scale = Math.min(1, available / totalH);
    let y = startY;
    ordered.forEach((d, i) => {
      const r = radii[i] * scale;
      y += r;
      positions[d.id][ci] = { y, r };
      y += r + 4 * scale;
    });
  });

  const g = svg.append("g");
  columns.forEach((col, ci) => {
    g.append("text").attr("class", "col-header").attr("x", cx[ci]).attr("y", headerY).attr("text-anchor", "middle").text(col.label);
    g.append("text").attr("class", "col-unit").attr("x", cx[ci]).attr("y", headerY + 16).attr("text-anchor", "middle").text(col.unit);
  });

  const linesG = g.append("g").attr("class", "links");
  dataset.forEach(d => {
    const p0 = positions[d.id][0], p1 = positions[d.id][1], p2 = positions[d.id][2];
    if (!p0 || !p1 || !p2) return;
    const pathData = `M ${cx[0] + p0.r},${p0.y} C ${(cx[0] + cx[1]) / 2},${p0.y} ${(cx[0] + cx[1]) / 2},${p1.y} ${cx[1] - p1.r},${p1.y} M ${cx[1] + p1.r},${p1.y} C ${(cx[1] + cx[2]) / 2},${p1.y} ${(cx[1] + cx[2]) / 2},${p2.y} ${cx[2] - p2.r},${p2.y}`;
    linesG.append("path").attr("class", "link-line").attr("data-id", d.id).attr("d", pathData).attr("stroke", d.color);
  });

  const circlesG = g.append("g").attr("class", "circles");
  columns.forEach((col, ci) => {
    ordered.forEach(d => {
      const p = positions[d.id][ci];
      const isDrillable = d.drill;
      const bubble = circlesG.append("g")
        .attr("class", "bubble" + (isDrillable ? " drillable" : ""))
        .attr("data-id", d.id)
        .attr("transform", `translate(${cx[ci]}, ${p.y})`)
        .on("mouseenter", (ev) => { if (!opts.pinned) highlight(svgEl, d.id); showTip(ev, d, col, ci, dataset); })
        .on("mousemove", (ev) => moveTip(ev))
        .on("mouseleave", () => { if (!opts.pinned) unhighlight(svgEl); hideTip(); })
        .on("click", () => {
          if (isDrillable && opts.onDrill) { opts.onDrill(d); }
          else {
            opts.pinned = (opts.pinned === d.id) ? null : d.id;
            if (opts.pinned) highlight(svgEl, d.id); else unhighlight(svgEl);
          }
        });
      bubble.append("circle")
        .attr("r", p.r)
        .attr("fill", d.color)
        .attr("fill-opacity", 0.85)
        .attr("stroke", "#fff")
        .attr("stroke-opacity", isDrillable ? 0.6 : 0.15)
        .attr("stroke-width", isDrillable ? 2 : 1)
        .attr("stroke-dasharray", isDrillable ? "3 3" : null);

      const labelX = ci === 0 ? -(p.r + 8) : (ci === 2 ? (p.r + 8) : 0);
      const anchor = ci === 0 ? "end" : (ci === 2 ? "start" : "middle");
      if (p.r > 14) {
        // Middle column: pick text color that contrasts with the bubble fill.
        const centerTextFill = isLightColor(d.color) ? "#111" : "#fff";
        bubble.append("text").attr("class", "label-text").attr("x", ci === 1 ? 0 : labelX).attr("y", ci === 1 ? 3 : -1).attr("text-anchor", anchor).attr("fill", ci === 1 ? centerTextFill : "#c9cdd6").text(d.name);
        bubble.append("text").attr("class", "label-text value").attr("x", ci === 1 ? 0 : labelX).attr("y", ci === 1 ? 15 : 12).attr("text-anchor", anchor).attr("fill", ci === 1 ? centerTextFill : undefined).text(col.fmt(d));
      }
    });
  });
}

function isLightColor(hex) {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 160;
}

function highlight(svgEl, id) {
  d3.select(svgEl).selectAll(".bubble").classed("faded", function() { return this.dataset.id !== id; });
  d3.select(svgEl).selectAll(".link-line").classed("faded", function() { return this.dataset.id !== id; });
  d3.select(svgEl).selectAll(".link-line").classed("active", function() { return this.dataset.id === id; });
}
function unhighlight(svgEl) {
  d3.select(svgEl).selectAll(".bubble").classed("faded", false);
  d3.select(svgEl).selectAll(".link-line").classed("faded", false).classed("active", false);
}

function showTip(ev, d, col, ci, dataset) {
  const rankDeaths = [...dataset].sort((a,b) => b.deaths - a.deaths).findIndex(x => x.id === d.id) + 1;
  const rankFund   = [...dataset].sort((a,b) => b.funding - a.funding).findIndex(x => x.id === d.id) + 1;
  const rankNews   = [...dataset].sort((a,b) => b.newsShare - a.newsShare).findIndex(x => x.id === d.id) + 1;
  const mismatchLabel = d.mismatch > 0.3
    ? `Over-covered by ${Math.pow(10, d.mismatch).toFixed(1)}×`
    : d.mismatch < -0.3
      ? `Under-covered (${(1 / Math.pow(10, d.mismatch)).toFixed(1)}× less coverage than deaths)`
      : "Roughly proportional";
  tooltip.innerHTML = `
    <h4 style="color:${d.color}">${d.name}</h4>
    <div class="row"><span>Deaths</span><span>${d3.format(",")(d.deaths)}</span></div>
    <div class="row"><span>Funding</span><span>${fmt$(d.funding)}</span></div>
    <div class="row"><span>News share</span><span>${d.newsShare.toFixed(1)}%</span></div>
    <div class="row muted"><span>Rank · Deaths</span><span>#${rankDeaths}</span></div>
    <div class="row muted"><span>Rank · Funding</span><span>#${rankFund}</span></div>
    <div class="row muted"><span>Rank · News</span><span>#${rankNews}</span></div>
    <div class="mismatch" style="color:${d.mismatch > 0 ? "#c62828" : "#2e7d32"}">${mismatchLabel}</div>
    ${d.note ? `<div class="muted" style="margin-top:6px; font-size:11px;">${d.note}</div>` : ""}
    ${d.drill ? `<div class="drill">Click to explore subtypes →</div>` : ""}
  `;
  tooltip.style.opacity = 1;
  moveTip(ev);
}
function moveTip(ev) {
  if (!tooltip) return;
  const pad = 16;
  let x = ev.clientX + pad, y = ev.clientY + pad;
  const rect = tooltip.getBoundingClientRect();
  if (x + rect.width > window.innerWidth) x = ev.clientX - rect.width - pad;
  if (y + rect.height > window.innerHeight) y = ev.clientY - rect.height - pad;
  tooltip.style.left = x + "px";
  tooltip.style.top = y + "px";
}
function hideTip() { if (tooltip) tooltip.style.opacity = 0; }

// ---------- Carousel ----------
function initCarousel(rootId, stats) {
  const root = document.getElementById(rootId);
  if (!root) return;
  const track = root.querySelector(".carousel-track");
  const dotsWrap = root.querySelector(".carousel-dots");
  const prevBtn = root.querySelector(".carousel-arrow.prev");
  const nextBtn = root.querySelector(".carousel-arrow.next");

  track.innerHTML = "";
  dotsWrap.innerHTML = "";
  stats.forEach((s, i) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    if (s.color) slide.style.setProperty("--stat-color", s.color);
    slide.innerHTML = `
      <div class="stat-num">${s.num}</div>
      <div class="stat-body">
        <div class="stat-label">${s.label}</div>
        <div class="stat-head">${s.head}</div>
        <div class="stat-detail">${s.detail}</div>
      </div>`;
    track.appendChild(slide);
    const dot = document.createElement("button");
    dot.className = "carousel-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Go to stat " + (i + 1));
    dot.addEventListener("click", () => goTo(i, true));
    dotsWrap.appendChild(dot);
  });

  let idx = 0;
  let timer = null;
  function goTo(i, userInitiated) {
    idx = (i + stats.length) % stats.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, di) => d.classList.toggle("active", di === idx));
    if (userInitiated) resetTimer();
  }
  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(idx + 1, false), 6500);
  }
  prevBtn.addEventListener("click", () => goTo(idx - 1, true));
  nextBtn.addEventListener("click", () => goTo(idx + 1, true));
  root.addEventListener("mouseenter", () => clearInterval(timer));
  root.addEventListener("mouseleave", resetTimer);
  resetTimer();
}

// ---------- Mismatch bar chart ----------
function renderMismatch(containerId, dataset) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  const sorted = [...dataset].sort((a, b) => b.mismatch - a.mismatch);
  const maxAbs = d3.max(sorted, d => Math.abs(d.mismatch));
  sorted.forEach(d => {
    const pct = Math.abs(d.mismatch) / maxAbs;
    const width = pct * 48;
    const positive = d.mismatch >= 0;
    const ratio = Math.pow(10, d.mismatch);
    const scoreLabel = ratio >= 1 ? `${ratio.toFixed(1)}× over` : `${(1/ratio).toFixed(1)}× under`;
    const row = document.createElement("div");
    row.className = "mismatch-row";
    row.innerHTML = `
      <div class="name" style="color:${d.color}">${d.name}</div>
      <div class="mismatch-bar-container" style="position:relative;">
        <div style="position:absolute; left:50%; top:0; width:1px; height:100%; background:#3c4150;"></div>
        <div class="mismatch-bar" style="
          position:absolute;
          ${positive ? `left:50%; width:${width}%;` : `right:50%; width:${width}%;`}
          background: ${positive ? '#c62828' : '#2e7d32'};
          justify-content: ${positive ? 'flex-start' : 'flex-end'};
          padding: 0 6px;
        ">${d.name}</div>
      </div>
      <div class="score">${scoreLabel}</div>
    `;
    container.appendChild(row);
  });
}
