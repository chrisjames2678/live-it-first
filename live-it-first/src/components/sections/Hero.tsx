'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { coverColours } from '@/lib/theme';
import { ColourSwatches } from '@/components/colour-swatches';
import { useJournal } from '@/components/journal-provider';

export function Hero() {
  const { colourIndex } = useJournal();
  const colour = coverColours[colourIndex] ?? coverColours[0];
  const [displayIndex, setDisplayIndex] = useState(colourIndex);
  const [isVisible, setIsVisible] = useState(true);
  const displayed = coverColours[displayIndex] ?? coverColours[0];

  useEffect(() => {
    if (displayIndex === colourIndex) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      const timeout = window.setTimeout(() => setDisplayIndex(colourIndex), 0);
      return () => window.clearTimeout(timeout);
    }

    const hide = window.setTimeout(() => setIsVisible(false), 0);
    const show = window.setTimeout(() => {
      setDisplayIndex(colourIndex);
      setIsVisible(true);
    }, 180);

    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(show);
    };
  }, [colourIndex, displayIndex]);

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="kick">30 DAYS. ONE GOAL.</p>
        <h1 className="an">
          LIVE IT
          <br />
          FIRST<span>.</span>
        </h1>
        <p className="fr">Thirty memories from your future.</p>
        <p className="hero-lead">
          A practical, guided journal to create 30 vivid visualisations of your goal: scenes you
          can replay in your mind, again and again, until it&apos;s real.
        </p>
        <div className="hero-ctas">
          <a className="btn" href="#buy">
            Choose your colour
          </a>
          <a className="btn btn-ghost" href="#inside">
            See inside
          </a>
        </div>
      </div>
      <div
        className="stage"
        style={{
          ['--g' as string]: colour.background,
          ['--t' as string]: colour.giant,
          ['--k' as string]: colour.ink,
        }}
      >
        <div className="giant" aria-hidden="true">
          LIVE
          <br />
          IT
          <br />
          FIRST.
        </div>
        <Image
          className="hero-book"
          src={displayed.image}
          alt={`Live It First journal, ${displayed.name} cover`}
          width={700}
          height={992}
          priority
          sizes="380px"
          style={{ opacity: isVisible ? 1 : 0 }}
        />
        <ColourSwatches variant="stage" />
        <p className="stage-name">{colour.name}</p>
      </div>
    </section>
  );
}
