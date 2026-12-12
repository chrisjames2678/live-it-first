'use client';

import { useState } from 'react';
import Image from 'next/image';
import { copy } from '@/lib/copy';
import { coverColours, defaultColour, type CoverColour } from '@/lib/theme';
import { getBuyUrl } from '@/lib/config';

type Format = 'paperback' | 'hardback';

export function ChooseColour() {
  const [selectedColour, setSelectedColour] = useState<CoverColour>(defaultColour);
  const [selectedFormat, setSelectedFormat] = useState<Format>('paperback');

  const selectedCover = coverColours.find(c => c.id === selectedColour) || coverColours[0];
  const buyUrl = getBuyUrl(selectedColour);
  const price = selectedFormat === 'paperback' 
    ? copy.chooseColour.paperback.price 
    : copy.chooseColour.hardback.price;

  return (
    <section id="choose-colour" className="section-padding bg-[var(--color-white)]">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="eyebrow mb-3">{copy.chooseColour.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            {copy.chooseColour.title}
          </h2>
          <p className="text-lg text-[var(--color-text-muted)]">
            {copy.chooseColour.body}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main product display */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Selected cover image */}
            <div className="flex justify-center">
              <Image
                src={selectedCover.coverImage}
                alt={`${selectedCover.name} cover`}
                width={300}
                height={424}
                className="shadow-2xl"
              />
            </div>

            {/* Selection controls */}
            <div>
              {/* Colour swatches */}
              <div className="mb-8">
                <p className="text-sm font-semibold mb-4">Colour: {selectedCover.name}</p>
                <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Cover colour">
                  {coverColours.map((cover) => (
                    <button
                      key={cover.id}
                      onClick={() => setSelectedColour(cover.id)}
                      className={`colour-swatch ${selectedColour === cover.id ? 'selected' : ''}`}
                      style={{ backgroundColor: cover.hex }}
                      aria-label={cover.name}
                      aria-checked={selectedColour === cover.id}
                      role="radio"
                    />
                  ))}
                </div>
              </div>

              {/* Format toggle */}
              <div className="mb-8">
                <p className="text-sm font-semibold mb-4">{copy.chooseColour.formatLabel}</p>
                <div className="format-toggle">
                  <button
                    onClick={() => setSelectedFormat('paperback')}
                    className={selectedFormat === 'paperback' ? 'active' : ''}
                  >
                    {copy.chooseColour.paperback.name} — {copy.chooseColour.paperback.price}
                  </button>
                  <button
                    onClick={() => setSelectedFormat('hardback')}
                    className={selectedFormat === 'hardback' ? 'active' : ''}
                  >
                    {copy.chooseColour.hardback.name} — {copy.chooseColour.hardback.price}
                  </button>
                </div>
                <p className="text-sm text-[var(--color-text-muted)] mt-3">
                  {selectedFormat === 'paperback' 
                    ? copy.chooseColour.paperback.description 
                    : copy.chooseColour.hardback.description}
                </p>
              </div>

              {/* Buy button */}
              <a
                href={buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full sm:w-auto text-lg"
              >
                {copy.chooseColour.buyButton} — {price}
              </a>

              <p className="text-sm text-[var(--color-text-muted)] mt-4">
                {copy.chooseColour.retailers}
              </p>
            </div>
          </div>

          {/* All colours grid */}
          <div>
            <h3 className="text-xl font-semibold text-center mb-8">All six colours</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {coverColours.map((cover) => (
                <button
                  key={cover.id}
                  onClick={() => setSelectedColour(cover.id)}
                  className={`text-center transition-all ${
                    selectedColour === cover.id ? 'scale-105' : 'hover:scale-105'
                  }`}
                >
                  <Image
                    src={cover.coverImage}
                    alt={`${cover.name} cover`}
                    width={150}
                    height={212}
                    className={`mx-auto shadow-md mb-2 ${
                      selectedColour === cover.id ? 'ring-2 ring-[var(--color-text)] ring-offset-2' : ''
                    }`}
                  />
                  <p className="text-sm font-medium">{cover.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
