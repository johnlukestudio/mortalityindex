import { METRIC_COLOR } from '@/lib/metrics';
import type { Metric } from '@/lib/types';

export function MetricCard({
  metric,
  label,
  value,
  sub,
}: {
  metric: Metric;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div
      className="p-4 rounded-xl border border-bg-border bg-bg-raised"
      style={{ boxShadow: `inset 0 1px 0 rgba(255,255,255,0.02), inset 0 -2px 0 ${METRIC_COLOR[metric]}22` }}
    >
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-ink-muted">
        <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: METRIC_COLOR[metric] }} />
        {label}
      </div>
      <div className="mt-2 text-2xl font-semibold font-mono tracking-tight">{value}</div>
      {sub && <div className="text-[11px] text-ink-secondary mt-1">{sub}</div>}
    </div>
  );
}
