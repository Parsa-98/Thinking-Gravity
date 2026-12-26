// Once an hour: looks for new or changed drafts and posts them in the group.
// Netlify runs scheduled functions only on the live site, never on previews.
import { SITE, announce, connect, missingSettings } from "../lib/bot.mjs";

export default async () => {
  const missing = missingSettings();
  if (missing.length) return console.log(`Skipped. Missing: ${missing.join(", ")}`);
  await connect(SITE);
  console.log(`New drafts sent: ${await announce()}`);
};

export const config = { schedule: "@hourly" };
