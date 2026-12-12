/**
 * Live It First - Homepage
 * 
 * Section order per new brief:
 * 1. Hero (with colour picker)
 * 2. How it Works
 * 3. What's Inside
 * 4. Why it Works
 * 5. Choose Your Colour (buy section)
 * 6. A Thoughtful Gift
 * 7. FAQ
 */

import {
  Hero,
  HowItWorks,
  WhatsInside,
  WhyItWorks,
  ChooseColour,
  ThoughtfulGift,
  FAQ,
} from '@/components/sections';

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <WhatsInside />
      <WhyItWorks />
      <ChooseColour />
      <ThoughtfulGift />
      <FAQ />
    </>
  );
}
