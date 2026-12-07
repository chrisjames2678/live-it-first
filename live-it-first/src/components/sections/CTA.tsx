'use client';

import { useState } from 'react';
import { copy } from '@/lib/copy';
import { siteConfig } from '@/lib/config';

export function CTA() {
  return (
    <section
      id="cta"
      className="py-24 md:py-32 lg:py-40 bg-[var(--color-secondary)] text-[var(--color-background)]"
    >
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow text-[var(--color-background)] opacity-70 mb-4">
            {copy.cta.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6">
            {copy.cta.title}
          </h2>
          <p className="text-lg opacity-90 mb-10">
            {copy.cta.body}
          </p>

          <a
            href={siteConfig.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-[var(--color-background)] text-[var(--color-secondary)] hover:opacity-90"
          >
            {copy.cta.button}
          </a>

          {/* Newsletter */}
          <div className="mt-16 pt-16 border-t border-[var(--color-background)] border-opacity-20">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Enter an email address');
      return;
    }

    // TODO: Implement newsletter signup
    // This is a placeholder that shows success state
    console.log('Newsletter signup:', email);
    setStatus('success');
  };

  if (status === 'success') {
    return (
      <div className="text-center">
        <p className="text-lg opacity-90">
          {copy.cta.newsletter.success}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <label
        htmlFor="newsletter-email"
        className="block text-sm font-medium mb-4"
      >
        {copy.cta.newsletter.label}
      </label>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="email"
            id="newsletter-email"
            name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setStatus('idle');
            }}
            placeholder={copy.cta.newsletter.placeholder}
            className="w-full px-4 py-3 bg-[var(--color-background)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
            aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
          />
          {status === 'error' && (
            <p
              id="newsletter-error"
              className="mt-2 text-sm text-left text-red-300"
              role="alert"
            >
              {errorMessage}
            </p>
          )}
        </div>
        <button
          type="submit"
          className="btn bg-[var(--color-primary)] text-[var(--color-secondary)] hover:opacity-90 whitespace-nowrap"
        >
          {copy.cta.newsletter.button}
        </button>
      </div>

      <p className="mt-4 text-xs opacity-70">
        {copy.cta.newsletter.privacy}{' '}
        <a href="/legal/privacy" className="underline hover:no-underline">
          Privacy policy
        </a>
        .
      </p>
    </form>
  );
}
