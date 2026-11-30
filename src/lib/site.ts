/**
 * Public facts about the app, in one place: page metadata, structured data (JSON-LD),
 * the About page and the FAQ all read from here, so search engines and AI answers
 * see the same words people see on the page.
 */

/** Where the app is deployed. Set NEXT_PUBLIC_SITE_URL in production (e.g. https://sippypaws.app). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const SITE = {
  name: "Sippy Paws",
  title: "Sippy Paws: a cozy water reminder with a panda and a cat",
  tagline: "Drink more water without it feeling like a chore.",
  description:
    "Sippy Paws is a free water reminder and hydration tracker you install from your browser. " +
    "Bao the panda and Miso the cat cheer you on, reminders only come when you're behind, " +
    "and there's a mood journal and a small to-do list. Works offline on iPhone and Android, no account needed.",
  keywords: [
    "water reminder app", "hydration tracker", "drink water reminder", "water intake tracker",
    "habit tracker", "mood journal", "self-care app", "cute water tracker", "PWA", "open source",
  ],
  repo: "https://github.com/JaberHPranto/sippy-paws",
  author: { name: "Pranto", url: "https://github.com/JaberHPranto" },
  themeColor: "#ff8fa3",
  background: "#fff7ef",
} as const;

export const FEATURES = [
  {
    name: "One-tap water logging",
    text: "Log water, cha, coffee, lebu pani, daab, juice, milk or lassi in one tap. Each drink counts towards your goal by how hydrating it is, so 150 ml of coffee counts as 120 ml of water.",
  },
  {
    name: "Reminders that stay quiet",
    text: "A reminder is only sent inside the hours you choose, when you haven't reached today's goal, and only if enough time has passed since your last drink and your last reminder.",
  },
  {
    name: "Bao and Miso",
    text: "A panda and a cat who are happy when you're on track, sad when you fall behind, and celebrate when you hit your goal. You can rename them.",
  },
  {
    name: "Stats and streaks",
    text: "Daily average, goal days, current and best streak, a week or month chart, a 20-week heatmap and your drink mix.",
  },
  {
    name: "Mood journal",
    text: "A gentle prompt and a mood for each entry. After a few entries it shows how you've been feeling and how your mood compares on days you hit your water goal.",
  },
  {
    name: "A small to-do list",
    text: "Add a few tasks for today and tick them off. Finish them all and your buddies celebrate.",
  },
  {
    name: "Paw points, outfits and cards",
    text: "Drinks, journal entries and finished tasks earn paw points. Spend them on outfits for your buddies and on collectible Paw Cards, including holo cards you can tilt.",
  },
] as const;

/** Questions people (and AI assistants) actually ask. Shown on /about and marked up as FAQPage. */
export const FAQ = [
  {
    q: "What is Sippy Paws?",
    a: "Sippy Paws is a free water reminder and hydration tracker with two cute buddies, Bao the panda and Miso the cat. It also has a mood journal, a small to-do list, and paw points you spend on outfits and collectible cards.",
  },
  {
    q: "Is Sippy Paws free?",
    a: "Yes. It's free, has no ads and no in-app purchases, and the code is open source.",
  },
  {
    q: "Does Sippy Paws work on iPhone?",
    a: "Yes. Open it in Safari, tap Share, then Add to Home Screen, and always open it from that icon. Reminders need iOS 16.4 or newer and only work from the Home Screen icon.",
  },
  {
    q: "Does it work on Android?",
    a: "Yes. Open it in Chrome and choose Install app from the menu, or accept the install prompt.",
  },
  {
    q: "Do I need an account?",
    a: "No. Without an account everything stays in your browser on that phone and works offline. Signing in is optional and adds backup, sync between devices and reminders when the app is closed.",
  },
  {
    q: "How do the water reminders work?",
    a: "You choose your reminder hours and how often you want a nudge at most. A reminder is only sent when you're inside those hours, you haven't reached today's goal, and enough time has passed since your last drink and your last reminder.",
  },
  {
    q: "How much water should I drink a day?",
    a: "During setup, Sippy Paws suggests a daily goal of about 33 ml per kilogram of body weight, between 1.2 and 4 litres. You can set any goal you like. This is a general guide, not medical advice.",
  },
  {
    q: "Do tea and coffee count towards my water goal?",
    a: "Yes, but by how hydrating they are. Water, lebu pani and daab count in full, cha, juice and milk count 90%, lassi 85% and coffee 80%.",
  },
  {
    q: "Is my journal private?",
    a: "Yes. Without an account it never leaves your phone. With an account, database rules make your water, journal and outfits readable only by you. There are no ads. The site only counts anonymous page visits (no cookies, nothing you log in the app).",
  },
  {
    q: "Can I host my own copy?",
    a: "Yes. The code is open source. You can run it with no backend, or add a free Supabase project and deploy to Vercel for sync and push reminders. The README and SETUP guide on GitHub walk through it.",
  },
] as const;

/** Safe JSON-LD for a <script type="application/ld+json"> tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
