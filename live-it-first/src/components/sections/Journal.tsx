import Image from 'next/image';
import { copy } from '@/lib/copy';
import { siteConfig } from '@/lib/config';
import { theme } from '@/lib/theme';

export function Journal() {
  return (
    <section id="the-journal" className="section-padding">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Cover image */}
          <div className="relative aspect-[3/4] max-w-md mx-auto lg:max-w-none">
            <Image
              src={theme.coverImage}
              alt={`${siteConfig.name} journal cover - ${theme.name}`}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Content - sticky on desktop */}
          <div className="lg:sticky lg:top-24">
            <p className="eyebrow mb-4">{copy.journal.eyebrow}</p>
            
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
              {copy.journal.title}
            </h2>

            <div className="prose text-[var(--color-text-muted)]">
              {copy.journal.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Specs */}
            <dl className="mt-10 space-y-4 border-t border-[var(--color-rule)] pt-8">
              {copy.journal.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between items-baseline py-2 border-b border-[var(--color-rule)]"
                >
                  <dt className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-text-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="text-sm text-[var(--color-text)]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Buy button */}
            <a
              href={siteConfig.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-10"
            >
              {copy.journal.buyButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
