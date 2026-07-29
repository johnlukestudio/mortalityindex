'use client';

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import { scaleSequentialLog, scaleSequential } from 'd3-scale';
import {
  interpolateInferno,
  interpolateBlues,
  interpolateGreens,
  interpolatePurples,
  interpolateYlOrRd,
} from 'd3-scale-chromatic';
import { useExplore } from '@/lib/store';
import { countries, countryByIso, getRecord, topTopicForCountry, TOPIC_ALL } from '@/lib/data';
import { computeGapScores } from '@/lib/gapScore';
import { recordsForTopic } from '@/lib/data';
import { METRIC_COLOR, METRIC_LABEL, metricValue } from '@/lib/metrics';
import { fmtNum, fmtRatio, fmtUSD } from '@/lib/format';
import type { Metric } from '@/lib/types';
import { Search, X } from 'lucide-react';

// react-globe.gl pulls three.js — SSR-off.
const ReactGlobe = dynamic(() => import('react-globe.gl'), { ssr: false });

const GEOJSON_URL =
  'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Minimal local chromatic substitute (tiny) so we don't need d3-scale-chromatic
// package. Keeps bundle lean.
// See lib/chromatic.ts
type GlobeFeature = {
  type: 'Feature';
  id?: string | number;
  properties: { name?: string; ISO_A3?: string; iso_a3?: string; [k: string]: any };
  geometry: any;
};

export function Globe() {
  const { country, topic, globeMetric, setCountry, setTopic, setGlobeMetric } = useExplore();
  const [features, setFeatures] = useState<GlobeFeature[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [dims, setDims] = useState({ w: 800, h: 520 });
  const globeRef = useRef<any>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // load GeoJSON once
  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const res = await fetch(GEOJSON_URL);
        const topo = await res.json();
        // convert topojson to geojson via topojson-client inline (lazy)
        const { feature } = await import('topojson-client');
        const geo: any = feature(topo, topo.objects.countries);
        if (!dead) setFeatures(geo.features);
      } catch (e) {
        console.warn('Globe: failed to load GeoJSON', e);
      }
    })();
    return () => {
      dead = true;
    };
  }, []);

  // size
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setDims({ w: el.clientWidth, h: Math.max(420, Math.min(el.clientHeight || 520, 640)) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // build a per-ISO3 value map for the chosen metric + topic
  const valueMap = useMemo(() => {
    const rows = recordsForTopic(topic === TOPIC_ALL ? null : topic);
    const scores = globeMetric === 'gap' ? computeGapScores(rows) : null;
    const m = new Map<string, number>();
    for (const r of rows) {
      if (globeMetric === 'gap') {
        const s = scores!.get(r.id);
        if (s != null && Number.isFinite(s)) m.set(r.country_iso3, s);
      } else {
        const v = metricValue(r, globeMetric as Exclude<Metric, 'gap'>);
        if (v != null && Number.isFinite(v)) m.set(r.country_iso3, v);
      }
    }
    return m;
  }, [topic, globeMetric]);

  const colorScale = useMemo(() => {
    const values = Array.from(valueMap.values());
    if (values.length === 0) return () => '#1e2631';
    const vmin = Math.min(...values);
    const vmax = Math.max(...values);
    const interp = pickInterpolator(globeMetric);
    if (globeMetric === 'gap' || vmin <= 0) {
      const s = scaleSequential(interp).domain([vmin, vmax]);
      return (v: number) => s(v);
    }
    const s = scaleSequentialLog(interp).domain([Math.max(vmin, 1), vmax]);
    return (v: number) => s(v);
  }, [valueMap, globeMetric]);

  // country resolution: try ISO_A3 / id / name match
  function isoOf(feat: GlobeFeature): string | null {
    const p = feat.properties || {};
    const direct = p.ISO_A3 || p.iso_a3 || p.ADM0_A3 || p.adm0_a3;
    if (direct && direct !== '-99') return direct;
    // world-atlas uses numeric id (ISO 3166-1 numeric). map via our country list:
    if (feat.id) {
      const match = countries.find((c) => (ISO_NUMERIC_TO_A3 as any)[String(feat.id).padStart(3, '0')] === c.iso3);
      if (match) return match.iso3;
    }
    const n = (p.name || p.NAME || '').toLowerCase();
    if (!n) return null;
    const byName = countries.find((c) => c.name.toLowerCase() === n);
    return byName?.iso3 ?? null;
  }

  const polygonCapColor = (feat: any) => {
    const iso = isoOf(feat);
    if (!iso) return '#1e2631';
    const v = valueMap.get(iso);
    if (v == null) return '#141922';
    if (hover === iso) return '#ffffff';
    if (country === iso) return '#ffffff';
    return colorScale(v) as string;
  };

  const polygonSideColor = () => 'rgba(30,38,49,0.45)';
  const polygonStrokeColor = (feat: any) => {
    const iso = isoOf(feat);
    if (country === iso) return '#ffffff';
    if (hover === iso) return '#ffffff';
    return '#0d1117';
  };

  const polygonLabel = (feat: any) => {
    const iso = isoOf(feat);
    if (!iso) return '';
    const c = countryByIso.get(iso);
    const r = getRecord(iso, topic === TOPIC_ALL ? null : topic);
    const name = c?.name ?? feat.properties?.name ?? iso;
    if (!r) return `<div style="padding:8px 10px;background:#0d1117;border:1px solid #1e2631;border-radius:8px;color:#e7edf5;font-size:12px"><b>${name}</b><br/><span style="color:#9aa6b8">No data yet</span></div>`;
    return `
      <div style="padding:10px 12px;background:#0d1117;border:1px solid #1e2631;border-radius:8px;color:#e7edf5;font-size:12px;min-width:220px;font-family:ui-sans-serif,system-ui,sans-serif">
        <div style="font-weight:600;margin-bottom:6px">${name} <span style="color:#9aa6b8;font-weight:400">· ${r.topic}</span></div>
        ${row('Deaths', fmtNum(r.metric_deaths_topic), '#ff5a3c')}
        ${row('News articles', fmtNum(r.metric_news_articles), '#4aa3ff')}
        ${row('Philanthropy', fmtUSD(r.metric_philanthropy_usd), '#3ccf7a')}
        ${row('Gov. spend', fmtUSD(r.metric_government_spend_usd), '#b57bff')}
        <div style="margin-top:6px;color:#9aa6b8;font-size:11px">Click to select</div>
      </div>`;
  };

  function onPolyClick(feat: any) {
    const iso = isoOf(feat);
    if (!iso) return;
    setCountry(iso);
    // default topic = top death topic for that country
    if (topic === TOPIC_ALL) {
      const t = topTopicForCountry(iso);
      if (t) setTopic(t);
    }
    // rotate to country
    const c = countryByIso.get(iso);
    if (c && globeRef.current) {
      globeRef.current.pointOfView({ lat: c.lat, lng: c.lon, altitude: 1.8 }, 900);
    }
  }

  function onSearchSelect(iso: string) {
    setSearch('');
    setSearchOpen(false);
    setCountry(iso);
    const c = countryByIso.get(iso);
    if (c && globeRef.current) {
      globeRef.current.pointOfView({ lat: c.lat, lng: c.lon, altitude: 1.8 }, 900);
    }
  }

  const filteredSearch = useMemo(() => {
    if (!search) return countries.filter((c) => c.iso3 !== 'WLD').slice(0, 10);
    const q = search.toLowerCase();
    return countries.filter((c) => c.iso3 !== 'WLD' && (c.name.toLowerCase().includes(q) || c.iso3.toLowerCase() === q)).slice(0, 12);
  }, [search]);

  const selectedRecord = country ? getRecord(country, topic === TOPIC_ALL ? null : topic) : null;

  const metrics: Metric[] = ['gap', 'deaths', 'news', 'philanthropy', 'government'];

  return (
    <div className="relative rounded-xl border border-bg-border bg-bg-raised overflow-hidden shadow-card">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-bg-border">
        <div className="text-xs uppercase tracking-widest text-ink-muted mr-2">Color by</div>
        {metrics.map((m) => (
          <button
            key={m}
            className="qk-btn"
            data-active={globeMetric === m}
            onClick={() => setGlobeMetric(m)}
            style={{ boxShadow: globeMetric === m ? `inset 0 -2px 0 ${METRIC_COLOR[m]}` : undefined }}
          >
            {METRIC_LABEL[m]}
          </button>
        ))}
        <div className="ml-auto relative">
          <button className="qk-btn" onClick={() => setSearchOpen((s) => !s)}>
            <Search size={12} /> Jump to country
          </button>
          {searchOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 z-20 bg-bg-raised border border-bg-border rounded-lg shadow-card p-2">
              <div className="flex items-center gap-2 px-2 py-1 bg-bg-elev rounded border border-bg-border">
                <Search size={12} className="text-ink-muted" />
                <input
                  autoFocus
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search country…"
                  className="bg-transparent outline-none w-full text-sm"
                />
                {search && (
                  <button onClick={() => setSearch('')}><X size={12} /></button>
                )}
              </div>
              <div className="mt-2 max-h-72 overflow-auto">
                {filteredSearch.length === 0 && (
                  <div className="px-2 py-1 text-xs text-ink-muted">No match.</div>
                )}
                {filteredSearch.map((c) => (
                  <button
                    key={c.iso3}
                    onClick={() => onSearchSelect(c.iso3)}
                    className="w-full text-left px-2 py-1.5 rounded hover:bg-bg-elev text-sm flex items-center justify-between"
                  >
                    <span>{c.name}</span>
                    <span className="text-xs text-ink-muted font-mono">{c.iso3}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div ref={wrapRef} className="relative h-[520px] bg-[#06080c]">
        {features.length > 0 && (
          <ReactGlobe
            ref={globeRef as any}
            width={dims.w}
            height={dims.h}
            backgroundColor="rgba(0,0,0,0)"
            globeImageUrl={null as any}
            showAtmosphere
            atmosphereColor="#4aa3ff"
            atmosphereAltitude={0.18}
            polygonsData={features}
            polygonCapColor={polygonCapColor as any}
            polygonSideColor={polygonSideColor as any}
            polygonStrokeColor={polygonStrokeColor as any}
            polygonAltitude={(f: any) => (hover === isoOf(f) || country === isoOf(f) ? 0.02 : 0.006)}
            polygonLabel={polygonLabel as any}
            onPolygonHover={(p: any) => setHover(p ? isoOf(p) : null)}
            onPolygonClick={onPolyClick as any}
            polygonsTransitionDuration={250}
          />
        )}

        {/* selection info panel */}
        {selectedRecord && (
          <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 p-3 bg-bg-raised/90 backdrop-blur border border-bg-border rounded-lg shadow-card anim-in">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-ink-muted">Selected</div>
                <div className="text-lg font-semibold">{selectedRecord.country}</div>
                <div className="text-xs text-ink-secondary">{selectedRecord.topic} · 2025</div>
              </div>
              <button onClick={() => setCountry(null)} className="text-ink-muted hover:text-ink-primary">
                <X size={14} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
              <Stat label="Deaths" value={fmtNum(selectedRecord.metric_deaths_topic)} color="#ff5a3c" />
              <Stat label="News articles" value={fmtNum(selectedRecord.metric_news_articles)} color="#4aa3ff" />
              <Stat label="Philanthropy" value={fmtUSD(selectedRecord.metric_philanthropy_usd)} color="#3ccf7a" />
              <Stat label="Gov. spend" value={fmtUSD(selectedRecord.metric_government_spend_usd)} color="#b57bff" />
            </div>
            <div className="mt-2 pt-2 border-t border-bg-border grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-ink-secondary">
              <div>Articles / death: <span className="text-ink-primary">{fmtRatio(ratio(selectedRecord.metric_news_articles, selectedRecord.metric_deaths_topic))}</span></div>
              <div>$ / death: <span className="text-ink-primary">{fmtUSD(ratio((selectedRecord.metric_philanthropy_usd ?? 0) + (selectedRecord.metric_government_spend_usd ?? 0), selectedRecord.metric_deaths_topic))}</span></div>
            </div>
            {selectedRecord.confidence_score < 0.4 && (
              <div className="mt-2 text-[11px] text-metric-gap">⚠ Low-confidence estimate. See Sources.</div>
            )}
          </div>
        )}

        {country && !selectedRecord && (
          <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 p-3 bg-bg-raised/90 border border-bg-border rounded-lg">
            <div className="font-medium">{countryByIso.get(country)?.name ?? country}</div>
            <div className="text-xs text-ink-muted mt-1">No data yet for this topic.</div>
          </div>
        )}
      </div>
    </div>
  );
}

function ratio(a: number | null, b: number | null): number | null {
  if (a == null || b == null || b === 0) return null;
  return a / b;
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="p-2 rounded bg-bg-elev border border-bg-border">
      <div className="text-[10px] uppercase tracking-widest text-ink-muted flex items-center gap-1">
        <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: color }} />
        {label}
      </div>
      <div className="mt-0.5 font-semibold text-sm">{value}</div>
    </div>
  );
}

function row(label: string, value: string, color: string) {
  return `<div style="display:flex;justify-content:space-between;gap:16px;padding:2px 0">
    <span style="color:#9aa6b8"><span style="display:inline-block;width:6px;height:6px;border-radius:999px;background:${color};margin-right:6px"></span>${label}</span>
    <span style="color:#e7edf5;font-variant-numeric:tabular-nums">${value}</span>
  </div>`;
}

function pickInterpolator(m: Metric) {
  switch (m) {
    case 'deaths': return interpolateYlOrRd;
    case 'news': return interpolateBlues;
    case 'philanthropy': return interpolateGreens;
    case 'government': return interpolatePurples;
    case 'gap':
    default: return interpolateInferno;
  }
}

// ISO 3166-1 numeric → alpha-3 (subset covering world-atlas ids that appear for
// our country registry). The full table is long; we ship only the mapping we
// need for the ~46 registered countries plus a few common others.
const ISO_NUMERIC_TO_A3: Record<string, string> = {
  '004': 'AFG', '008': 'ALB', '012': 'DZA', '024': 'AGO', '032': 'ARG',
  '036': 'AUS', '040': 'AUT', '050': 'BGD', '056': 'BEL', '068': 'BOL',
  '076': 'BRA', '100': 'BGR', '124': 'CAN', '152': 'CHL', '156': 'CHN',
  '158': 'TWN', '170': 'COL', '192': 'CUB', '203': 'CZE', '208': 'DNK',
  '214': 'DOM', '218': 'ECU', '222': 'SLV', '231': 'ETH', '246': 'FIN',
  '250': 'FRA', '268': 'GEO', '276': 'DEU', '288': 'GHA', '300': 'GRC',
  '320': 'GTM', '324': 'GIN', '332': 'HTI', '340': 'HND', '348': 'HUN',
  '352': 'ISL', '356': 'IND', '360': 'IDN', '364': 'IRN', '368': 'IRQ',
  '372': 'IRL', '376': 'ISR', '380': 'ITA', '384': 'CIV', '392': 'JPN',
  '398': 'KAZ', '400': 'JOR', '404': 'KEN', '408': 'PRK', '410': 'KOR',
  '417': 'KGZ', '418': 'LAO', '422': 'LBN', '428': 'LVA', '434': 'LBY',
  '440': 'LTU', '442': 'LUX', '450': 'MDG', '454': 'MWI', '458': 'MYS',
  '466': 'MLI', '478': 'MRT', '484': 'MEX', '496': 'MNG', '504': 'MAR',
  '508': 'MOZ', '512': 'OMN', '516': 'NAM', '524': 'NPL', '528': 'NLD',
  '554': 'NZL', '558': 'NIC', '562': 'NER', '566': 'NGA', '578': 'NOR',
  '586': 'PAK', '591': 'PAN', '598': 'PNG', '600': 'PRY', '604': 'PER',
  '608': 'PHL', '616': 'POL', '620': 'PRT', '624': 'GNB', '626': 'TLS',
  '630': 'PRI', '634': 'QAT', '642': 'ROU', '643': 'RUS', '646': 'RWA',
  '682': 'SAU', '686': 'SEN', '688': 'SRB', '694': 'SLE', '702': 'SGP',
  '703': 'SVK', '704': 'VNM', '705': 'SVN', '706': 'SOM', '710': 'ZAF',
  '716': 'ZWE', '724': 'ESP', '728': 'SSD', '729': 'SDN', '736': 'SDN',
  '752': 'SWE', '756': 'CHE', '760': 'SYR', '762': 'TJK', '764': 'THA',
  '780': 'TTO', '784': 'ARE', '788': 'TUN', '792': 'TUR', '795': 'TKM',
  '800': 'UGA', '804': 'UKR', '807': 'MKD', '818': 'EGY', '826': 'GBR',
  '834': 'TZA', '840': 'USA', '854': 'BFA', '858': 'URY', '860': 'UZB',
  '862': 'VEN', '882': 'WSM', '887': 'YEM', '894': 'ZMB',
};
