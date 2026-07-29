'use client';
import { EChart } from './EChart';
import type { DataRecord } from '@/lib/types';
import { useExplore } from '@/lib/store';
import { fmtNum, fmtUSD } from '@/lib/format';
import { METRIC_COLOR } from '@/lib/metrics';

/**
 * Scatterplot: News Articles (x) vs Deaths (y), bubble size = money bucket.
 */
export function ScatterNewsVsDeaths({
  records,
  onSelect,
}: {
  records: DataRecord[];
  onSelect?: (iso3: string) => void;
}) {
  const { bubbleBucket, setBubbleBucket, country } = useExplore();

  function money(r: DataRecord) {
    if (bubbleBucket === 'philanthropy') return r.metric_philanthropy_usd ?? 0;
    if (bubbleBucket === 'government') return r.metric_government_spend_usd ?? 0;
    return (r.metric_philanthropy_usd ?? 0) + (r.metric_government_spend_usd ?? 0);
  }

  const data = records
    .filter((r) => r.metric_news_articles != null && r.metric_deaths_topic != null && r.country_iso3 !== 'WLD')
    .map((r) => ({
      name: r.country,
      value: [r.metric_news_articles, r.metric_deaths_topic, money(r)],
      iso3: r.country_iso3,
      topic: r.topic,
      phil: r.metric_philanthropy_usd,
      gov: r.metric_government_spend_usd,
      selected: country === r.country_iso3,
    }));

  const sizes = data.map((d) => d.value[2] as number);
  const maxMoney = Math.max(1, ...sizes);

  const option = {
    backgroundColor: 'transparent',
    grid: { left: 56, right: 24, top: 20, bottom: 44 },
    xAxis: {
      name: 'News articles (2025, log)',
      nameTextStyle: { color: '#9aa6b8', padding: [16, 0, 0, 0] },
      nameGap: 28,
      type: 'log',
      min: 1,
      axisLine: { lineStyle: { color: '#1e2631' } },
      axisLabel: { color: '#9aa6b8', formatter: (v: number) => fmtNum(v) },
      splitLine: { lineStyle: { color: '#141922' } },
    },
    yAxis: {
      name: 'Deaths (2025, log)',
      nameTextStyle: { color: '#9aa6b8', padding: [0, 0, 8, 0] },
      type: 'log',
      min: 1,
      axisLine: { lineStyle: { color: '#1e2631' } },
      axisLabel: { color: '#9aa6b8', formatter: (v: number) => fmtNum(v) },
      splitLine: { lineStyle: { color: '#141922' } },
    },
    tooltip: {
      backgroundColor: '#0d1117',
      borderColor: '#1e2631',
      textStyle: { color: '#e7edf5' },
      formatter: (p: any) => {
        const d = p.data;
        return `
          <div style="font-weight:600">${d.name} <span style="color:#9aa6b8;font-weight:400">· ${d.topic}</span></div>
          <div style="display:flex;gap:12px;margin-top:4px"><span style="color:${METRIC_COLOR.news}">● News</span><b style="margin-left:auto">${fmtNum(d.value[0])}</b></div>
          <div style="display:flex;gap:12px"><span style="color:${METRIC_COLOR.deaths}">● Deaths</span><b style="margin-left:auto">${fmtNum(d.value[1])}</b></div>
          <div style="display:flex;gap:12px"><span style="color:${METRIC_COLOR.philanthropy}">● Philanthropy</span><b style="margin-left:auto">${fmtUSD(d.phil)}</b></div>
          <div style="display:flex;gap:12px"><span style="color:${METRIC_COLOR.government}">● Gov. spend</span><b style="margin-left:auto">${fmtUSD(d.gov)}</b></div>`;
      },
    },
    series: [
      {
        type: 'scatter',
        symbolSize: (val: number[]) => {
          const v = val[2] || 0;
          return 6 + Math.sqrt(v / maxMoney) * 38;
        },
        data,
        itemStyle: {
          color: (p: any) =>
            bubbleBucket === 'philanthropy'
              ? METRIC_COLOR.philanthropy
              : bubbleBucket === 'government'
              ? METRIC_COLOR.government
              : '#9b8cff',
          opacity: 0.75,
          borderColor: (p: any) => (p.data.selected ? '#ffffff' : 'rgba(255,255,255,0.15)'),
          borderWidth: (p: any) => (p.data.selected ? 2 : 1),
        },
        emphasis: { focus: 'series', itemStyle: { opacity: 1, borderColor: '#fff', borderWidth: 2 } },
        label: {
          show: true,
          formatter: (p: any) => (p.data.selected || p.dataIndex % 4 === 0 ? p.data.iso3 : ''),
          color: '#9aa6b8',
          fontSize: 10,
          position: 'top',
        },
      },
    ],
  } as const;

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <div className="text-xs uppercase tracking-widest text-ink-muted mr-1">Bubble size</div>
        {(['philanthropy', 'government', 'combined'] as const).map((b) => (
          <button key={b} className="qk-btn" data-active={bubbleBucket === b} onClick={() => setBubbleBucket(b)}>
            {b[0].toUpperCase() + b.slice(1)}
          </button>
        ))}
      </div>
      <EChart
        option={option as any}
        height={360}
        onEvents={{
          click: (p: any) => {
            if (p?.data?.iso3 && onSelect) onSelect(p.data.iso3);
          },
        }}
      />
    </div>
  );
}
