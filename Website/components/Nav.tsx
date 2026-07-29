'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
  { href: '/', label: 'Home' },
  { href: '/explore', label: 'Explore' },
  { href: '/topic/wars-conflict', label: 'Topics' },
  { href: '/country/USA', label: 'Countries' },
  { href: '/sources', label: 'Sources' },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-bg-border bg-bg-base/85 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-metric-deaths">
            <span className="absolute inline-flex h-full w-full rounded-full bg-metric-deaths/60 animate-ping" />
          </span>
          <span className="font-semibold tracking-tight text-ink-primary">
            Mortality<span className="text-metric-deaths">Index</span>
          </span>
          <span className="qk-chip ml-1 hidden sm:inline-flex">2025 · MVP</span>
        </Link>
        <nav className="ml-auto flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href.split('/').slice(0, 2).join('/')));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  'px-3 py-1.5 rounded-md text-sm transition-colors',
                  active ? 'text-ink-primary bg-bg-elev' : 'text-ink-secondary hover:text-ink-primary hover:bg-bg-raised'
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
