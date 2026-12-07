import { copy } from '@/lib/copy';

export function Inside() {
  return (
    <section
      id="inside"
      className="section-padding bg-[var(--color-secondary)] text-[var(--color-background)]"
    >
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <p className="eyebrow text-[var(--color-background)] opacity-70 mb-4">
            {copy.inside.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6">
            {copy.inside.title}
          </h2>
          <p className="text-lg opacity-90">
            {copy.inside.body}
          </p>
        </div>

        {/* 30-day grid */}
        <div className="max-w-md mx-auto">
          <DayGrid />
          <p className="text-center mt-6 text-sm opacity-70">
            {copy.inside.caption}
          </p>
        </div>
      </div>
    </section>
  );
}

function DayGrid() {
  return (
    <div
      className="grid grid-cols-5 gap-3 md:gap-4"
      role="img"
      aria-label="Grid of 30 circles representing 30 days, with Day 1 filled"
    >
      {Array.from({ length: 30 }, (_, i) => (
        <div
          key={i}
          className={`aspect-square rounded-full border-2 ${
            i === 0
              ? 'bg-[var(--color-primary)] border-[var(--color-primary)]'
              : 'border-[var(--color-background)] border-opacity-50'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
