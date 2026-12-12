import Image from 'next/image';

export function Lifestyle() {
  return (
    <section className="lifestyle" aria-label="The journal on a café table">
      <Image
        className="lifestyle-photo"
        src="/images/coral-cafe-table.webp"
        alt="A coral Live It First hardback standing next to a flat copy on a wooden café table, with a latte and eucalyptus"
        fill
        sizes="100vw"
        style={{ objectFit: 'cover', objectPosition: 'center 42%' }}
      />
      <div className="lifestyle-tag">
        <p className="fr">A thoughtful gift for anyone starting something new.</p>
      </div>
    </section>
  );
}
