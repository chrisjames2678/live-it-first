import type { Metadata } from 'next';
import Link from 'next/link';
import { delivery, siteConfig } from '@/lib/config';
import { copy } from '@/lib/copy';

export const metadata: Metadata = {
  title: copy.thankYou.title,
  description: copy.thankYou.description,
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export default function ThankYouPage() {
  return (
    <article className="thanks">
      <div className="wrap">
        <p className="cap">{copy.thankYou.kicker}</p>
        <h1 className="an">{copy.thankYou.heading}</h1>
        <p className="fr">{copy.thankYou.lead}</p>
        <p>{copy.thankYou.thanks}</p>
        <p>{copy.thankYou.receipt}</p>
        <h2>{copy.thankYou.nextTitle}</h2>
        <p>
          Each copy is printed to order by {siteConfig.publisher}. {delivery.uk.confirmation}{' '}
          {delivery.international.confirmation}
        </p>
        <Link className="btn" href="/">
          {copy.thankYou.home}
        </Link>
      </div>
    </article>
  );
}
