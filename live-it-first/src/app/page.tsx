import type { Metadata } from 'next';
import { JournalProvider } from '@/components/journal-provider';
import { JsonLd } from '@/components/json-ld';
import {
  Buy,
  Colours,
  FAQ,
  Hero,
  HowItWorks,
  Inside,
  Journey,
  Lifestyle,
  MobileBuyBar,
  Statement,
  Ticker,
  WhyItWorks,
} from '@/components/sections';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <JournalProvider>
      <JsonLd />
      <Hero />
      <Ticker />
      <Statement />
      <HowItWorks />
      <Journey />
      <Buy />
      <Colours />
      <WhyItWorks />
      <Inside />
      <Lifestyle />
      <FAQ />
      <MobileBuyBar />
    </JournalProvider>
  );
}
