/**
 * Homepage copy, in the order and wording of the mockup.
 */

import { delivery, siteConfig } from './config';

export const tickerItems = [
  'VISUALISE IT',
  'WRITE IT',
  'REPLAY IT',
  '30 DAYS',
  'ONE GOAL',
  'THIRTY MEMORIES FROM YOUR FUTURE',
] as const;

export const howSteps = [
  {
    number: '001',
    title: 'Visualise it.',
    body: "Read the day's scene. Close your eyes and step inside the moment your goal has come true.",
    image: '/images/day1-reading.webp',
    imageWidth: 1600,
    imageHeight: 1600,
    caption: "Day 1 · It's arrived!",
    alt: 'A woman in a café holding the Live It First journal open at Day 1, It\'s arrived, with a latte beside her',
    objectPosition: 'center 42%',
  },
  {
    number: '002',
    title: 'Write it.',
    body: 'Describe what you see, hear and feel, in as much detail as you can, on the lined page.',
    image: '/images/day1-writing.webp',
    imageWidth: 1600,
    imageHeight: 1600,
    caption: 'Day 1 · Writing the scene',
    alt: 'A woman writing in the Live It First journal, open at Day 1, on a sofa with a latte',
    objectPosition: 'center 58%',
  },
  {
    number: '003',
    title: 'Replay it.',
    body: "Before you sleep or when you wake, run the day's scene again in your mind.",
    image: '/spreads/day-30.webp',
    imageWidth: 1300,
    imageHeight: 900,
    caption: 'Day 30 · The person in these pages',
    alt: 'The journal open at Day 30, The person in these pages',
    objectPosition: 'center',
  },
] as const;

export const journeySections = [
  {
    title: 'The moment it arrives',
    days: 'Days 1–7',
    body: 'The day it happens, the people you tell, and your first night.',
    start: 0,
    end: 7,
  },
  {
    title: 'Everyday life',
    days: 'Days 8–14',
    body: 'Your mornings, routines and choices in your new life.',
    start: 7,
    end: 14,
  },
  {
    title: 'The people around you',
    days: 'Days 15–21',
    body: 'Family, friends, and people old and new.',
    start: 14,
    end: 21,
  },
  {
    title: 'The journey there',
    days: 'Days 22–28',
    body: 'Look back at the decision, the obstacles and the turning point.',
    start: 21,
    end: 28,
  },
  {
    title: 'Bringing it together',
    days: 'Days 29–30',
    body: "Look ten years ahead, then read the story you've written.",
    start: 28,
    end: 30,
  },
] as const;

export const insideSlides = [
  {
    src: '/spreads/welcome.webp',
    width: 1300,
    height: 900,
    title: 'Welcome',
    caption: 'Why this journal works',
    alt: 'Inside pages: Welcome, before you begin',
  },
  {
    src: '/spreads/choosing-your-goal.webp',
    width: 1300,
    height: 900,
    title: 'Choosing your goal',
    caption: 'Five steps to one clear goal',
    alt: 'Inside pages: Choosing your goal',
  },
  {
    src: '/spreads/day-1.webp',
    width: 1300,
    height: 900,
    title: 'Day 1',
    caption: "It's arrived!",
    alt: "Inside pages: Day 1, It's arrived",
  },
  {
    src: '/spreads/everyday-life.webp',
    width: 1300,
    height: 900,
    title: 'Section 2',
    caption: 'Everyday life',
    alt: 'Inside pages: Section 2, Everyday life',
  },
  {
    src: '/spreads/day-30.webp',
    width: 1300,
    height: 900,
    title: 'Day 30',
    caption: 'The person in these pages',
    alt: 'Inside pages: Day 30, The person in these pages',
  },
  {
    src: '/images/coral-topdown.webp',
    width: 1600,
    height: 1600,
    title: 'The cover',
    caption: 'Coral, on the table',
    alt: 'Coral Live It First journal photographed from above on a wooden table with a latte and eucalyptus',
  },
  {
    src: '/images/flatlay-six.webp',
    width: 1600,
    height: 1600,
    title: 'All six',
    caption: 'Same journal, six covers',
    alt: 'All six Live It First covers laid out on a warm wooden table with eucalyptus',
  },
] as const;

export const whyPoints = [
  {
    title: 'Grounded, not woo.',
    body: 'Prompts built on what psychology tells us about visualisation, attention and goals.',
  },
  {
    title: 'One goal, in detail.',
    body: 'Thirty scenes on one goal beat a vision board of twenty.',
  },
  {
    title: 'Yours to replay.',
    body: 'Every scene you write becomes a memory you can return to.',
  },
] as const;

export const faqItems = [
  {
    question: 'Is this a "manifestation" book?',
    answer:
      "It's a practical visualisation journal. No spells, crystals or moon phases: one clear goal, pictured in detail, every day for 30 days.",
  },
  {
    question: 'How long does it take each day?',
    answer: 'About 15–20 minutes. Day 30 takes around an hour.',
  },
  {
    question: "What's the difference between paperback and hardback?",
    answer:
      'The pages are identical. The hardback has rigid printed boards and lies sturdier on a desk.',
  },
  {
    question: 'How long does delivery take?',
    answer: `Each copy is printed to order by ${siteConfig.publisher}. ${delivery.uk.label} is ${delivery.uk.price} and typically arrives within ${delivery.uk.window}. ${delivery.international.label} is ${delivery.international.price} and typically arrives within ${delivery.international.window}.`,
  },
] as const;

export const dayCount = 30;
