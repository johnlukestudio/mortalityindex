import type { DataRecord } from './types';
import { countryByIso } from './data';

/**
 * GapScore = z(deaths_per_capita) − 0.5·z(log(articles_per_death+1)) − 0.5·z(log(dollars_per_death+1))
 *
 * Higher scores = "quieter killers" — high death burden relative to coverage and money.
 *
 * Computed within a set of comparable records (e.g. all countries for a given topic,
 * or all topics for a given country). NaN where deaths are missing or zero.
 */
export function computeGapScores(records: DataRecord[]): Map<string, number> {
  const deathsPc: { id: string; v: number }[] = [];
  const articlesPd: { id: string; v: number }[] = [];
  const dollarsPd: { id: string; v: number }[] = [];

  for (const r of records) {
    const pop = countryByIso.get(r.country_iso3)?.population_2025;
    if (pop && r.metric_deaths_topic != null && r.metric_deaths_topic > 0) {
      deathsPc.push({ id: r.id, v: r.metric_deaths_topic / pop });
      if (r.metric_news_articles != null && r.metric_news_articles >= 0) {
        articlesPd.push({ id: r.id, v: Math.log(1 + r.metric_news_articles / r.metric_deaths_topic) });
      }
      const dollars = (r.metric_philanthropy_usd ?? 0) + (r.metric_government_spend_usd ?? 0);
      if (dollars > 0) {
        dollarsPd.push({ id: r.id, v: Math.log(1 + dollars / r.metric_deaths_topic) });
      }
    }
  }

  const zMap = (arr: { id: string; v: number }[]) => {
    if (arr.length === 0) return new Map<string, number>();
    const mean = arr.reduce((s, x) => s + x.v, 0) / arr.length;
    const variance = arr.reduce((s, x) => s + (x.v - mean) ** 2, 0) / arr.length;
    const sd = Math.sqrt(variance) || 1;
    return new Map(arr.map((x) => [x.id, (x.v - mean) / sd]));
  };

  const zDeath = zMap(deathsPc);
  const zArt = zMap(articlesPd);
  const zDol = zMap(dollarsPd);

  const out = new Map<string, number>();
  for (const r of records) {
    const d = zDeath.get(r.id);
    if (d == null) {
      continue;
    }
    const a = zArt.get(r.id) ?? 0;
    const m = zDol.get(r.id) ?? 0;
    out.set(r.id, d - 0.5 * a - 0.5 * m);
  }
  return out;
}

/**
 * Convenience: produces a sortable ranked list with the score attached.
 */
export function rankByGap(records: DataRecord[]): Array<DataRecord & { gap_score: number }> {
  const scores = computeGapScores(records);
  return records
    .map((r) => ({ ...r, gap_score: scores.get(r.id) ?? Number.NaN }))
    .filter((r) => Number.isFinite(r.gap_score))
    .sort((a, b) => b.gap_score - a.gap_score);
}
