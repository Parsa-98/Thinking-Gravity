// Shared code for the Telegram approval bot.
//
// How it works: a draft is a pull request from a branch that starts with
// "article/" (an article) or "update/" (any other change to the site). The bot posts every waiting draft in the team's group with a
// preview link. Only the approver can publish, by replying "publish" to the
// bot's message. Publishing merges the pull request, and Netlify does the rest.
//
// Nothing is stored. Each draft line in a message carries the pull request
// number and the version that was sent, so what goes live is what was reviewed.
import { createHmac, timingSafeEqual } from "node:crypto";

export const REPO = "Parsa-98/intelligence-scope";
export const SITE = "https://thinkinggravity.com";
const NETLIFY_NAME = "intelligence-scope";
const BRANCHES = ["article/", "update/"];
const SENT = "Sent to Telegram:";

const env = (name) => (process.env[name] || "").trim();
export const settings = () => ({
  token: env("TELEGRAM_BOT_TOKEN"),
  github: env("PUBLISH_GITHUB_TOKEN"),
  chat: env("TELEGRAM_CHAT_ID"),
  approver: env("TELEGRAM_APPROVER_ID"),
});

export function missingSettings() {
  const s = settings();
  return [
    !s.token && "TELEGRAM_BOT_TOKEN",
    !s.github && "PUBLISH_GITHUB_TOKEN",
    !s.chat && "TELEGRAM_CHAT_ID",
    !s.approver && "TELEGRAM_APPROVER_ID",
  ].filter(Boolean);
}

/* ------------------------------------------------------------ Telegram */

export async function telegram(method, body) {
  const res = await fetch(`https://api.telegram.org/bot${settings().token}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!data.ok) throw new Error(`Telegram ${method}: ${data.description || res.status}`);
  return data.result;
}

export const say = (chat, text, replyTo) =>
  telegram("sendMessage", {
    chat_id: chat,
    text,
    link_preview_options: { is_disabled: true },
    ...(replyTo && { reply_parameters: { message_id: replyTo, allow_sending_without_reply: true } }),
  });

// Telegram sends this back with every message, which proves it is Telegram
// calling. It is made from the bot token, so there is no extra secret to keep.
const webhookSecret = () =>
  createHmac("sha256", settings().token).update("thinking-gravity-webhook").digest("hex");

export function fromTelegram(request) {
  if (!settings().token) return false;
  const got = Buffer.from(request.headers.get("x-telegram-bot-api-secret-token") || "");
  const want = Buffer.from(webhookSecret());
  return got.length === want.length && timingSafeEqual(got, want);
}

export const connect = (origin) =>
  telegram("setWebhook", {
    url: `${origin}/api/telegram`,
    secret_token: webhookSecret(),
    allowed_updates: ["message"],
  });

/* -------------------------------------------------------------- GitHub */

async function github(path, { method = "GET", body } = {}) {
  const res = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    method,
    headers: {
      authorization: `Bearer ${settings().github}`,
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      "user-agent": "thinking-gravity-bot",
    },
    ...(body && { body: JSON.stringify(body) }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`GitHub ${res.status}: ${data.message || "no answer"}`);
  return data;
}

const previewSite = (number) => `https://deploy-preview-${number}--${NETLIFY_NAME}.netlify.app`;

/** The page an article file becomes: src/pages/best/x.md -> /best/x/ */
export function pagePath(files) {
  const file = files.find((f) => /^src\/pages\/.+\.(md|astro)$/.test(f.filename) && f.status !== "removed");
  return file ? "/" + file.filename.replace(/^src\/pages\//, "").replace(/\.(md|astro)$/, "") + "/" : "/";
}

/** Every open draft article, oldest first. */
export async function drafts() {
  const open = await github("/pulls?state=open&base=main&sort=created&direction=asc&per_page=50");
  const articles = open.filter(
    (pr) => !pr.draft && BRANCHES.some((b) => pr.head.ref.startsWith(b)) && pr.head.repo?.full_name === REPO
  );
  return Promise.all(
    articles.map(async (pr) => {
      const files = await github(`/pulls/${pr.number}/files?per_page=100`);
      const path = pagePath(files);
      return {
        number: pr.number,
        sha: pr.head.sha,
        title: pr.title,
        body: pr.body || "",
        files: files.map((f) => ({ name: f.filename, status: f.status })),
        path,
        site: previewSite(pr.number),
        preview: previewSite(pr.number) + path,
      };
    })
  );
}

/* ------------------------------------------------------------- details */

const PICTURE = /^public\/(.+\.(?:webp|png|jpe?g|gif|svg))$/i;

/**
 * What a draft changes, sorted for a person to check: the pages to open, the
 * new pictures, and the rest. A file under src/components/home/ changes the
 * home page; the layouts, components, data and styles change many pages, so
 * they are listed by name.
 */
export function changes(files) {
  const pages = new Map();
  const pictures = [];
  const other = [];
  for (const f of files) {
    const page = /^src\/pages\/(.+)\.(md|astro)$/.exec(f.name);
    const picture = PICTURE.exec(f.name);
    if (page) {
      const rest = page[1].replace(/(^|\/)index$/, "");
      pages.set(rest ? `/${rest}/` : "/", f.status === "added" ? "new page" : f.status === "removed" ? "removed" : "changed");
    } else if (f.name.startsWith("src/components/home/")) {
      if (!pages.has("/")) pages.set("/", "changed");
    } else if (picture) {
      pictures.push({ path: "/" + picture[1], status: f.status });
    } else {
      other.push(f);
    }
  }
  return { pages: [...pages].map(([path, status]) => ({ path, status })), pictures, other };
}

const pageTitle = async (url) => {
  const res = await fetch(url).catch(() => null);
  if (!res?.ok) return null;
  const m = /<title>([^<]*)<\/title>/i.exec(await res.text());
  return m ? m[1].replace(/&amp;/g, "&").replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').trim() : null;
};

const NOTE = /<!--[\s\S]*?-->/g;
const clip = (text, max) => (text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text);

/** One message per draft, in plain words, with a link for every page that changes. */
export async function detailMessage(d, n) {
  const { pages, pictures, other } = changes(d.files);
  const lines = [`Draft ${n}: ${d.title}`];
  const about = d.body.replace(NOTE, "").replace(/\r/g, "").trim();
  if (about) lines.push("", clip(about, 1800));
  if (pages.length) {
    lines.push("", "Pages to check:");
    for (const p of pages.slice(0, 12)) {
      const url = d.site + p.path;
      const name = p.status === "removed" ? p.path : (await pageTitle(url)) || p.path;
      lines.push(`• ${name} (${p.status})`, `  ${url}`);
    }
    if (pages.length > 12) lines.push(`• and ${pages.length - 12} more`);
  }
  if (pictures.length) {
    lines.push("", `Pictures: ${pictures.length}`);
    for (const p of pictures) lines.push(`• ${p.status === "added" ? "new" : p.status} ${d.site + p.path}`);
  }
  if (other.length) lines.push("", "Also changed behind the scenes:", ...other.slice(0, 15).map((f) => `• ${f.name}`));
  if (other.length > 15) lines.push(`• and ${other.length - 15} more files`);
  return clip(lines.join("\n"), 4000);
}

/** Sends the details of each draft, its new pictures as photos, then the list to reply to. */
export async function sendDrafts(chat, list, replyTo) {
  for (const [i, d] of list.entries()) {
    await say(chat, await detailMessage(d, i + 1));
    for (const p of changes(d.files).pictures.filter((p) => p.status !== "removed" && !/\.svg$/i.test(p.path)).slice(0, 5))
      await telegram("sendPhoto", { chat_id: chat, photo: d.site + p.path, caption: `Draft ${i + 1}: ${p.path}` }).catch(
        (error) => console.error(error.message)
      );
  }
  return say(chat, draftsMessage(list), replyTo);
}

async function previewReady(draft) {
  const { statuses } = await github(`/commits/${draft.sha}/status`);
  const netlify = statuses.filter((s) => s.context.startsWith("netlify/"));
  if (netlify.length) return netlify.every((s) => s.state === "success");
  const res = await fetch(draft.preview, { method: "HEAD" }).catch(() => null);
  return Boolean(res?.ok);
}

const alreadySent = async (draft) =>
  (await github(`/issues/${draft.number}/comments?per_page=100`)).some((c) =>
    // the repository is public, so only the owner's own note counts
    c.author_association === "OWNER" && c.body.startsWith(`${SENT} ${draft.sha}`)
  );

/* ------------------------------------------------------------ messages */

export function draftsMessage(list) {
  const lines = list.map((d, i) => `${i + 1}. ${d.title}\n${d.preview}\nDraft #${d.number}, version ${d.sha.slice(0, 7)}`);
  const how =
    list.length === 1
      ? "To publish it, reply to this message with: publish"
      : "To publish all of them, reply to this message with: publish\nTo publish only some, reply with their numbers, for example: publish 2 or publish 1 3";
  return `${list.length === 1 ? "1 draft is" : `${list.length} drafts are`} ready for review\n\n${lines.join("\n\n")}\n\n${how}`;
}

/** Reads the drafts back out of one of the bot's own messages. */
export const readDrafts = (text) =>
  [...(text || "").matchAll(/^Draft #(\d+), version ([0-9a-f]{7})$/gm)].map((m) => ({ number: +m[1], version: m[2] }));

/** "publish", "Publish 2", "/publish 1 2", "publish 1 and 2". Anything else is null. */
export function readCommand(text) {
  const m = /^\/?publish(?:@\w+)?((?:[\s,&]+(?:\d+|and))*)[\s.!]*$/i.exec((text || "").trim());
  return m ? { only: (m[1].match(/\d+/g) || []).map(Number) } : null;
}

/** Posts the waiting drafts when at least one is new or has changed. */
export async function announce() {
  const { chat } = settings();
  const ready = [];
  for (const d of await drafts()) if (await previewReady(d)) ready.push({ ...d, sent: await alreadySent(d) });
  const fresh = ready.filter((d) => !d.sent);
  if (!fresh.length) return 0;
  await sendDrafts(chat, ready);
  for (const d of fresh)
    await github(`/issues/${d.number}/comments`, { method: "POST", body: { body: `${SENT} ${d.sha}` } });
  return fresh.length;
}

/* ---------------------------------------------------------- publishing */

// Netlify charges for each production deploy. When several articles go out
// together, all but the last merge carry this mark, so the site builds once.
const SKIP = "[skip netlify]";

const merge = (draft, skip) =>
  github(`/pulls/${draft.number}/merge`, {
    method: "PUT",
    body: {
      merge_method: "squash",
      sha: draft.sha,
      commit_title: `Publish: ${draft.title} (#${draft.number})`,
      commit_message: skip ? SKIP : "Approved in Telegram",
    },
  });

/** An empty commit, only to make Netlify build what is already merged. */
async function buildNow() {
  const head = (await github("/git/ref/heads/main")).object.sha;
  const { tree } = await github(`/git/commits/${head}`);
  const commit = await github("/git/commits", {
    method: "POST",
    body: { message: "Publish the approved articles", tree: tree.sha, parents: [head] },
  });
  await github("/git/refs/heads/main", { method: "PATCH", body: { sha: commit.sha } });
}

/**
 * Publishes the chosen drafts and returns the text to send back.
 * `reviewed` comes from the message that was replied to. Everything is checked
 * before the first merge, so a problem with one article stops them all.
 */
export async function publish(reviewed, only) {
  const bad = only.filter((n) => n < 1 || n > reviewed.length);
  if (bad.length) return `There is no number ${bad.join(", ")} in that message. Nothing was published.`;
  const chosen = only.length ? [...new Set(only)].map((n) => reviewed[n - 1]) : reviewed;

  const open = await drafts();
  const list = [];
  for (const r of chosen) {
    const now = open.find((d) => d.number === r.number);
    if (!now) return `Draft #${r.number} is not open any more. It may be live already. Nothing was published now. Send /drafts to see what is waiting.`;
    if (!now.sha.startsWith(r.version))
      return `"${now.title}" changed after that message. Nothing was published. Send /drafts, check the new version and reply to the new message.`;
    const { mergeable } = await github(`/pulls/${now.number}`);
    if (mergeable === false) return `"${now.title}" can't be added to the site because the same file changed there. Nothing was published. Ask Claude to fix draft #${now.number}.`;
    if (!(await previewReady(now))) return `The preview of "${now.title}" is not ready or has an error. Nothing was published.`;
    list.push(now);
  }

  const done = [];
  try {
    for (const [i, d] of list.entries()) {
      await merge(d, i < list.length - 1);
      done.push(d);
    }
  } catch (error) {
    if (!done.length) throw error;
    await buildNow();
    const left = list.filter((d) => !done.includes(d));
    return `Published:\n${links(done)}\n\nNot published because of an error:\n${left.map((d) => d.title).join("\n")}\n${error.message}`;
  }
  return `Approved. The site is updating, give it a few minutes.\n\n${links(done)}`;
}

const links = (list) => list.map((d) => `${d.title}\n${SITE}${d.path}`).join("\n\n");
