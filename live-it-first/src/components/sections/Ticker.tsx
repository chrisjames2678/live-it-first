import { Fragment } from 'react';
import { tickerItems } from '@/lib/journal';

export function Ticker() {
  const loop = [...tickerItems, ...tickerItems];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-row">
        {loop.map((item, index) => (
          <Fragment key={`${item}-${index}`}>
            <span>{item}</span>
            <i>✦</i>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
