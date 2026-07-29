import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <div className="qk-chip mb-4">404</div>
      <h1 className="text-3xl font-semibold tracking-tight">That page doesn't exist.</h1>
      <p className="mt-3 text-ink-secondary">
        Try <Link href="/explore" className="underline">Explore</Link>, or head{' '}
        <Link href="/" className="underline">home</Link>.
      </p>
    </div>
  );
}
