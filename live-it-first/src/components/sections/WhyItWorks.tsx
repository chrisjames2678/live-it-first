import { whyPoints } from '@/lib/journal';

export function WhyItWorks() {
  return (
    <section className="why">
      <div className="wrap">
        <div>
          <p className="why-kicker">WHY IT WORKS</p>
          <blockquote>
            Before every race, Michael Phelps replayed it in his mind, stroke by stroke. This
            journal gives you your own version of those videotapes.
          </blockquote>
        </div>
        <ul>
          {whyPoints.map((point) => (
            <li key={point.title}>
              <strong>{point.title}</strong>
              {point.body}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
