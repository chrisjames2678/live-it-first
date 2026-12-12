'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { howSteps } from '@/lib/journal';

export function HowItWorks() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const step = howSteps[stepIndex] ?? howSteps[0];

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setStepIndex((current) => (current + 1) % howSteps.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="how" id="how">
      <div className="wrap">
        <div>
          <p className="cap how-kicker">How it works · 15–20 minutes a day</p>
          <h2 className="an">VISUALISE IT. WRITE IT. REPLAY IT.</h2>
          <div className="steps" role="tablist" aria-label="How it works">
            {howSteps.map((item, index) => (
              <button
                key={item.number}
                className="step"
                type="button"
                role="tab"
                id={`how-step-${index}`}
                aria-selected={index === stepIndex}
                aria-controls="how-panel"
                onClick={() => {
                  setIsPaused(true);
                  setStepIndex(index);
                }}
              >
                <span className="step-number">{item.number}</span>
                <span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div
          className="how-pic"
          id="how-panel"
          role="tabpanel"
          aria-labelledby={`how-step-${stepIndex}`}
        >
          <Image
            src={step.image}
            alt={step.alt}
            width={step.imageWidth}
            height={step.imageHeight}
            sizes="(max-width: 860px) 100vw, 560px"
            style={{ objectPosition: step.objectPosition }}
          />
          <span className="cap how-badge">{step.caption}</span>
        </div>
      </div>
    </section>
  );
}
