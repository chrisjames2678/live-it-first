import Image from 'next/image';
import { copy } from '@/lib/copy';
import { siteConfig } from '@/lib/config';
import { theme } from '@/lib/theme';

export function Buy() {
  return (
    <section id="buy" className="section-padding bg-[var(--color-background)]">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="eyebrow mb-4">{copy.buy.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            {copy.buy.title}
          </h2>
          <p className="text-lg text-[var(--color-text-muted)]">
            {copy.buy.body}
          </p>
        </div>

        {/* Buy cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Paperback */}
          <BuyCard
            format="Paperback"
            price={copy.buy.paperback.price}
            description={copy.buy.paperback.description}
            buttonText={copy.buy.paperback.button}
            imageSrc={theme.coverImage}
          />

          {/* Hardback */}
          <BuyCard
            format="Hardback"
            price={copy.buy.hardback.price}
            description={copy.buy.hardback.description}
            buttonText={copy.buy.hardback.button}
            imageSrc={theme.coverImage}
          />
        </div>

        <p className="text-center text-sm text-[var(--color-text-muted)] mt-10">
          {copy.buy.note}
        </p>
      </div>
    </section>
  );
}

interface BuyCardProps {
  format: string;
  price: string;
  description: string;
  buttonText: string;
  imageSrc: string;
}

function BuyCard({ format, price, description, buttonText, imageSrc }: BuyCardProps) {
  return (
    <div className="bg-white border border-[var(--color-rule)] p-6 md:p-8">
      {/* Cover image */}
      <div className="relative aspect-[3/4] mb-6 bg-gray-50">
        <Image
          src={imageSrc}
          alt={`${siteConfig.name} ${format}`}
          fill
          className="object-contain p-4"
          sizes="(max-width: 768px) 100vw, 400px"
        />
      </div>

      {/* Format label */}
      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-text-muted)] mb-2">
        {format}
      </p>

      {/* Price */}
      <p className="text-2xl font-semibold mb-4">{price}</p>

      {/* Description */}
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        {description}
      </p>

      {/* Buy button */}
      <a
        href={siteConfig.buyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary w-full"
      >
        {buttonText}
      </a>
    </div>
  );
}
