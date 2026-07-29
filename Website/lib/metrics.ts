import type { DataRecord, Metric } from './types';

export function articlesPerDeath(r: DataRecord): number | null {
  if (r.metric_news_articles == null || !r.metric_deaths_topic) return null;
  return r.metric_news_articles / r.metric_deaths_topic;
}

export function philPerDeath(r: DataRecord): number | null {
  if (r.metric_philanthropy_usd == null || !r.metric_deaths_topic) return null;
  return r.metric_philanthropy_usd / r.metric_deaths_topic;
}

export function govPerDeath(r: DataRecord): number | null {
  if (r.metric_government_spend_usd == null || !r.metric_deaths_topic) return null;
  return r.metric_government_spend_usd / r.metric_deaths_topic;
}

export function combinedPerDeath(r: DataRecord): number | null {
  if (!r.metric_deaths_topic) return null;
  const phil = r.metric_philanthropy_usd ?? 0;
  const gov = r.metric_government_spend_usd ?? 0;
  if (r.metric_philanthropy_usd == null && r.metric_government_spend_usd == null) return null;
  return (phil + gov) / r.metric_deaths_topic;
}

export function dollarsPerArticle(r: DataRecord): number | null {
  if (!r.metric_news_articles) return null;
  const phil = r.metric_philanthropy_usd ?? 0;
  const gov = r.metric_government_spend_usd ?? 0;
  if (r.metric_philanthropy_usd == null && r.metric_government_spend_usd == null) return null;
  return (phil + gov) / r.metric_news_articles;
}

export function metricValue(r: DataRecord, m: Metric): number | null {
  switch (m) {
    case 'deaths':
      return r.metric_deaths_topic;
    case 'news':
      return r.metric_news_articles;
    case 'philanthropy':
      return r.metric_philanthropy_usd;
    case 'government':
      return r.metric_government_spend_usd;
    case 'gap':
      return null; // computed separately
  }
}

export const METRIC_LABEL: Record<Metric, string> = {
  deaths: 'Deaths',
  news: 'News articles',
  philanthropy: 'Philanthropy $',
  government: 'Gov. spend $',
  gap: 'Gap Score',
};

export const METRIC_COLOR: Record<Metric, string> = {
  deaths: '#ff5a3c',
  news: '#4aa3ff',
  philanthropy: '#3ccf7a',
  government: '#b57bff',
  gap: '#f7c948',
};
