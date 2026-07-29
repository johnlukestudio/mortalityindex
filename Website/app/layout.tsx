import './globals.css';
import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = {
  title: 'MortalityIndex — what kills us vs. what we pay attention to',
  description:
    'A public awareness and research tool that compares deaths, news coverage, philanthropy, and government spending — country by country, topic by topic.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-bg-base text-ink-primary">
        <Nav />
        <main className="min-h-[calc(100vh-56px)]">{children}</main>
        <footer className="border-t border-bg-border py-8 mt-16">
          <div className="max-w-7xl mx-auto px-6 text-xs text-ink-muted flex flex-wrap gap-x-6 gap-y-2 justify-between">
            <span>MortalityIndex · 2025 MVP · data compiled {new Date().toISOString().slice(0, 10)}</span>
            <span>
              Every number is sourced. See <a href="/sources" className="underline hover:text-ink-primary">Sources &amp; Methodology</a>.
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
