'use client';

import { useEffect, useState } from 'react';
import { getFormat } from '@/lib/config';
import { useJournal, useSelectedColour } from '@/components/journal-provider';

export function MobileBuyBar() {
  const colour = useSelectedColour();
  const { formatId } = useJournal();
  const format = getFormat(formatId);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(!entry?.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={isVisible ? 'buy-bar is-visible' : 'buy-bar'}>
      <span>
        {colour.name} · {format.name} · {format.price}
      </span>
      <a className="btn" href="#buy">
        Buy
      </a>
    </div>
  );
}
