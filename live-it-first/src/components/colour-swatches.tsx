'use client';

import { coverColours } from '@/lib/theme';
import { useJournal } from '@/components/journal-provider';

interface ColourSwatchesProps {
  variant: 'stage' | 'buy';
}

export function ColourSwatches({ variant }: ColourSwatchesProps) {
  const { colourIndex, setColourIndex } = useJournal();

  return (
    <div
      className={variant === 'stage' ? 'swatches' : 'mini-swatches'}
      role="group"
      aria-label="Cover colour"
    >
      {coverColours.map((colour, index) => (
        <button
          key={colour.id}
          type="button"
          style={{ background: colour.background }}
          aria-label={colour.name}
          aria-pressed={index === colourIndex}
          onClick={() => setColourIndex(index)}
        />
      ))}
    </div>
  );
}
