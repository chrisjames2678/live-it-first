import { copy } from '@/lib/copy';

export function Reviews() {
  return (
    <section id="reviews" className="section-padding border-t border-[var(--color-rule)]">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow mb-4">{copy.reviews.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">
            {copy.reviews.title}
          </h2>

          {/* Placeholder for real reviews */}
          <div className="grid gap-8">
            <blockquote className="p-8 border border-[var(--color-rule)] border-dashed">
              <p className="text-lg font-[var(--font-heading)] italic text-[var(--color-text-muted)]">
                {copy.reviews.placeholder}
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
