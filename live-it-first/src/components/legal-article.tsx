import Link from 'next/link';
import { copy } from '@/lib/copy';

interface LegalArticleProps {
  kicker: string;
  title: string;
  children: React.ReactNode;
}

export function LegalArticle({ kicker, title, children }: LegalArticleProps) {
  return (
    <article className="legal">
      <div className="wrap">
        <p className="cap">{kicker}</p>
        <h1 className="an">{title}</h1>
        <p className="legal-flag">{copy.legal.review}</p>
        <div className="legal-body">{children}</div>
        <nav className="legal-links" aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cookies">Cookies</Link>
        </nav>
      </div>
    </article>
  );
}
