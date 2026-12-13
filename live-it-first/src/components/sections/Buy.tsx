'use client';

import Image from 'next/image';
import {
  delivery,
  formats,
  getFormat,
  getPaymentLink,
  siteConfig,
} from '@/lib/config';
import { ColourSwatches } from '@/components/colour-swatches';
import { useJournal, useSelectedColour } from '@/components/journal-provider';

export function Buy() {
  const colour = useSelectedColour();
  const { formatId, setFormatId } = useJournal();
  const format = getFormat(formatId);

  return (
    <section className="feature" id="buy">
      <div className="feature-photo">
        <Image
          src="/images/coral-front-back.webp"
          alt="Coral Live It First journal, front and back covers on a wooden table with a latte and eucalyptus. The back cover reads: Don't just wish for it. Live it first."
          width={1600}
          height={1600}
          sizes="(max-width: 900px) 100vw, 640px"
        />
      </div>
      <div className="feature-info">
        <p className="cap">The journal</p>
        <h2>A practical, guided journal for one goal.</h2>
        <p>
          Thirty scenes, five sections and a page to write each one. By Day 30, you&apos;ll have a
          story of your future you can replay whenever you need it.
        </p>
        <dl className="spec">
          <div>
            <dt>Size</dt>
            <dd>{siteConfig.product.specs.size}</dd>
          </div>
          <div>
            <dt>Pages</dt>
            <dd>{siteConfig.product.specs.pages}</dd>
          </div>
          <div>
            <dt>Daily time</dt>
            <dd>{siteConfig.product.specs.dailyTime}</dd>
          </div>
          <div>
            <dt>Cover</dt>
            <dd>{colour.name}</dd>
          </div>
        </dl>
        <p className="cap field-label">Colour</p>
        <ColourSwatches variant="buy" />
        <p className="cap field-label">Format</p>
        <div className="formats">
          {formats.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === formatId}
              onClick={() => setFormatId(item.id)}
            >
              {item.name}
              <small>{item.price}</small>
            </button>
          ))}
        </div>
        <div className="buy-row">
          <span className="price" aria-live="polite">
            {format.price}
          </span>
          <a className="btn" href={getPaymentLink(formatId, colour.id)}>
            Order the {colour.name} {format.name.toLowerCase()}
            <span className="sr-only">. Opens Stripe Checkout.</span>
          </a>
        </div>
        <p className="cap field-label shipping-label">Delivery</p>
        <ul className="shipping">
          <li>
            <strong>{delivery.uk.label}</strong> {delivery.uk.price}
            <span> · {delivery.uk.window}</span>
          </li>
          <li>
            <strong>{delivery.international.label}</strong> {delivery.international.price}
            <span> · {delivery.international.window}</span>
          </li>
          <li>Printed to order by {siteConfig.publisher}.</li>
        </ul>
        <p className="also-etsy">
          Also on{' '}
          <a href={siteConfig.etsyListingUrl} target="_blank" rel="noopener noreferrer">
            Etsy
            <span className="sr-only">, opens in a new tab</span>
          </a>
          .
        </p>
      </div>
    </section>
  );
}
