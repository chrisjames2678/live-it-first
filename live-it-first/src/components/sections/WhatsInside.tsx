import { copy } from '@/lib/copy';

export function WhatsInside() {
  return (
    <section id="whats-inside" className="section-padding bg-[var(--color-white)]">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <p className="eyebrow mb-3">{copy.whatsInside.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            {copy.whatsInside.title}
          </h2>
          <p className="text-lg text-[var(--color-text-muted)]">
            {copy.whatsInside.intro}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          {/* Themes */}
          <div className="space-y-6">
            {copy.whatsInside.themes.map((theme, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-text)] text-[var(--color-background)] flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{theme.title}</h3>
                  <p className="text-[var(--color-text-muted)] text-sm">
                    {theme.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interior preview and specs */}
          <div>
            {/* Interior spread placeholder */}
            <div className="interior-preview mb-6">
              <div className="text-center p-8">
                <p className="text-[var(--color-text-muted)] mb-2">
                  [Interior spread preview]
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  TODO: Replace with actual interior photography
                </p>
              </div>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] text-center mb-8">
              {copy.whatsInside.interiorCaption}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4">
              {copy.whatsInside.specs.map((spec) => (
                <div key={spec.label} className="text-center p-4 bg-[var(--color-background)]">
                  <p className="text-2xl font-semibold mb-1">{spec.value}</p>
                  <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
