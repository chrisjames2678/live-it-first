import { faqItems } from '@/lib/journal';

export function FAQ() {
  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <h2 className="an">QUESTIONS.</h2>
        <div>
          {faqItems.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
