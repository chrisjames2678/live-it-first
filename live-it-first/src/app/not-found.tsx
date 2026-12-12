import type { Metadata } from 'next';
import Link from 'next/link';
import { copy } from '@/lib/copy';

export const metadata: Metadata = {
  title: copy.notFound.title,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="wrap">
        <p className="cap">404</p>
        <h1 className="an">PAGE NOT FOUND.</h1>
        <p>{copy.notFound.body}</p>
        <Link className="btn" href="/">
          {copy.notFound.button}
        </Link>
      </div>
    </div>
  );
}
