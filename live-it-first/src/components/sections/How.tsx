import { copy } from '@/lib/copy';

export function How() {
  return (
    <section id="how" className="section-padding">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <p className="eyebrow mb-4">{copy.how.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            {copy.how.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
          {copy.how.steps.map((step) => (
            <div key={step.number} className="text-center md:text-left">
              <span className="text-xs font-medium tracking-[0.14em] text-[var(--color-primary)]">
                {step.number}
              </span>
              <h3 className="text-xl font-semibold mt-2 mb-4">
                {step.title}
              </h3>
              <p className="text-[var(--color-text-muted)]">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
