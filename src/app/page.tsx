import { App } from "@/components/App";
import { SITE } from "@/lib/site";

/**
 * The app itself renders only in the browser (it reads local storage), so crawlers and
 * link previews would otherwise see an empty page. The <noscript> block gives them a
 * short, honest summary and a link to the full About page.
 */
export default function Home() {
  return (
    <>
      <App />
      <noscript>
        <main className="about">
          <h1>{SITE.name}</h1>
          <p>{SITE.description}</p>
          <p>Sippy Paws needs JavaScript to run. <a href="/about">Read what it does</a>.</p>
        </main>
      </noscript>
    </>
  );
}
