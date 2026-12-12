import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: `Privacy policy for ${siteConfig.name}`,
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="container">
        <div className="max-w-2xl mx-auto prose">
          <h1 className="text-3xl md:text-4xl font-semibold mb-8">Privacy Policy</h1>
          
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            Last updated: December 2026
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Who we are</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            {siteConfig.name} is a product of {siteConfig.publisher}. This privacy policy explains 
            how we collect, use, and protect your information when you visit our website.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Information we collect</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            We collect minimal information necessary to provide our services:
          </p>
          <ul className="text-[var(--color-text-muted)] mb-4 list-disc pl-6 space-y-2">
            <li>Basic analytics data (pages visited, time on site) via privacy-focused analytics</li>
            <li>Information you voluntarily provide when contacting us</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">How we use your information</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            We use collected information to:
          </p>
          <ul className="text-[var(--color-text-muted)] mb-4 list-disc pl-6 space-y-2">
            <li>Improve our website and products</li>
            <li>Respond to your enquiries</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Cookies</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            We use essential cookies only. No tracking cookies are used without your consent.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Third parties</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            When you purchase our journal through Etsy or Amazon, those platforms have their own 
            privacy policies. We encourage you to review them before making a purchase.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Your rights</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            Under UK GDPR, you have the right to access, correct, or delete your personal data. 
            Contact us to exercise these rights.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Contact</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            For privacy-related enquiries, please contact {siteConfig.publisher}.
          </p>
        </div>
      </div>
    </div>
  );
}
