import Link from 'next/link';
import { HashLink } from '@/components/hash-link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-wordmark">LIVE IT FIRST.</p>
        <div className="footer-row">
          <span>© 2026 Tawny Press</span>
          <span>
            <Link href="/terms#delivery">Delivery &amp; returns</Link>
            {' · '}
            <HashLink href="/#faq">Contact</HashLink>
            {' · '}
            <Link href="/privacy">Privacy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
