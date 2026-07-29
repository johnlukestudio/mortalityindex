import datasetJson from '@/public/data/dataset.json';
import countriesJson from '@/public/data/countries.json';
import topicsJson from '@/public/data/topics.json';
import metaJson from '@/public/data/meta.json';
import type { Country, DataRecord, Meta, Topic } from './types';

export const dataset: DataRecord[] = datasetJson as unknown as DataRecord[];
export const countries: Country[] = countriesJson as unknown as Country[];
export const topics: Topic[] = topicsJson as unknown as Topic[];
export const meta: Meta = metaJson as unknown as Meta;

export const countryByIso = new Map(countries.map((c) => [c.iso3, c]));
export const topicBySlug = new Map(topics.map((t) => [t.slug, t]));

export const TOPIC_ALL = '__ALL__';
export const TOPIC_ALL_LABEL = 'All topics';

/**
 * Aggregated record for a country across all topics. Sums non-null metrics.
 * confidence_score = weighted average by the number of contributing metrics.
 */
export function aggregateCountry(iso3: string): DataRecord | null {
  const rows = dataset.filter((r) => r.country_iso3 === iso3);
  if (rows.length === 0) return null;
  const c = countryByIso.get(iso3);
  if (!c) return null;
  let deaths = 0, dHas = false;
  let news = 0, nHas = false;
  let phil = 0, pHas = false;
  let gov = 0, gHas = false;
  const sources = new Set<string>();
  let confSum = 0, confN = 0;
  for (const r of rows) {
    if (r.metric_deaths_topic != null) { deaths += r.metric_deaths_topic; dHas = true; }
    if (r.metric_news_articles != null) { news += r.metric_news_articles; nHas = true; }
    if (r.metric_philanthropy_usd != null) { phil += r.metric_philanthropy_usd; pHas = true; }
    if (r.metric_government_spend_usd != null) { gov += r.metric_government_spend_usd; gHas = true; }
    r.sources.forEach((s) => sources.add(s));
    if (r.confidence_score > 0) { confSum += r.confidence_score; confN += 1; }
  }
  return {
    id: `AGG-${iso3}`,
    year: 2025,
    region: c.region,
    country: c.name,
    country_iso3: iso3,
    topic: TOPIC_ALL_LABEL,
    topic_slug: 'all-topics',
    metric_deaths_topic: dHas ? deaths : null,
    metric_deaths_total: rows[0]?.metric_deaths_total ?? null,
    metric_news_articles: nHas ? news : null,
    metric_philanthropy_usd: pHas ? phil : null,
    metric_government_spend_usd: gHas ? gov : null,
    sources: Array.from(sources),
    confidence_score: confN > 0 ? confSum / confN : 0,
    notes: 'Aggregate across all topics for this country.',
  };
}

/** Find a record for a country + topic. If topic is TOPIC_ALL, returns the aggregate. */
export function getRecord(iso3: string, topicName: string | null): DataRecord | null {
  if (!topicName || topicName === TOPIC_ALL) return aggregateCountry(iso3);
  return dataset.find((r) => r.country_iso3 === iso3 && r.topic === topicName) ?? null;
}

/** All records for a topic (excluding World). */
export function recordsForTopic(topicName: string | null): DataRecord[] {
  if (!topicName || topicName === TOPIC_ALL) {
    // One aggregate per country (excluding WLD)
    return countries
      .filter((c) => c.iso3 !== 'WLD')
      .map((c) => aggregateCountry(c.iso3))
      .filter((r): r is DataRecord => r != null);
  }
  return dataset.filter((r) => r.topic === topicName && r.country_iso3 !== 'WLD');
}

/** For a given country, rank its topics by deaths (desc). Returns the top. */
export function topTopicForCountry(iso3: string): string | null {
  const rows = dataset.filter(
    (r) => r.country_iso3 === iso3 && r.metric_deaths_topic != null && r.metric_deaths_topic > 0
  );
  if (rows.length === 0) return null;
  rows.sort((a, b) => (b.metric_deaths_topic ?? 0) - (a.metric_deaths_topic ?? 0));
  return rows[0].topic;
}
