<p align="center">
  <img src="docs/banner.png" alt="Sippy Paws: water reminders, a cozy journal and to-dos, with Bao and Miso cheering you on" width="100%">
</p>

<p align="center">
  <b>A cozy self-care app you install from the browser.</b><br>
  Track water, get gentle reminders, keep a journal and a to-do list, and dress up two tiny buddies as you go.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=fff">
  <img alt="PWA" src="https://img.shields.io/badge/PWA-installable-5a0fc8?logo=pwa&logoColor=fff">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-optional-3ecf8e?logo=supabase&logoColor=fff">
</p>

---

## What it does

Sippy Paws is made for one person, with an optional second person cheering them on (a partner, a friend, a sibling). Bao the panda and Miso the cat react to how the day is going.

| | |
| --- | --- |
| **Hydration** | Log drinks in one tap, daily goal in ml (with a weight-based helper), streaks and stats |
| **Reminders** | Push notifications inside your chosen hours, only when you're behind and haven't had a drink in a while |
| **Journal** | Mood and a few lines a day, shown as cards |
| **To-dos** | A simple to-do list with Bao and Miso's commentary |
| **Style** | Spend points on outfits and scenes for Bao and Miso: dress up, boutique, closet, lookbook |
| **Paw Cards** | Collectible cards minted from your real days, plus one-off specials |
| **Gifts** *(experimental, owner-only for now)* | Love coupons and one-off special cards set by the owner |
| **Feel** | Animated onboarding, motion throughout, small synthesized sound effects (toggle in Settings), no emoji, just [Hugeicons](https://hugeicons.com) |

Everything works offline on one phone. Add Supabase to get sign-in, sync, backups, push reminders when the app is closed, and the owner role.

## Quick start (one phone, no backend)

```bash
git clone https://github.com/JaberHPranto/sippy-paws.git
cd sippy-paws
npm install
npm run build && npm start      # http://localhost:3000
```

The service worker (install + offline) only runs in a production build; `npm run dev` works for UI work but won't register it. The build uses `--webpack` because Serwist needs it.

Open the app, go through onboarding, and you're done. Data stays in the browser's local storage.

To try it on a phone, deploy it (below) or expose your local server over HTTPS. Browsers only allow installing and push notifications on HTTPS.

## Full setup (sync, reminders, gifts)

About 20 minutes on free tiers. Step by step in **[SETUP.md](SETUP.md)**:

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql)
2. Switch the email templates to a 6-digit code (needed for iPhone home-screen apps)
3. Generate VAPID keys and a cron secret, fill in `.env.local` from [`.env.example`](.env.example)
4. Deploy to Vercel
5. Schedule the reminder job with `pg_cron`
6. Sign in, and make your account the owner

## Install on a phone

| Phone | How |
| --- | --- |
| iPhone (Safari) | Share → **Add to Home Screen**, then open it from the Home Screen. Reminders need iOS 16.4+ and only work from the Home Screen icon. |
| Android (Chrome) | Menu → **Install app**, or accept the install prompt |
| Desktop (Chrome, Edge) | Install icon in the address bar |

The app shows the right steps for the browser you're on.

## Two people, two roles

| Role | Who | Sees |
| --- | --- | --- |
| **User** | The person the app is for | Their own water, journal, to-dos, outfits and cards. Private: row-level security keeps it readable only by them. |
| **Owner** | Whoever deployed it (or the person cheering the user on) | Everything unlocked (all items, free packs) and the experimental Gifts tab with the owner panel: coupons, special cards, wishes and redemptions. **Not** the user's journal or data. |

Once both accounts exist, turn off new sign-ups in Supabase so nobody else can join your instance.

## Project structure

```
src/
  app/              Next.js App Router, manifest, API routes (push subscribe, send, owner notify)
  components/       Screens: Today, Stats, Journal, To-do, Style, Cards, Gifts, Onboarding, Owner
  lib/
    mascots.ts      Bao & Miso, outfits and scenes as SVG strings
    store.ts        App state (local first) and points rules
    sync.ts         Supabase sync
    remind.ts       Reminder logic used by the push job
    sound.ts        Web Audio sound effects (no audio files)
  sw.ts             Service worker (Serwist): offline + push
supabase/schema.sql Tables, row-level security, roles
```

## Make it yours

- **Look:** colours and components live in `src/app/globals.css`; keep new UI on those classes.
- **Buddies:** names are set in onboarding. Their drawings, outfits and scenes are in `src/lib/mascots.ts`.
- **Drinks, coupons, cards:** defaults in `src/lib/drinks.ts`, `src/lib/shared.ts` and `src/lib/cards.ts`.
- **Reminder rules:** `src/lib/remind.ts`.

## Tech

Next.js (App Router) · TypeScript · Serwist (PWA) · motion · Hugeicons · Supabase (auth, Postgres, RLS, pg_cron) · web-push · Vercel

## Credits

Made by [JaberHPranto](https://github.com/JaberHPranto), first as a gift for someone who forgets to drink water. Icons by [Hugeicons](https://hugeicons.com). Fonts: Fredoka and Nunito.
