'use client';

import { useState } from 'react';
import Image from 'next/image';
import { copy } from '@/lib/copy';

export function SeeInside() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="see-inside" className="section-padding bg-[var(--color-background)]">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="eyebrow mb-4">{copy.seeInside.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            {copy.seeInside.title}
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Interior image */}
          <div className="relative aspect-[16/10] mb-8">
            <Image
              src="/mockups/05-lifestyle-desk.png"
              alt="A Day 1 spread from the journal, showing guided prompts"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>
          <p className="text-sm text-[var(--color-text-muted)] text-center mb-12">
            {copy.seeInside.caption}
          </p>

          {/* Sample prompt */}
          <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 border border-[var(--color-rule)]">
            <h3 className="text-xl font-semibold mb-4">
              {copy.seeInside.sampleTitle}
            </h3>
            <p className="text-[var(--color-text-muted)] mb-6">
              {copy.seeInside.sampleIntro}
            </p>

            {/* Expandable content */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isExpanded ? 'max-h-[500px]' : 'max-h-0'
              }`}
            >
              <div className="space-y-6 pt-6 border-t border-[var(--color-rule)]">
                {copy.seeInside.samplePrompts.map((prompt) => (
                  <div key={prompt.label}>
                    <p className="text-sm font-medium italic text-[var(--color-text)] mb-1">
                      {prompt.label}
                    </p>
                    <p className="text-[var(--color-text-muted)]">
                      {prompt.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Expand button */}
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-6 text-sm font-medium text-[var(--color-secondary)] hover:opacity-70 transition-opacity flex items-center gap-2"
              aria-expanded={isExpanded}
            >
              {isExpanded ? 'Show less' : copy.seeInside.expandButton}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              >
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
