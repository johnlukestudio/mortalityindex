/* ============================================================
   MortalityIndex — embeddable charts
   Every embed is a real page under /embed/<slug>/ that renders one chart
   with the same shared renderers the site uses, plus a credit bar linking
   back to the analysis it came from. Loaded after data.js and viz.js.
   ============================================================ */

/* Chart registry. Each entry knows how to draw itself into #miEmbedChart
   and which page on the site it belongs to. */
const MI_EMBEDS = {
  "funding-deaths": {
    title: "What we fund vs what kills us",
    sub: "Each cause drawn twice, sized by US deaths and by US research funding. Where the lines run flat, the money follows the body count.",
    source: "CDC 2023 deaths · NIH and charity funding estimates",
    page: "/death-vs-funding/",
    height: 1150,
    kind: "svg",
    draw(el) { renderBubbles(el, causes, { sort: "deaths", columns: ["deaths", "funding"] }); }
  },
  "deaths-news": {
    title: "What kills us vs what gets covered",
    sub: "Share of US deaths against share of news coverage, cause by cause.",
    source: "CDC 2023 deaths · coverage share (Shen 2018 + estimates)",
    page: "/death-vs-news/",
    height: 1150,
    kind: "svg",
    draw(el) { renderBubbles(el, causes, { sort: "deaths", columns: ["deaths", "news"] }); }
  },
  "funding-deaths-news": {
    title: "Funding, deaths, and news coverage",
    sub: "All three measures on one chart. Where they line up the story is honest. Where they diverge it is not.",
    source: "CDC · NIH · coverage share (Shen 2018 + estimates)",
    page: "/funding-deaths-news/",
    height: 1280,
    kind: "svg",
    draw(el) { renderBubbles(el, causes, { sort: "deaths", columns: ["funding", "deaths", "news"] }); }
  },
  "mismatch": {
    title: "The mismatch index",
    sub: "Every cause of death ranked by the gap between its share of news coverage and its share of deaths.",
    source: "MortalityIndex analysis · CDC deaths, coverage share",
    page: "/anomalies/",
    height: 900,
    kind: "div",
    draw(el) { renderMismatch(el.id, causes); }
  },
  "funding-per-death": {
    title: "Research dollars per life lost",
    sub: "Annual US research funding for each cause divided by its annual death count.",
    source: "NIH and charity funding estimates · CDC 2023 deaths",
    page: "/death-vs-funding/",
    height: 840,
    kind: "div",
    draw(el) { miDrawPerDeath(el); }
  }
};

/* Dollars-per-death bars. Mirrors the chart on /death-vs-funding/ so the
   embed and the page cannot drift apart visually. */
function miDrawPerDeath(container) {
  container.innerHTML = "";
  const sorted = [...causes].sort((a, b) => b.perDeath - a.perDeath);
  const maxLog = Math.log10(d3.max(sorted, d => d.perDeath));
  const minLog = Math.log10(d3.min(sorted, d => d.perDeath));
  sorted.forEach(d => {
    const frac = (Math.log10(d.perDeath) - minLog) / (maxLog - minLog);
    const amount = d.perDeath >= 1e6 ? "$" + (d.perDeath / 1e6).toFixed(1) + "M"
      : d.perDeath >= 1000 ? "$" + Math.round(d.perDeath / 1000) + "k"
      : "$" + Math.round(d.perDeath);
    const row = document.createElement("div");
    row.className = "fpd-row";
    row.innerHTML =
      '<div class="name" style="color:' + d.color + '">' + (typeof locName === "function" ? locName(d) : d.name) + "</div>" +
      '<div class="fpd-bar-container"><div class="fpd-bar" style="width:' + (5 + frac * 92) + "%; background:" + d.color + ';">' +
      "<span>" + d3.format(",")(d.deaths) + " deaths · " + fmt$(d.funding) + "</span></div></div>" +
      '<div class="score">' + amount + "</div>";
    container.appendChild(row);
  });
}

/* Tell the host page how tall we are, so an embedder can auto-size the
   iframe instead of guessing. Opt-in on their side; harmless if ignored. */
function miPostHeight(slug) {
  const h = Math.ceil(document.documentElement.scrollHeight);
  try { parent.postMessage({ type: "mi-embed-height", slug: slug, height: h }, "*"); } catch (e) {}
}

function mountEmbed(slug) {
  const cfg = MI_EMBEDS[slug];
  const host = document.getElementById("miEmbedChart");
  if (!cfg || !host) return;

  const draw = () => { try { cfg.draw(host); } catch (e) { console.error("embed draw failed", e); } };
  draw();

  let t;
  window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { draw(); miPostHeight(slug); }, 180); });
  if (window.ResizeObserver) new ResizeObserver(() => miPostHeight(slug)).observe(document.body);
  miPostHeight(slug);
  window.addEventListener("load", () => miPostHeight(slug));
}

/* ---------- "Embed this chart" button, used on the site itself ----------
   Call miEmbedButton(containerEl, slug) to drop a button that reveals a
   copy-ready iframe snippet. */
function miEmbedCode(slug) {
  const cfg = MI_EMBEDS[slug] || { height: 760 };
  return '<iframe src="https://mortalityindex.com/embed/' + slug + '/" ' +
    'width="100%" height="' + cfg.height + '" style="border:0;max-width:100%" ' +
    'loading="lazy" title="' + (cfg.title || "MortalityIndex chart") + ' — MortalityIndex"></iframe>';
}

function miEmbedButton(container, slug) {
  if (!container || !MI_EMBEDS[slug]) return;
  const label = typeof t === "function" ? t("Embed this chart") : "Embed this chart";
  const copied = typeof t === "function" ? t("Copied") : "Copied";
  const wrap = document.createElement("div");
  wrap.className = "mi-embed-tool";
  wrap.innerHTML =
    '<button type="button" class="mi-embed-btn">' +
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">' +
    '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>' +
    "<span>" + label + "</span></button>" +
    '<div class="mi-embed-panel" hidden><textarea readonly rows="3"></textarea>' +
    '<button type="button" class="mi-embed-copy">' + (typeof t === "function" ? t("Copy") : "Copy") + "</button></div>";
  container.appendChild(wrap);

  const btn = wrap.querySelector(".mi-embed-btn");
  const panel = wrap.querySelector(".mi-embed-panel");
  const ta = wrap.querySelector("textarea");
  const copyBtn = wrap.querySelector(".mi-embed-copy");
  ta.value = miEmbedCode(slug);

  btn.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) { ta.focus(); ta.select(); }
  });
  copyBtn.addEventListener("click", async () => {
    ta.select();
    try { await navigator.clipboard.writeText(ta.value); }
    catch (e) { document.execCommand("copy"); }
    const old = copyBtn.textContent;
    copyBtn.textContent = copied;
    setTimeout(() => { copyBtn.textContent = old; }, 1600);
  });
}
