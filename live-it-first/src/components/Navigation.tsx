import Link from 'next/link';

const links = [
  { label: 'How it works', href: '/#how' },
  { label: 'The 30 days', href: '/#sections' },
  { label: 'Inside', href: '/#inside' },
  { label: 'Colours', href: '/#colours' },
  { label: 'FAQ', href: '/#faq' },
];

export function Navigation() {
  return (
    <header className="site-header">
      <nav className="wrap" aria-label="Primary">
        <Link className="logo" href="/#top">
          LIVE IT FIRST<span>.</span>
        </Link>
        <div className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <Link className="btn" href="/#buy">
          Buy · from £16.99
        </Link>
      </nav>
    </header>
  );
}
