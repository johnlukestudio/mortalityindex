// Formatters for tooltips, tables, and cards.

const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  compactDisplay: 'short',
  maximumFractionDigits: 1,
});

const integer = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export function fmtNum(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 1000) return compact.format(n);
  if (Math.abs(n) >= 1) return integer.format(n);
  return n.toFixed(2);
}

export function fmtUSD(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 1000) return '$' + compact.format(n);
  return '$' + integer.format(n);
}

export function fmtRatio(n: number | null | undefined, unit = ''): string {
  if (n == null || !Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 1000) return compact.format(n) + unit;
  if (Math.abs(n) >= 10) return n.toFixed(0) + unit;
  if (Math.abs(n) >= 1) return n.toFixed(1) + unit;
  return n.toFixed(2) + unit;
}

export function fmtPct(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return (n * 100).toFixed(0) + '%';
}
