'use client';

import Image from 'next/image';
import { coverColours } from '@/lib/theme';
import { useJournal } from '@/components/journal-provider';

export function Colours() {
  const { setColourIndex } = useJournal();

  return (
    <section className="colours" id="colours">
      <div className="wrap">
        <h2 className="an">SIX COLOURS. PICK YOURS.</h2>
        <p className="colours-intro">
          The same journal inside. Choose the cover you&apos;ll want to pick up every day, or the
          one that suits the person you&apos;re giving it to.
        </p>
        <figure className="lineup">
          <Image
            src="/images/lineup-six.webp"
            alt="All six Live It First covers in a row: Coral, Navy, Pink, Yellow, Violet and Emerald"
            width={2000}
            height={688}
            sizes="(max-width: 1240px) 100vw, 1192px"
          />
        </figure>
        <div className="colour-grid">
          {coverColours.map((colour, index) => (
            <a
              key={colour.id}
              className="tile"
              href="#buy"
              style={{ background: colour.background, color: colour.ink }}
              onClick={() => setColourIndex(index)}
            >
              <Image
                src={colour.image}
                alt={`${colour.name} cover`}
                width={700}
                height={992}
                sizes="(max-width: 520px) 70vw, 240px"
              />
              <div className="tile-row">
                <h3>{colour.name}</h3>
                <span>from £16.99</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
