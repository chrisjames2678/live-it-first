import Link from 'next/link';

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
            <Link href="/#faq">Contact</Link>
            {' · '}
            <Link href="/privacy">Privacy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
