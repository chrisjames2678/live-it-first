import { HashLink } from '@/components/hash-link';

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
        <HashLink className="logo" href="/#top">
          LIVE IT FIRST<span>.</span>
        </HashLink>
        <div className="nav-links">
          {links.map((link) => (
            <HashLink key={link.href} href={link.href}>
              {link.label}
            </HashLink>
          ))}
        </div>
        <HashLink className="btn" href="/#buy">
          Buy · from £16.99
        </HashLink>
      </nav>
    </header>
  );
}
