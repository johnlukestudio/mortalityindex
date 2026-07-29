'use client';
import { EChart } from './EChart';
import type { DataRecord } from '@/lib/types';
import { METRIC_COLOR } from '@/lib/metrics';
import { fmtNum, fmtUSD } from '@/lib/format';

/**
 * Diverging bar: share-of-deaths (left) vs share-of-news (right), per topic.
 * The single strongest visual of "mismatch" on the home page.
 */
export function MismatchBars({ records, height = 360 }: { records: DataRecord[]; height?: number }) {
  // aggregate by topic
  const byTopic = new Map<string, { deaths: number; news: number; phil: number; gov: number }>();
  for (const r of records) {
    if (r.country_iso3 === 'WLD') continue;
    const cur = byTopic.get(r.topic) || { deaths: 0, news: 0, phil: 0, gov: 0 };
    cur.deaths += r.metric_deaths_topic ?? 0;
    cur.news += r.metric_news_articles ?? 0;
    cur.phil += r.metric_philanthropy_usd ?? 0;
    cur.gov += r.metric_government_spend_usd ?? 0;
    byTopic.set(r.topic, cur);
  }
  const totals = { deaths: 0, news: 0 };
  for (const v of byTopic.values()) { totals.deaths += v.deaths; totals.news += v.news; }

  const rows = Array.from(byTopic.entries()).map(([topic, v]) => ({
    topic,
    deathsShare: totals.deaths ? v.deaths / totals.deaths : 0,
    newsShare: totals.news ? v.news / totals.news : 0,
    deaths: v.deaths,
    news: v.news,
    phil: v.phil,
    gov: v.gov,
  }));
  rows.sort((a, b) => b.deathsShare - a.deathsShare);
  const topics = rows.map((r) => r.topic);

  const option: any = {
    backgroundColor: 'transparent',
    grid: { left: 150, right: 30, top: 30, bottom: 30 },
    legend: { textStyle: { color: '#9aa6b8' }, top: 0 },
    tooltip: {
      backgroundColor: '#0d1117',
      borderColor: '#1e2631',
      textStyle: { color: '#e7edf5' },
      formatter: (arr: any) => {
        const a = Array.isArray(arr) ? arr : [arr];
        const row = rows[a[0].dataIndex];
        return `<div style="font-weight:600;margin-bottom:4px">${row.topic}</div>
          <div style="display:flex;gap:12px"><span style="color:${METRIC_COLOR.deaths}">● Deaths</span><b style="margin-left:auto">${fmtNum(row.deaths)} (${(row.deathsShare * 100).toFixed(1)}%)</b></div>
          <div style="display:flex;gap:12px"><span style="color:${METRIC_COLOR.news}">● News</span><b style="margin-left:auto">${fmtNum(row.news)} (${(row.newsShare * 100).toFixed(1)}%)</b></div>
          <div style="display:flex;gap:12px"><span style="color:${METRIC_COLOR.philanthropy}">● Philanthropy</span><b style="margin-left:auto">${fmtUSD(row.phil)}</b></div>
          <div style="display:flex;gap:12px"><span style="color:${METRIC_COLOR.government}">● Gov. spend</span><b style="margin-left:auto">${fmtUSD(row.gov)}</b></div>`;
      },
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        color: '#5b6778',
        formatter: (v: number) => `${Math.abs(v * 100).toFixed(0)}%`,
      },
      splitLine: { lineStyle: { color: '#141922' } },
      axisLine: { show: false },
    },
    yAxis: {
      type: 'category',
      data: topics,
      axisLabel: { color: '#9aa6b8' },
      axisLine: { lineStyle: { color: '#1e2631' } },
    },
    series: [
      {
        name: 'Deaths (share)',
        type: 'bar',
        stack: 'mismatch',
        data: rows.map((r) => -r.deathsShare),
        itemStyle: { color: METRIC_COLOR.deaths, borderRadius: [4, 0, 0, 4] },
        label: { show: true, position: 'left', color: '#e7edf5', formatter: (p: any) => `${(Math.abs(p.value) * 100).toFixed(1)}%` },
      },
      {
        name: 'News (share)',
        type: 'bar',
        stack: 'mismatch',
        data: rows.map((r) => r.newsShare),
        itemStyle: { color: METRIC_COLOR.news, borderRadius: [0, 4, 4, 0] },
        label: { show: true, position: 'right', color: '#e7edf5', formatter: (p: any) => `${(p.value * 100).toFixed(1)}%` },
      },
    ],
  };
  return <EChart option={option} height={height} />;
}
