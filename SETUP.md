# Setting up Sippy Paws (cloud sync + reminders)

Two roles: the **user** (the person the app is for) and the **owner** (the person cheering them on, usually
whoever deploys it). One person can also use it alone; just skip the owner steps.

Without these steps the app still works fully on one phone (data in local storage, no push reminders).
With them: the user's data is backed up and syncs, reminders arrive even when the app is closed, and you get
the owner tools (coupon editor, special cards, the user's wishes and redemptions).

About 20 minutes, all free tiers.

## 1. Supabase
1. Create a project at supabase.com (pick the region closest to you).
2. **SQL Editor** → paste `supabase/schema.sql` → Run.
3. **Authentication → Providers → Email**: keep Email on. Turn **Confirm email** on.
4. **Authentication → Email Templates**: put the code in **both** templates:
   - **Confirm signup**: sent the first time an email signs in
   - **Magic Link**: sent to returning users

   For example:
   ```html
   <h2>Your Sippy Paws code</h2>
   <p style="font-size:28px;letter-spacing:6px"><b>{{ .Token }}</b></p>
   ```
   The app signs in with this 6-digit code, not a link, because on iPhone a link would open Safari
   instead of the installed app. If an email only says "Confirm your email", the template you missed
   is Confirm signup.

   Supabase's built-in sender only allows a few emails per hour. For more, add an SMTP provider
   (e.g. Resend's free tier) under Authentication → SMTP Settings.
5. **Database → Extensions**: enable `pg_cron` and `pg_net` (needed in step 4).

## 2. Keys
```bash
npx web-push generate-vapid-keys   # gives a public + private key
openssl rand -hex 24               # CRON_SECRET
```
Copy `.env.example` to `.env.local` and fill everything in (Supabase keys are under Project Settings → API).

## 3. Deploy (Vercel)
1. Fork this repo, then import your fork at vercel.com/new. Framework: Next.js (detected).
2. Add every variable from `.env.local` under **Settings → Environment Variables**.
   Set `NEXT_PUBLIC_SITE_URL` to your final address (e.g. `https://your-sippy-paws.vercel.app`, or your own
   domain). Link previews, the sitemap and search metadata use it.
3. Deploy. Note the URL, e.g. `https://your-sippy-paws.vercel.app`.
4. Optional: in the Vercel project open **Analytics → Enable** to see anonymous page-view counts
   (cookieless; the code is already in the app and does nothing until you enable it).
5. In Supabase **Authentication → URL Configuration**, set Site URL to that address.

## 4. Reminder schedule
In the Supabase SQL Editor (replace both placeholders):
```sql
select cron.schedule('sippy-paws-reminders', '*/15 * * * *', $$
  select net.http_get(
    url := 'https://YOUR-APP.vercel.app/api/push/send',
    headers := jsonb_build_object('Authorization', 'Bearer YOUR_CRON_SECRET')
  );
$$);
```
Every 15 minutes the app checks each phone: inside the user's reminder hours, goal not reached yet, and at least
"remind every" minutes since their last drink or last nudge. Then one of the buddies sends one notification.

## 5. Accounts
1. The owner (the cheerer) opens the app, **Settings → Account & sync**, and signs in.
2. Make that account the owner (SQL Editor):
   ```sql
   update public.profiles set role = 'owner' where email = 'you@example.com';
   ```
   Reopen the app: the owner panel appears at the bottom of Gifts.
3. The user signs in on their phone with their own email.
4. Once both accounts exist, turn **off** new sign-ups (Authentication → Providers → Email → Allow new users to sign up), so nobody else can make an account.

## 6. On the user's phone
1. iPhone: open the URL in Safari → Share → **Add to Home Screen**. Android: Chrome menu → **Install app**.
2. Open Sippy Paws **from the Home Screen icon**, sign in, then **Turn on reminders**.
   iOS only allows notifications for web apps opened from the Home Screen (iOS 16.4+).
3. On iPhone, turn the ringer on to hear the sound effects; web audio is muted on silent.

## Privacy
- `app_state` (water, journal, outfits) is readable **only by the user** (row-level security). The owner
  role can't read it.
- The owner can read the user's outfit wishes and coupon redemptions (`inbox`), nothing else.
- Coupons and special cards (`shared`) are written by the owner and read by both.
