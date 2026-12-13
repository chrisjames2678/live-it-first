'use client';

import type { MouseEvent, ReactNode } from 'react';

interface HashLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function HashLink({ href, className, children }: HashLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const hashStart = href.indexOf('#');
    if (hashStart < 0) return;

    const id = decodeURIComponent(href.slice(hashStart + 1));
    const path = href.slice(0, hashStart) || window.location.pathname;
    if (path !== window.location.pathname) return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    const nextHash = `#${id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }

  return (
    <a className={className} href={href} onClick={handleClick}>
      {children}
    </a>
  );
}
