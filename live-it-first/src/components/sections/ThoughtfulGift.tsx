import { copy } from '@/lib/copy';

export function ThoughtfulGift() {
  return (
    <section id="gift" className="section-padding border-t border-[var(--color-border)]">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow mb-3">{copy.thoughtfulGift.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            {copy.thoughtfulGift.title}
          </h2>
          <p className="text-lg text-[var(--color-text-muted)] mb-8">
            {copy.thoughtfulGift.body}
          </p>

          {/* Occasions */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {copy.thoughtfulGift.occasions.map((occasion) => (
              <span
                key={occasion}
                className="px-4 py-2 bg-[var(--color-white)] border border-[var(--color-border)] text-sm"
              >
                {occasion}
              </span>
            ))}
          </div>

          <a href="#choose-colour" className="btn btn-primary">
            {copy.thoughtfulGift.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
