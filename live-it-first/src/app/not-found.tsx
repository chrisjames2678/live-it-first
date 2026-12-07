import Link from 'next/link';
import { copy } from '@/lib/copy';
import { siteConfig } from '@/lib/config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `${copy.notFound.title} — ${siteConfig.name}`,
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="container text-center py-24">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
          {copy.notFound.title}
        </h1>
        <p className="text-lg text-[var(--color-text-muted)] mb-10 max-w-md mx-auto">
          {copy.notFound.body}
        </p>
        <Link href="/" className="btn btn-primary">
          {copy.notFound.button}
        </Link>
      </div>
    </div>
  );
}
