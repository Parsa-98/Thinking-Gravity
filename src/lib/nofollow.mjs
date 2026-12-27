// Adds rel="nofollow" to every link that leaves the site, on every built page.
// It runs after the build, so nobody has to type nofollow in an article.
// Links to thinkinggravity.com and links inside the site stay as they are.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const OWN = /^(?:[\w-]+\.)*thinkinggravity\.com$/i;

export function addNofollow(html) {
  return html.replace(/<a\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi, (tag) => {
    const href = tag.match(/\shref\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const host = (href?.[1] ?? href?.[2] ?? "").trim().match(/^(?:https?:)?\/\/([^/?#:]+)/i);
    if (!host || OWN.test(host[1])) return tag;
    const rel = tag.match(/\srel\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (!rel) return tag.replace(/^<a\b/i, '<a rel="nofollow"');
    const words = (rel[1] ?? rel[2]).split(/\s+/).filter(Boolean);
    if (words.some((w) => w.toLowerCase() === "nofollow")) return tag;
    return tag.replace(rel[0], ` rel="${[...words, "nofollow"].join(" ")}"`);
  });
}

export function nofollow() {
  return {
    name: "nofollow-outbound-links",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const root = fileURLToPath(dir);
        for (const f of await readdir(root, { recursive: true })) {
          if (!f.endsWith(".html")) continue;
          const path = join(root, f);
          const before = await readFile(path, "utf8");
          const after = addNofollow(before);
          if (after !== before) await writeFile(path, after);
        }
      },
    },
  };
}
