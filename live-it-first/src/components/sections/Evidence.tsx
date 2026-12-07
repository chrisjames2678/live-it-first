import { copy } from '@/lib/copy';

export function Evidence() {
  return (
    <section id="evidence" className="section-padding">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <p className="eyebrow mb-4">{copy.evidence.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            {copy.evidence.title}
          </h2>

          <div className="prose text-[var(--color-text-muted)]">
            {copy.evidence.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Michael Phelps story - the hook from the creative brief */}
          <blockquote className="mt-10 pl-6 border-l-2 border-[var(--color-primary)]">
            <p className="text-lg font-[var(--font-heading)] font-medium text-[var(--color-text)]">
              {copy.evidence.phelpsStory}
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
