export type Metric = 'deaths' | 'news' | 'philanthropy' | 'government' | 'gap';

export type Topic = {
  name: string;
  slug: string;
  gdelt_query: string | null;
};

export type Country = {
  iso3: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  population_2025: number;
  has_sourced_records: boolean;
};

export type DataRecord = {
  id: string;
  year: 2025;
  region: string;
  country: string;
  country_iso3: string;
  topic: string;
  topic_slug: string;
  metric_deaths_topic: number | null;
  metric_deaths_total: number | null;
  metric_news_articles: number | null;
  metric_philanthropy_usd: number | null;
  metric_government_spend_usd: number | null;
  sources: string[];
  confidence_score: number; // 0..1
  notes: string;
};

export type Meta = {
  year: 2025;
  compiled_on: string;
  notes: string;
  record_count: number;
  sourced_record_count: number;
  estimated_record_count: number;
  no_data_count: number;
  topics: Topic[];
  regions: string[];
  gdelt_topic_queries: { [topic: string]: string };
};
