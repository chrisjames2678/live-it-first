'use client';

import { useState } from 'react';
import { copy } from '@/lib/copy';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding border-t border-[var(--color-rule)]">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <p className="eyebrow mb-4">{copy.faq.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              {copy.faq.title}
            </h2>
          </div>

          <div className="divide-y divide-[var(--color-rule)]">
            {copy.faq.items.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  const id = `faq-${question.slice(0, 20).replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className="py-6">
      <button
        type="button"
        className="w-full flex items-start justify-between gap-4 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
      >
        <span className="text-lg font-medium text-[var(--color-text)]">
          {question}
        </span>
        <span className="flex-shrink-0 mt-1 text-[var(--color-text-muted)]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
          >
            <line x1="8" y1="2" x2="8" y2="14" />
            <line x1="2" y1="8" x2="14" y2="8" />
          </svg>
        </span>
      </button>

      <div
        id={id}
        role="region"
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-[var(--color-text-muted)] leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}
