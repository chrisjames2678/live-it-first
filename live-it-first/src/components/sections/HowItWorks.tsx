import { copy } from '@/lib/copy';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding border-t border-[var(--color-border)]">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <p className="eyebrow mb-3">{copy.howItWorks.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold">
            {copy.howItWorks.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
          {copy.howItWorks.steps.map((step) => (
            <div key={step.number} className="text-center md:text-left">
              <span className="inline-block text-4xl md:text-5xl font-semibold text-[var(--color-text-muted)] opacity-30 mb-4">
                {step.number}
              </span>
              <h3 className="text-xl md:text-2xl font-semibold mb-3">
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
