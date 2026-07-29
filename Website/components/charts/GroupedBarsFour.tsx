'use client';
import { EChart } from './EChart';
import type { DataRecord } from '@/lib/types';
import { METRIC_COLOR } from '@/lib/metrics';
import { fmtNum, fmtUSD } from '@/lib/format';

/**
 * Compact four-metric comparison for one or two records.
 * Each metric is normalized to its own log scale (0..1) so the bars are
 * visually comparable without fighting across units.
 */
export function GroupedBarsFour({
  records,
  height = 240,
}: {
  records: DataRecord[];
  height?: number;
}) {
  const metrics = [
    { key: 'deaths', label: 'Deaths', color: METRIC_COLOR.deaths, raw: (r: DataRecord) => r.metric_deaths_topic, fmt: fmtNum },
    { key: 'news', label: 'News articles', color: METRIC_COLOR.news, raw: (r: DataRecord) => r.metric_news_articles, fmt: fmtNum },
    { key: 'phil', label: 'Philanthropy $', color: METRIC_COLOR.philanthropy, raw: (r: DataRecord) => r.metric_philanthropy_usd, fmt: fmtUSD },
    { key: 'gov', label: 'Gov. spend $', color: METRIC_COLOR.government, raw: (r: DataRecord) => r.metric_government_spend_usd, fmt: fmtUSD },
  ];

  // Normalize each metric to its max within this set of records
  const norm = metrics.map((m) => {
    const max = Math.max(0, ...records.map((r) => m.raw(r) ?? 0));
    return { ...m, max };
  });

  const option: any = {
    backgroundColor: 'transparent',
    grid: { left: 110, right: 28, top: 20, bottom: 30 },
    legend: { show: records.length > 1, textStyle: { color: '#9aa6b8' }, top: 0 },
    xAxis: {
      type: 'value',
      max: 1,
      min: 0,
      axisLine: { lineStyle: { color: '#1e2631' } },
      axisLabel: { color: '#5b6778', formatter: (v: number) => (v === 0 ? '0' : v === 1 ? 'max' : '') },
      splitLine: { lineStyle: { color: '#141922' } },
    },
    yAxis: {
      type: 'category',
      data: metrics.map((m) => m.label),
      axisLine: { lineStyle: { color: '#1e2631' } },
      axisLabel: { color: '#9aa6b8' },
    },
    tooltip: {
      backgroundColor: '#0d1117',
      borderColor: '#1e2631',
      textStyle: { color: '#e7edf5' },
      trigger: 'axis',
      formatter: (arr: any[]) => {
        const metricLabel = arr?.[0]?.name ?? '';
        return [
          `<div style="font-weight:600">${metricLabel}</div>`,
          ...arr.map((p) => {
            const r = p.data.record as DataRecord;
            const raw = p.data.raw;
            const fmt = p.data.fmtKey === 'usd' ? fmtUSD : fmtNum;
            return `<div style="display:flex;gap:10px"><span style="color:${p.color}">● ${r.country}</span><b style="margin-left:auto">${fmt(raw)}</b></div>`;
          }),
        ].join('');
      },
    },
    series: records.map((r, idx) => ({
      name: r.country,
      type: 'bar',
      barWidth: 16,
      itemStyle: {
        color: (p: any) => norm[p.dataIndex].color,
        borderRadius: [0, 4, 4, 0],
        opacity: records.length > 1 ? (idx === 0 ? 1 : 0.45) : 1,
      },
      data: norm.map((m) => {
        const raw = m.raw(r);
        const v = raw == null || m.max === 0 ? 0 : Math.log10(1 + raw) / Math.log10(1 + m.max);
        return { value: v, raw, fmtKey: m.key === 'phil' || m.key === 'gov' ? 'usd' : 'num', record: r };
      }),
    })),
  };

  return <EChart option={option} height={height} />;
}
