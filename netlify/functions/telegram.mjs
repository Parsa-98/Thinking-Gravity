// Receives messages from Telegram. Open /api/telegram in a browser to connect
// the bot to this site; it is safe to do that as often as you like.
import { SITE, connect, drafts, fromTelegram, missingSettings, draftsMessage, publish, readCommand, readDetails, readDrafts, say, sendDetails, settings, telegram } from "../lib/bot.mjs";

const page = (text, status = 200) =>
  new Response(text, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });

const OURS = /^https:\/\/deploy-preview-\d+--intelligence-scope\.netlify\.app$/;

export default async (request) => {
  if (request.method === "GET") {
    const missing = missingSettings();
    if (missing.includes("TELEGRAM_BOT_TOKEN")) return page("Not connected. TELEGRAM_BOT_TOKEN is missing in Netlify.", 503);
    const { origin } = new URL(request.url);
    if (origin !== SITE && !OURS.test(origin)) return page("Open this on thinkinggravity.com.", 400);
    let about;
    try {
      // read before connecting again, which clears the last error
      const hook = await telegram("getWebhookInfo", {});
      const { username } = await telegram("getMe", {});
      about = [
        `Bot: @${username}`,
        `Was connected to: ${hook.url || "nothing"}`,
        `Messages waiting: ${hook.pending_update_count}`,
        `Last error from Telegram: ${hook.last_error_message || "none"}${hook.last_error_date ? ` at ${new Date(hook.last_error_date * 1000).toISOString()}` : ""}`,
      ].join("\n");
      await connect(origin);
    } catch (error) {
      console.error(error.message);
      return page("Telegram did not accept the bot token. Check TELEGRAM_BOT_TOKEN in Netlify.", 502);
    }
    if (settings().github)
      about += await drafts().then(
        (list) => `\nGitHub key: works, drafts waiting: ${list.length}`,
        (error) => `\nGitHub key: does not work. ${error.message}`
      );
    return page(`${missing.length ? `The bot is connected. Still missing in Netlify: ${missing.join(", ")}.` : "The bot is connected and ready."}\n\n${about}`);
  }
  if (request.method !== "POST" || !fromTelegram(request)) return page("Not allowed.", 401);

  const { message } = await request.json().catch(() => ({}));
  console.log(`Message received: ${message ? `${message.chat?.type}, text ${Boolean(message.text)}` : "none"}`);
  if (message?.text && message.from && !message.from.is_bot)
    try {
      await answer(message);
    } catch (error) {
      console.error(error.message);
      await say(message.chat.id, `Something went wrong: ${error.message}`, message.message_id).catch(() => {});
    }
  // Always 200, or Telegram sends the same message again.
  return page("ok");
};

async function answer(message) {
  const { chat, approver } = settings();
  const reply = (text) => say(message.chat.id, text, message.message_id);
  const word = message.text.trim().toLowerCase().split(/[\s@]/)[0];

  if (word === "/id") return reply(`TELEGRAM_CHAT_ID: ${message.chat.id}\nTELEGRAM_APPROVER_ID: ${message.from.id}`);
  if (!chat || !approver) return word === "/start" ? reply("I'm here. Send /id to finish the setup.") : undefined;
  if (String(message.chat.id) !== chat) return; // only the team's group

  if (word === "/start" || word === "/help")
    return reply("/drafts lists what is waiting. Reply to the list with: publish, publish 2, or details 2");
  if (word === "/drafts") {
    const list = await drafts();
    return reply(list.length ? draftsMessage(list) : "Nothing is waiting.");
  }

  const from = message.reply_to_message;
  const reviewed = from?.from?.is_bot && String(from.from.id) === settings().token.split(":")[0] ? readDrafts(from.text) : [];

  const n = readDetails(message.text);
  if (n) {
    // the number means the same draft as in the list replied to, else as in /drafts now
    const open = await drafts();
    const d = reviewed.length ? open.find((x) => x.number === reviewed[n - 1]?.number) : open[n - 1];
    if (!d) return reply(`There is no draft ${n}. Send /drafts to see the list.`);
    return sendDetails(message.chat.id, d, n, message.message_id);
  }

  const command = readCommand(message.text);
  if (!command) return;
  if (String(message.from.id) !== approver) return reply("Only Parsa can publish. Nothing was changed.");
  if (!reviewed.length) return reply("Please reply to my message that lists the articles. Send /drafts to get a new one.");
  return reply(await publish(reviewed, command.only));
}

export const config = { path: "/api/telegram" };
