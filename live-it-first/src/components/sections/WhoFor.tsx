import { copy } from '@/lib/copy';

export function WhoFor() {
  return (
    <section id="who" className="section-padding bg-[var(--color-background)]">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="eyebrow mb-4">{copy.whoFor.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              {copy.whoFor.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* For you if */}
            <div>
              <h3 className="text-xl font-semibold mb-6">
                {copy.whoFor.forYou.title}
              </h3>
              <ul className="space-y-4">
                {copy.whoFor.forYou.items.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-[var(--color-primary)] mt-1 flex-shrink-0">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                      >
                        <circle cx="8" cy="8" r="3" />
                      </svg>
                    </span>
                    <span className="text-[var(--color-text-muted)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* It isn't */}
            <div>
              <h3 className="text-xl font-semibold mb-6">
                {copy.whoFor.notFor.title}
              </h3>
              <ul className="space-y-4">
                {copy.whoFor.notFor.items.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-[var(--color-text-muted)] mt-1 flex-shrink-0">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="4" y1="4" x2="12" y2="12" />
                        <line x1="12" y1="4" x2="4" y2="12" />
                      </svg>
                    </span>
                    <span className="text-[var(--color-text-muted)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
