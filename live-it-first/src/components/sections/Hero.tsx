'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { copy } from '@/lib/copy';
import { coverColours, defaultColour, type CoverColour } from '@/lib/theme';

interface HeroProps {
  selectedColour: CoverColour;
  onColourChange: (colour: CoverColour) => void;
}

export function Hero({ selectedColour, onColourChange }: HeroProps) {
  const selectedCover = coverColours.find(c => c.id === selectedColour) || coverColours[0];

  return (
    <section id="hero" className="pt-20 pb-8 md:pt-24 md:pb-12 lg:pt-28 lg:pb-16">
      <div className="container">
        {/* Mobile-first: eyebrow and CTA visible above fold on 390px */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
          {/* Content */}
          <div className="mb-6 lg:mb-0">
            {/* Eyebrow - must be visible above fold on mobile */}
            <p className="eyebrow mb-3 md:mb-4">
              {copy.hero.eyebrow}
            </p>

            {/* H1 - the only H1 on the page */}
            <h1 className="heading-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-4 md:mb-6">
              {copy.hero.title}
            </h1>

            {/* Subhead in Fraunces italic */}
            <p className="font-emphasis text-xl md:text-2xl lg:text-3xl mb-4 md:mb-6">
              {copy.hero.subhead}
            </p>

            {/* Body text - hidden on very small screens to keep CTA above fold */}
            <p className="text-base md:text-lg text-[var(--color-text-muted)] mb-6 md:mb-8 max-w-lg hidden sm:block">
              {copy.hero.body}
            </p>

            {/* Primary CTA - must be visible above fold on mobile */}
            <div className="flex flex-wrap gap-3 mb-6 lg:mb-8">
              <a href="#choose-colour" className="btn btn-primary">
                {copy.hero.primaryCta}
              </a>
              <a href="#whats-inside" className="btn btn-secondary">
                {copy.hero.secondaryCta}
              </a>
            </div>

            {/* Strapline */}
            <p className="font-emphasis text-sm md:text-base text-[var(--color-text-muted)] hidden sm:block">
              {copy.hero.strapline}
            </p>
          </div>

          {/* Covers - fanned stack on desktop, row on mobile */}
          <div className="relative">
            {/* Mobile: horizontal scroll of covers */}
            <div className="flex gap-3 overflow-x-auto pb-4 lg:hidden snap-x snap-mandatory">
              {coverColours.map((cover) => (
                <button
                  key={cover.id}
                  onClick={() => onColourChange(cover.id)}
                  className={`flex-shrink-0 snap-center transition-all ${
                    selectedColour === cover.id ? 'scale-105 ring-2 ring-[var(--color-text)] ring-offset-2' : ''
                  }`}
                  aria-label={`Select ${cover.name} cover`}
                >
                  <Image
                    src={cover.coverImage}
                    alt={`${cover.name} cover`}
                    width={140}
                    height={198}
                    className="object-contain"
                  />
                </button>
              ))}
            </div>

            {/* Desktop: fanned stack */}
            <div className="hidden lg:block relative h-[500px]">
              {coverColours.map((cover, index) => {
                const isSelected = selectedColour === cover.id;
                const rotation = (index - 2.5) * 8;
                const translateX = (index - 2.5) * 60;
                const zIndex = isSelected ? 10 : 6 - Math.abs(index - 2.5);
                
                return (
                  <button
                    key={cover.id}
                    onClick={() => onColourChange(cover.id)}
                    className="absolute left-1/2 top-1/2 transition-all duration-300 hover:scale-105"
                    style={{
                      transform: `translate(-50%, -50%) translateX(${translateX}px) rotate(${isSelected ? 0 : rotation}deg)`,
                      zIndex: isSelected ? 10 : zIndex,
                    }}
                    aria-label={`Select ${cover.name} cover`}
                  >
                    <Image
                      src={cover.coverImage}
                      alt={`${cover.name} cover`}
                      width={200}
                      height={283}
                      className={`object-contain shadow-lg transition-shadow ${
                        isSelected ? 'shadow-2xl' : ''
                      }`}
                      priority={index < 3}
                    />
                  </button>
                );
              })}
            </div>

            {/* Colour name indicator */}
            <p className="text-center mt-4 text-sm font-medium">
              {selectedCover.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroWrapper() {
  return <HeroWithState />;
}

function HeroWithState() {
  const [selectedColour, setSelectedColour] = useState<CoverColour>(defaultColour);
  
  return <Hero selectedColour={selectedColour} onColourChange={setSelectedColour} />;
}
