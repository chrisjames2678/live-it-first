'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { insideSlides } from '@/lib/journal';

export function Inside() {
  const railRef = useRef<HTMLDivElement>(null);

  function scrollRail(direction: -1 | 1) {
    const rail = railRef.current;
    const figure = rail?.querySelector('figure');
    if (!rail || !figure) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({
      left: direction * figure.clientWidth,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <section className="inside" id="inside">
      <div className="wrap section-head inside-head">
        <h2 className="an">TAKE A LOOK INSIDE.</h2>
        <div className="inside-nav">
          <button type="button" aria-label="Previous pages" onClick={() => scrollRail(-1)}>
            ←
          </button>
          <button type="button" aria-label="Next pages" onClick={() => scrollRail(1)}>
            →
          </button>
        </div>
      </div>
      <div
        className="rail"
        ref={railRef}
        tabIndex={0}
        aria-label="Inside pages"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') scrollRail(1);
          if (event.key === 'ArrowLeft') scrollRail(-1);
        }}
      >
        {insideSlides.map((slide) => (
          <figure key={slide.src}>
            <Image
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              sizes="(max-width: 860px) 78vw, 620px"
            />
            <figcaption>
              <strong>{slide.title}</strong>
              <span>{slide.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="wrap">
        <p className="inside-note">Inside pages, and photographs of the journal.</p>
      </div>
    </section>
  );
}
