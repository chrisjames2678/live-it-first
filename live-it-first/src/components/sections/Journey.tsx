'use client';

import { useState } from 'react';
import { dayCount, journeySections } from '@/lib/journal';

export function Journey() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="journey" id="sections">
      <div className="wrap">
        <div className="section-head">
          <h2 className="an">5 SECTIONS. ONE STORY.</h2>
          <p>Each week takes you deeper into your future, then looks back at how you got there. Hover a section to see its days.</p>
        </div>
        <div className="dots" aria-hidden="true">
          {Array.from({ length: dayCount }, (_, day) => {
            const section = activeIndex === null ? null : journeySections[activeIndex];
            const isOn = section ? day >= section.start && day < section.end : false;
            return <i key={day} className={isOn ? 'on' : undefined} />;
          })}
        </div>
        <div className="cards">
          {journeySections.map((section, index) => (
            <article
              key={section.title}
              className="card"
              tabIndex={0}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
            >
              <span className="card-number">{index + 1}</span>
              <span className="card-days">{section.days.toUpperCase()}</span>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
