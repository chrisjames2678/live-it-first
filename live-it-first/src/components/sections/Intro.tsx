import { copy } from '@/lib/copy';

export function Intro() {
  return (
    <section id="intro" className="py-16 md:py-24 lg:py-32">
      <div className="container">
        <p className="text-lg md:text-xl lg:text-2xl text-center max-w-3xl mx-auto font-[var(--font-heading)] font-medium leading-relaxed">
          {copy.intro.text}
        </p>
      </div>
    </section>
  );
}
