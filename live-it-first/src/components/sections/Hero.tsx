import Image from 'next/image';
import { copy } from '@/lib/copy';
import { siteConfig } from '@/lib/config';
import { theme } from '@/lib/theme';

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col lg:flex-row"
    >
      {/* Image column - shown first on mobile */}
      <div className="lg:order-2 lg:w-1/2 relative bg-white">
        <div className="relative h-[70vh] lg:h-full w-full">
          <Image
            src={theme.coverImage}
            alt={`Front cover of ${siteConfig.name} journal`}
            fill
            className="object-contain p-8 lg:p-16"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>

      {/* Content column */}
      <div className="lg:order-1 lg:w-1/2 bg-[var(--color-primary)] text-[var(--color-secondary)] flex items-center">
        <div className="container lg:max-w-none lg:pl-10 lg:pr-20 xl:pl-20 xl:pr-24 py-16 lg:py-24">
          <div className="max-w-lg">
            {/* Eyebrow */}
            <p className="eyebrow text-[var(--color-secondary)] opacity-80 mb-4">
              {copy.hero.eyebrow}
            </p>

            {/* Title - the only H1 on the page */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
              {copy.hero.title}
            </h1>

            {/* Hook */}
            <p className="text-xl lg:text-2xl font-[var(--font-heading)] font-medium mb-4">
              {copy.hero.hook}
            </p>

            {/* Support text */}
            <p className="text-base lg:text-lg opacity-90 mb-8 max-w-md">
              {copy.hero.support}
            </p>

            {/* Price and format info */}
            <div className="mb-8">
              <p className="text-2xl font-semibold mb-1">
                From {siteConfig.product.formats.paperback.priceDisplay}
              </p>
              <p className="text-sm opacity-80">
                {copy.hero.printNote}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <a
                href={siteConfig.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-[var(--color-secondary)] text-[var(--color-primary)] hover:opacity-90"
              >
                {copy.hero.buyButton} &middot; {siteConfig.product.formats.paperback.priceDisplay}
              </a>
              <a
                href="#see-inside"
                className="btn border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-primary)]"
              >
                {copy.hero.seeInsideButton}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
