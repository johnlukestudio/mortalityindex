'use client';
import { useExplore } from '@/lib/store';
import { countries, topics, TOPIC_ALL, TOPIC_ALL_LABEL, meta } from '@/lib/data';
import { useMemo } from 'react';

export function Filters() {
  const { country, topic, setCountry, setTopic } = useExplore();
  const regions = useMemo(() => meta.regions, []);

  return (
    <div className="p-4 space-y-5 rounded-xl border border-bg-border bg-bg-raised">
      <div>
        <div className="text-[10px] uppercase tracking-widest text-ink-muted mb-2">Year</div>
        <div className="qk-chip">2025</div>
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-ink-muted mb-2">Topic</div>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full bg-bg-elev border border-bg-border rounded px-3 py-2 text-sm"
        >
          <option value={TOPIC_ALL}>{TOPIC_ALL_LABEL}</option>
          {topics.map((t) => (
            <option key={t.slug} value={t.name}>
              {t.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-ink-muted mb-2">Country</div>
        <select
          value={country ?? ''}
          onChange={(e) => setCountry(e.target.value || null)}
          className="w-full bg-bg-elev border border-bg-border rounded px-3 py-2 text-sm"
        >
          <option value="">All countries (world)</option>
          {countries
            .filter((c) => c.iso3 !== 'WLD')
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((c) => (
              <option key={c.iso3} value={c.iso3}>
                {c.name}
              </option>
            ))}
        </select>
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-ink-muted mb-2">Region</div>
        <div className="flex flex-wrap gap-1">
          {regions.map((r) => (
            <span key={r} className="qk-chip">{r}</span>
          ))}
        </div>
      </div>
      <div className="pt-3 border-t border-bg-border text-[11px] text-ink-muted space-y-1">
        <div>{meta.sourced_record_count} sourced records</div>
        <div>{meta.estimated_record_count} low-confidence estimates</div>
      </div>
    </div>
  );
}
