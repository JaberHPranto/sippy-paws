import { FAQ, FEATURES, SITE, SITE_URL } from "@/lib/site";

/**
 * /llms.txt: a plain-text summary for AI assistants (https://llmstxt.org), built from the
 * same facts as the About page so the two never disagree.
 */
export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "## Features",
    ...FEATURES.map((f) => `- **${f.name}:** ${f.text}`),
    "",
    "## FAQ",
    ...FAQ.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Links",
    `- [Open the app](${SITE_URL}/)`,
    `- [About, install steps and privacy](${SITE_URL}/about)`,
    `- [Source code and self-hosting guide](${SITE.repo})`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
