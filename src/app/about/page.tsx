import type { Metadata } from "next";
import Link from "next/link";
import { duoStage } from "@/lib/mascots";
import { FAQ, FEATURES, SITE, SITE_URL, jsonLd } from "@/lib/site";

const title = "About Sippy Paws: features, privacy and FAQ";
const description =
  "What Sippy Paws does: a free water reminder with a panda and a cat, gentle reminders, stats and streaks, " +
  "a mood journal, a to-do list and collectible cards. How to install it on iPhone and Android, and how your data stays private.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
  twitter: { title, description },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/about#faq`,
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: SITE.name, item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
  ],
};

export default function About() {
  return (
    <main className="about">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs) }} />

      <header className="about-hero">
        <div className="about-stage" dangerouslySetInnerHTML={{ __html: duoStage("cheers", "sky", {}, {}) }} />
        <h1>Sippy <span>Paws</span></h1>
        <p className="about-lead">
          {SITE.tagline} A free water reminder where Bao the panda and Miso the cat get thirsty when you do,
          with a mood journal and a small to-do list. Install it from your browser on iPhone or Android.
        </p>
        <Link className="btn primary about-cta" href="/">Open Sippy Paws</Link>
        <p className="muted small">Free · no ads · no account needed · works offline</p>
      </header>

      <section className="card">
        <h2>What it does</h2>
        <dl className="about-features">
          {FEATURES.map((f) => (
            <div key={f.name}>
              <dt>{f.name}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="card">
        <h2>Install it on your phone</h2>
        <ul className="about-list">
          <li><b>iPhone (Safari):</b> Share, then Add to Home Screen. Always open it from that icon; reminders need iOS 16.4 or newer.</li>
          <li><b>Android (Chrome):</b> Menu, then Install app, or accept the install prompt.</li>
          <li><b>Computer (Chrome or Edge):</b> the install icon in the address bar.</li>
        </ul>
      </section>

      <section className="card">
        <h2>Your data and privacy</h2>
        <p>
          Without an account, everything you log stays in your browser on that phone.
          With an account, your data is backed up and syncs between your devices, and database rules make your water,
          journal and outfits readable only by you. There are no ads. The site counts anonymous page visits with
          Vercel Web Analytics, which uses no cookies and never sees your water, journal or to-dos.
        </p>
      </section>

      <section className="card" id="faq">
        <h2>Questions people ask</h2>
        {FAQ.map((f) => (
          <details key={f.q} className="about-faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <footer className="about-foot muted small">
        <p>
          Sippy Paws is open source. <a href={SITE.repo}>See the code on GitHub</a>, or host your own copy.
          Made by <a href={SITE.author.url}>{SITE.author.name}</a>.
        </p>
      </footer>
    </main>
  );
}
