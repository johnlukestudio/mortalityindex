'use client';
import { EChart } from './EChart';
import type { DataRecord } from '@/lib/types';
import { METRIC_COLOR } from '@/lib/metrics';
import { fmtNum, fmtUSD } from '@/lib/format';

/**
 * For a country: small-multiple-ish radar/bars of the 4 core metrics per topic.
 * Rendered as a stacked-100% bar per topic so the shape of the mismatch is
 * immediately visible.
 */
export function TopicBreakdown({ records, height = 360 }: { records: DataRecord[]; height?: number }) {
  const topics = Array.from(new Set(records.map((r) => r.topic)));
  // For each topic, normalize deaths/news/phil/gov to their own scales across topics
  const maxes = {
    deaths: Math.max(1, ...records.map((r) => r.metric_deaths_topic ?? 0)),
    news: Math.max(1, ...records.map((r) => r.metric_news_articles ?? 0)),
    phil: Math.max(1, ...records.map((r) => r.metric_philanthropy_usd ?? 0)),
    gov: Math.max(1, ...records.map((r) => r.metric_government_spend_usd ?? 0)),
  };

  function norm(v: number | null, m: number) {
    if (v == null || v <= 0) return 0;
    return Math.log10(1 + v) / Math.log10(1 + m);
  }

  const byTopic = new Map(records.map((r) => [r.topic, r]));

  const series = [
    { key: 'deaths', label: 'Deaths', color: METRIC_COLOR.deaths, raw: (r: DataRecord) => r.metric_deaths_topic, fmt: fmtNum, max: maxes.deaths },
    { key: 'news', label: 'News', color: METRIC_COLOR.news, raw: (r: DataRecord) => r.metric_news_articles, fmt: fmtNum, max: maxes.news },
    { key: 'phil', label: 'Philanthropy', color: METRIC_COLOR.philanthropy, raw: (r: DataRecord) => r.metric_philanthropy_usd, fmt: fmtUSD, max: maxes.phil },
    { key: 'gov', label: 'Gov. spend', color: METRIC_COLOR.government, raw: (r: DataRecord) => r.metric_government_spend_usd, fmt: fmtUSD, max: maxes.gov },
  ];

  const option: any = {
    backgroundColor: 'transparent',
    grid: { left: 140, right: 24, top: 30, bottom: 30 },
    legend: { textStyle: { color: '#9aa6b8' }, top: 0 },
    tooltip: {
      backgroundColor: '#0d1117',
      borderColor: '#1e2631',
      textStyle: { color: '#e7edf5' },
      trigger: 'axis',
      formatter: (arr: any[]) => {
        const topic = arr[0].name;
        const r = byTopic.get(topic);
        if (!r) return topic;
        return `<div style="font-weight:600;margin-bottom:4px">${topic}</div>
          ${arr.map((p) => `<div style="display:flex;gap:12px"><span style="color:${p.color}">● ${p.seriesName}</span><b style="margin-left:auto">${p.data.label}</b></div>`).join('')}`;
      },
    },
    xAxis: {
      type: 'value',
      max: 1,
      axisLabel: { color: '#5b6778', formatter: (v: number) => (v === 1 ? 'max' : v === 0 ? '0' : '') },
      splitLine: { lineStyle: { color: '#141922' } },
      axisLine: { show: false },
    },
    yAxis: {
      type: 'category',
      data: topics,
      axisLabel: { color: '#9aa6b8' },
      axisLine: { lineStyle: { color: '#1e2631' } },
    },
    series: series.map((s) => ({
      name: s.label,
      type: 'bar',
      barWidth: 7,
      itemStyle: { color: s.color, borderRadius: 2 },
      data: topics.map((t) => {
        const r = byTopic.get(t);
        const raw = r ? s.raw(r) : null;
        return { value: norm(raw, s.max), label: s.fmt(raw) };
      }),
    })),
  };

  return <EChart option={option} height={height} />;
}
