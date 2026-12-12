import { copy } from '@/lib/copy';

export function WhyItWorks() {
  return (
    <section id="why-it-works" className="section-padding border-t border-[var(--color-border)]">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">{copy.whyItWorks.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
              {copy.whyItWorks.title}
            </h2>
            <p className="text-lg text-[var(--color-text-muted)]">
              {copy.whyItWorks.intro}
            </p>
          </div>

          {/* Psychology points */}
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {copy.whyItWorks.points.map((point, index) => (
              <div key={index} className="card">
                <h3 className="text-lg font-semibold mb-2">{point.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {point.body}
                </p>
              </div>
            ))}
          </div>

          {/* Michael Phelps example */}
          <blockquote className="border-l-4 border-[var(--color-text)] pl-6 py-2 mb-8">
            <p className="font-emphasis text-lg md:text-xl mb-4">
              {copy.whyItWorks.phelpsExample}
            </p>
          </blockquote>

          {/* Disclaimer */}
          <p className="text-sm text-[var(--color-text-muted)] text-center max-w-xl mx-auto">
            {copy.whyItWorks.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
