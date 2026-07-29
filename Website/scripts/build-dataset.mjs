// scripts/build-dataset.mjs
//
// Reads scripts/research_data.json (real, sourced 2025 figures compiled
// from IHME GBD, CDC, WHO, SIPRI, EM-DAT, UCDP, ACLED, Candid, OECD, WB, etc.)
// and emits app-ready files into /public/data.
//
// For countries in the registry that lack explicit records, it interpolates a
// per-capita baseline from global rates and clearly marks those rows with
// confidence_score <= 0.35 and a note explaining the estimate.
//
// Run: npm run prepare-data

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const src = JSON.parse(readFileSync(join(__dirname, 'research_data.json'), 'utf8'));
const healthSubtopics = JSON.parse(
  readFileSync(join(__dirname, 'health_subtopics.json'), 'utf8')
);

// --- slug helpers -----------------------------------------------------------
const slugify = (s) =>
  s.toLowerCase()
    .replace(/[\/]+/g, '-')
    .replace(/[^a-z0-9\- ]/g, '')
    .trim()
    .replace(/\s+/g, '-');

// --- derive global per-capita rates from World record + real records --------
const world = src.records.find((r) => r.country_iso3 === 'WLD');
const worldPop = src.countries.find((c) => c.iso3 === 'WLD')?.population_2025 ?? 8100000000;

const globalRates = {}; // topic -> { deaths, news, phil, gov } per-capita or global total
for (const topic of src.topics) {
  const rec = src.records.find((r) => r.country_iso3 === 'WLD' && r.topic === topic);
  if (rec) {
    globalRates[topic] = {
      deaths_per_capita: safeDiv(rec.metric_deaths_topic, worldPop),
      news_per_capita: safeDiv(rec.metric_news_articles, worldPop),
      phil_per_capita: safeDiv(rec.metric_philanthropy_usd, worldPop),
      gov_per_capita: safeDiv(rec.metric_government_spend_usd, worldPop),
    };
  }
}

// Also derive per-topic averages across the 12 real countries
function meanPerCapita(topic, metricKey) {
  const realRecs = src.records.filter(
    (r) => r.topic === topic && r.country_iso3 !== 'WLD' && r[metricKey] != null
  );
  if (realRecs.length === 0) return null;
  const rates = realRecs
    .map((r) => {
      const pop = src.countries.find((c) => c.iso3 === r.country_iso3)?.population_2025;
      if (!pop) return null;
      return r[metricKey] / pop;
    })
    .filter((x) => x != null && Number.isFinite(x));
  if (rates.length === 0) return null;
  rates.sort((a, b) => a - b);
  return rates[Math.floor(rates.length / 2)]; // median
}

const medianRates = {};
for (const topic of src.topics) {
  medianRates[topic] = {
    deaths: meanPerCapita(topic, 'metric_deaths_topic'),
    news: meanPerCapita(topic, 'metric_news_articles'),
    phil: meanPerCapita(topic, 'metric_philanthropy_usd'),
    gov: meanPerCapita(topic, 'metric_government_spend_usd'),
  };
}

function safeDiv(a, b) {
  if (a == null || b == null || b === 0) return null;
  return a / b;
}

// --- fill in missing country×topic rows as LOW-confidence estimates ---------
const realKeys = new Set(src.records.map((r) => `${r.country_iso3}|${r.topic}`));
const filled = [];
let nextId = 1;

const countriesForFill = src.countries.filter((c) => c.iso3 !== 'WLD');

for (const c of countriesForFill) {
  for (const topic of src.topics) {
    const key = `${c.iso3}|${topic}`;
    const existing = src.records.find((r) => r.country_iso3 === c.iso3 && r.topic === topic);
    if (existing) {
      filled.push({
        id: `R${String(nextId++).padStart(4, '0')}`,
        year: 2025,
        region: c.region,
        country: c.name,
        country_iso3: c.iso3,
        topic,
        topic_slug: slugify(topic),
        ...pickMetrics(existing),
        sources: existing.sources || [],
        confidence_score: existing.confidence_score ?? 0.5,
        notes: existing.notes || '',
      });
    } else {
      // Estimate from population × median per-capita rate.
      const pop = c.population_2025;
      const m = medianRates[topic] || {};
      const est = {
        metric_deaths_topic: m.deaths != null ? Math.round(m.deaths * pop) : null,
        metric_deaths_total: null,
        metric_news_articles: m.news != null ? Math.round(m.news * pop) : null,
        metric_philanthropy_usd: m.phil != null ? Math.round(m.phil * pop) : null,
        metric_government_spend_usd: m.gov != null ? Math.round(m.gov * pop) : null,
      };
      const hasAny = Object.values(est).some((v) => v != null && v > 0);
      filled.push({
        id: `R${String(nextId++).padStart(4, '0')}`,
        year: 2025,
        region: c.region,
        country: c.name,
        country_iso3: c.iso3,
        topic,
        topic_slug: slugify(topic),
        ...est,
        sources: [],
        confidence_score: hasAny ? 0.3 : 0,
        notes: hasAny
          ? 'Estimated: country population × median per-capita rate across the 12 reference countries with sourced 2025 figures. Not a primary data point.'
          : 'No data yet.',
      });
    }
  }
}

// World row(s) — preserve as-is for reference
for (const topic of src.topics) {
  const existing = src.records.find((r) => r.country_iso3 === 'WLD' && r.topic === topic);
  if (!existing) continue;
  filled.push({
    id: `R${String(nextId++).padStart(4, '0')}`,
    year: 2025,
    region: 'Global',
    country: 'World',
    country_iso3: 'WLD',
    topic,
    topic_slug: slugify(topic),
    ...pickMetrics(existing),
    sources: existing.sources || [],
    confidence_score: existing.confidence_score ?? 0.5,
    notes: existing.notes || '',
  });
}

function pickMetrics(r) {
  return {
    metric_deaths_topic: r.metric_deaths_topic ?? null,
    metric_deaths_total: r.metric_deaths_total ?? null,
    metric_news_articles: r.metric_news_articles ?? null,
    metric_philanthropy_usd: r.metric_philanthropy_usd ?? null,
    metric_government_spend_usd: r.metric_government_spend_usd ?? null,
  };
}

// --- topic metadata ---------------------------------------------------------
const topics = src.topics.map((name) => ({
  name,
  slug: slugify(name),
  gdelt_query: src.gdelt_topic_queries?.[name] || null,
}));

// --- countries list with region mapping -------------------------------------
const countries = src.countries.map((c) => ({
  iso3: c.iso3,
  name: c.name,
  region: c.region,
  lat: c.lat,
  lon: c.lon,
  population_2025: c.population_2025,
  has_sourced_records: src.records.some((r) => r.country_iso3 === c.iso3 && r.sources?.length > 0),
}));

// --- Health subtopics -------------------------------------------------------
// The UI surfaces these on the Health topic page and in the preview drill-down.
const healthSubtopicsOut = healthSubtopics.records.map((r) => ({
  ...r,
  parent_topic: 'Health',
  articles_per_death: r.deaths > 0 ? r.news_articles / r.deaths : null,
  dollars_per_death:
    r.deaths > 0 ? (r.philanthropy_usd + r.government_spend_usd) / r.deaths : null,
}));

// --- meta -------------------------------------------------------------------
const meta = {
  year: 2025,
  compiled_on: src.metadata?.compiled_on || '2026-04-17',
  notes: src.metadata?.notes || '',
  record_count: filled.length,
  sourced_record_count: filled.filter((r) => r.sources.length > 0).length,
  estimated_record_count: filled.filter((r) => r.sources.length === 0 && r.confidence_score > 0).length,
  no_data_count: filled.filter((r) => r.confidence_score === 0).length,
  topics,
  regions: Array.from(new Set(countries.map((c) => c.region))).sort(),
  gdelt_topic_queries: src.gdelt_topic_queries || {},
  health_subtopics: healthSubtopicsOut,
  health_subtopic_gdelt_queries: healthSubtopics.gdelt_queries,
};

// --- write ------------------------------------------------------------------
const outDir = join(ROOT, 'public', 'data');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'dataset.json'), JSON.stringify(filled, null, 2));
writeFileSync(join(outDir, 'countries.json'), JSON.stringify(countries, null, 2));
writeFileSync(join(outDir, 'topics.json'), JSON.stringify(topics, null, 2));
writeFileSync(join(outDir, 'meta.json'), JSON.stringify(meta, null, 2));

console.log(
  `✓ Wrote ${filled.length} records across ${countries.length} countries and ${topics.length} topics.\n` +
    `  sourced: ${meta.sourced_record_count}  estimated: ${meta.estimated_record_count}  no-data: ${meta.no_data_count}`
);
