---
layout: ../../layouts/Article.astro
title: "How Does ChatGPT Work When You Ask It a Question?"
short: "How ChatGPT works"
description: "What happens after you press send? See what ChatGPT reads, when it searches the web, what it remembers and why its answers change."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-08-01"
updated: "2026-12-28"
readingTime: "10 min read"
image: "/img/illustrations/articles/how-language-models-work-stepping-stones.webp"
keyword: "how does ChatGPT work"
keywords: "how does ChatGPT work, is ChatGPT an LLM, how does ChatGPT answer questions, does ChatGPT search the web, does ChatGPT remember you, why does ChatGPT give different answers"
takeaways:
  - "ChatGPT reads your question together with the rest of the chat, then writes the answer one small piece at a time."
  - "ChatGPT isn't exactly an LLM (large language model). It's an app, and the LLM is the part inside it that writes."
  - "ChatGPT sometimes searches the web. If the answer shows no links, assume it came from training."
  - "ChatGPT can remember you if memory is on. Training on your chats is a different setting."
  - "The same question can get different answers because of chance, the chat before it, your memory and new versions."
faq:
  - q: "What does GPT stand for?"
    a: "GPT stands for generative pre-trained transformer. Generative means that it creates text. Pre-trained means that it learned from a lot of text before you used it. A transformer is the design that helps it see how the words in a text belong together."
  - q: "How does ChatGPT answer so fast?"
    a: "ChatGPT learned its patterns before you asked, so it doesn't read through books or websites each time. It runs on powerful computers and shows the words while it writes them. Web searches and hard questions take longer."
  - q: "What should you never tell ChatGPT?"
    a: "Leave out passwords, bank and card numbers, ID numbers, and private details about other people. Don't paste secret work documents unless your company allows it. If you need help with a private text, replace the names and numbers first."
  - q: "Is ChatGPT the same as Google?"
    a: "No. Google Search mainly helps you find pages that exist. ChatGPT writes a new answer. The two are getting closer, because ChatGPT can search the web and Google shows AI answers. Open the source for any fact that matters."
  - q: "Do Claude and Gemini work the same way as ChatGPT?"
    a: "Mostly, yes. Claude and Gemini are also apps with a large language model inside, and they write one small piece at a time. Their models, tools, memory and privacy settings are different, so check each app."
---
ChatGPT works by reading your question together with the rest of the chat, and then predicting an answer one small piece at a time. It doesn’t take a ready answer from a database, but it can search the web first.

Asking is the most common thing people do with it. OpenAI studied 1.5 million conversations in 2025, and [about 49% of the messages](https://openai.com/index/how-people-are-using-chatgpt/) were people asking, for example for information or advice. But most of us never see what happens in between.

This guide follows one made-up question from start to finish: “What can I cook tonight with rice, eggs and spinach?”

## What happens when you ask ChatGPT a question?

When you ask ChatGPT a question, it follows 5 steps:

1. **It collects the context.** Your question joins the earlier messages in the chat, your settings, your memory and any files you added.
2. **It splits the text into tokens.** A token is a small piece of text, such as a word or part of a word.
3. **It decides if it needs a tool.** It may search the web, or run a calculation.
4. **It writes.** It predicts the next token, adds it to the answer, and starts again.
5. **It shows you the words as it writes.** That’s why the answer often appears bit by bit.

This is the simple version. ChatGPT can go back and forth between steps 3 and 4 before it finishes.

## Is ChatGPT an LLM?

ChatGPT isn’t exactly an LLM. It’s an app, and the LLM (large language model) is the part inside it that writes. People often use both names for the same thing, so you’ll find a yes and a no online.

<div class="table-scroll">
<table>
  <thead>
    <tr><th></th><th>ChatGPT</th><th>The LLM inside</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">What it is</th><td>The app you open</td><td>The AI model that reads and writes text</td></tr>
    <tr><th scope="row">What it does</th><td>Keeps your chats, files, settings and tools together</td><td>Predicts the next piece of text</td></tr>
    <tr><th scope="row">Its name</th><td>ChatGPT</td><td>A GPT model. OpenAI often brings out new versions</td></tr>
  </tbody>
</table>
</div>

To learn more about the part inside, read [what an LLM is and how it works](/learn/what-is-an-llm/).

## What does ChatGPT read before it answers?

Before it answers, ChatGPT reads a package of text: rules from OpenAI, your settings, memory, the chat so far, any files or web pages, and your question.

<figure class="chart">
  <img src="/img/illustrations/charts/chatgpt-what-it-reads.svg" alt="Six things ChatGPT reads before it answers: rules from OpenAI, your settings, memory, the chat so far, files and web pages, and your question" width="680" height="430" loading="eager">
  <figcaption>The package behind our cooking question. The examples are made up.</figcaption>
</figure>

- **Rules from OpenAI.** They tell ChatGPT how to behave. OpenAI calls them system messages, and [users may not see them](https://model-spec.openai.com/2025-12-18.html).
- **Your settings.** For example, you can ask it to keep every answer short.
- **Memory.** If it’s on, ChatGPT may already know that you’re vegetarian.
- **The chat so far.** This includes your messages and its own answers.
- **Files and web pages.** You add some of them, and ChatGPT may find others.

So two people can send the same cooking question, and only one of them gets a recipe without meat.

### Can ChatGPT read photos, files and voice?

Yes, ChatGPT can also work with photos, documents and your voice. It turns them into pieces that the model can use, as it does with words. So you could send a photo of your fridge and ask for dinner ideas. First ask what it sees in the photo, because it can miss an item or misread a label. Our guide explains [how AI works with images and sound](/learn/how-multimodal-ai-works/).

### Why does ChatGPT forget things in a long chat?

ChatGPT can only use a limited amount of text at one time. This limit is called the context window. In a very long chat, early details can drop out, even if you still see them on your screen. Repeat the important ones, or start a new chat with a short summary.

## How does ChatGPT write the answer?

ChatGPT writes by predicting the next token (a small piece of text), again and again. Say the answer starts with “You could make spinach and egg fried”. The word “rice” is very likely now. The word “bicycle” isn’t.

It learned these patterns before you opened the app. OpenAI says its models learn from [public internet text, content from partners, and content from users and human trainers](https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-foundation-models-are-developed). It also says that a model doesn’t store copies of what it learned from. So there’s no cookbook inside. There are patterns from a lot of text about cooking.

After that, people taught it to be helpful. In 2022, [OpenAI explained its method](https://arxiv.org/abs/2203.02155). People wrote good example answers, and then they ranked the model’s own answers from best to worst. That’s a big reason why ChatGPT answers your question and doesn’t only continue your sentence.

### Why does ChatGPT sometimes think before it answers?

Some models work through a hard question step by step before they write the answer. They’re called [reasoning models](/learn/how-reasoning-models-work/). They take longer, but they help with planning, maths and code. You don’t need one for a quick dinner idea.

## Does ChatGPT search the web for answers?

ChatGPT sometimes searches the web for answers. It [may start a search by itself](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) when your question needs current information. For other questions, it can answer only from what it learned in training.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Your question</th><th>Does it need a search?</th><th>Why</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">What can I cook with rice, eggs and spinach?</th><td>No</td><td>Good ideas for this don't change every day</td></tr>
    <tr><th scope="row">Which shops near me are open now?</th><td>Yes</td><td>The answer changes by hour and place</td></tr>
    <tr><th scope="row">What does inflation mean?</th><td>No</td><td>The meaning is stable</td></tr>
    <tr><th scope="row">What is inflation in my country this month?</th><td>Yes</td><td>There's a new number every month</td></tr>
  </tbody>
</table>
</div>

How can you tell if it searched? Look for links or sources in the answer. If you see none, assume that the answer came from training.

For anything new, add this to your question: “Search the web and show me your sources.” Then open the links, because ChatGPT can misread a page. Our guide to [AI search engines](/learn/how-ai-search-engines-work/) shows how to check them.

## Why is ChatGPT sometimes wrong?

ChatGPT can be wrong because it writes likely text, and likely text isn’t always true. OpenAI says that it [can sound confident even when it’s wrong](https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth), and that it can invent quotes and studies. This is called a hallucination.

A strange recipe only costs you a dinner. A wrong number in a contract costs more. Be careful with exact numbers, names, sources, recent news, and anything about health, law or money.

## Does ChatGPT remember you?

Yes, ChatGPT can remember you from one chat to the next if memory is on. It can use [details you asked it to save and useful details from your past chats](https://help.openai.com/en/articles/8590148-memory-faq).

That’s why it may know your name, your job or your diet in a new chat. You can control it:

- **See it.** Ask “What do you remember about me?” or open Settings, then Personalization, then Memory.
- **Delete it.** Remove the memory itself. Deleting the chat isn’t always enough, because saved memories are kept separately.
- **Avoid it.** Start a Temporary Chat. If you see the option “Unpersonalized”, choose it.

The menus and options can be different on your plan or in your country.

## Does ChatGPT learn from your conversations?

No, ChatGPT doesn’t learn from your messages while you’re chatting. If you correct it, it can use the correction in that chat, but the model itself doesn’t change. Later, OpenAI [may use chats from personal accounts](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-train-models) to train new models, unless you turn this off.

People often mix up three things:

<div class="table-scroll">
<table>
  <thead>
    <tr><th></th><th>What it means</th><th>Where you control it</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">This chat</th><td>ChatGPT uses the messages above your question</td><td>Start a new chat</td></tr>
    <tr><th scope="row">Memory</th><td>ChatGPT uses details about you in other chats</td><td>Settings, Personalization, Memory</td></tr>
    <tr><th scope="row">Training</th><td>OpenAI uses chats to improve future models</td><td>Settings, Data controls, "Improve the model for everyone"</td></tr>
  </tbody>
</table>
</div>

One detail is easy to miss. If you click thumbs up or thumbs down, OpenAI may use that whole conversation for training, even if you turned training off. Business, Enterprise and Edu accounts aren’t used for training by default.

## Why does ChatGPT give different answers to the same question?

ChatGPT gives different answers because there’s some chance in how it picks each word, and because the text it reads can change. There are four usual reasons:

- **Chance.** ChatGPT doesn’t always pick the most likely word.
- **The chat before it.** Your earlier messages change the package.
- **Memory and settings.** Yours are different from your friend’s.
- **A new version.** OpenAI may have changed the model.

Do you want steadier answers? Leave less open. “Give me a vegetarian dinner for two with rice, eggs and spinach, ready in 20 minutes, without an oven” gives ChatGPT less to guess.

## How can you get better answers from ChatGPT?

You get better answers when you work with the way ChatGPT works. Each fact on this page gives you one habit:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>How ChatGPT works</th><th>What you can do</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">It reads the whole chat</th><td>Start a new chat for a new topic</td></tr>
    <tr><th scope="row">It only knows what is in the package</th><td>Add your goal, your limits and who the answer is for</td></tr>
    <tr><th scope="row">It writes what is likely</th><td>Ask for three different options if the first answer is ordinary</td></tr>
    <tr><th scope="row">It doesn't always search</th><td>Ask it to search the web and show its sources</td></tr>
    <tr><th scope="row">It can sound sure and be wrong</th><td>Check the facts outside the chat</td></tr>
  </tbody>
</table>
</div>

For more, see our [11 tips for getting better answers](/use-ai/better-answers-from-ai/), with one email improved step by step.

### My manual check before I use an answer

Before I use an answer from ChatGPT, I ask three questions:

1. **Where does this come from?** If there’s no source, I look for one.
2. **What happens if it’s wrong?** The bigger the problem, the more I check.
3. **Would I say it like this?** If not, I rewrite it.

These questions take less time than fixing a mistake later. I’m Parsa Abbasi, an AI builder who focuses on SEO and marketing, and I work with AI every day.

You can practise this with [how to check AI output](/use-ai/how-to-check-ai-output/). Or pick one task from your week and try [using AI at work](/use-ai/work/).
