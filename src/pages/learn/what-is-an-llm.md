---
layout: ../../layouts/Article.astro
title: "What Is an LLM (Large Language Model) and How Does It Work?"
short: "What is an LLM"
description: "An LLM is the type of AI behind tools like ChatGPT. See how it writes, how it learns and why it makes mistakes, in simple words and without maths."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-08-02"
updated: "2026-12-28"
readingTime: "10 min read"
image: "/img/illustrations/articles/large-language-model-city-from-a-book.webp"
keyword: "what is an LLM"
keywords: "what is an LLM, LLM meaning, what is a large language model, how do LLMs work, LLM vs AI, large language model examples"
takeaways:
  - "An LLM, or large language model, is a type of AI that learned from a huge amount of text and writes by predicting what should come next."
  - "It works in 4 steps: split the text into tokens (small pieces of text), work out which ones belong together, score what could come next, then pick one and repeat."
  - "An LLM doesn't look up its answers by itself. It writes from patterns it learned in training, unless the app gives it a search tool."
  - "LLMs make things up because likely text isn't always true text."
  - "Use an LLM for writing, explaining and ideas. Check names, numbers, dates and sources before you rely on them."
faq:
  - q: "What does LLM stand for?"
    a: "In AI, LLM stands for large language model. It's a type of AI that learned from a huge amount of text and can write, summarise, translate and answer questions. Outside AI, an LLM is also a master's degree in law."
  - q: "What is the difference between GPT and an LLM?"
    a: "LLM is the general name for this type of AI. GPT is one family of LLMs, made by OpenAI. Claude, Gemini and Llama are other families. So every GPT text model is an LLM, but not every LLM is a GPT."
  - q: "What is a context window in an LLM?"
    a: "The context window is the amount of text an LLM can work with at one time. It includes your messages, your files and the answers so far. In a very long chat, early details can be shortened or left out."
  - q: "Are LLMs difficult to learn?"
    a: "No, not if you only want to use one. You type a request in normal language and check the answer. Building an LLM is different: that takes programming, maths and a lot of computing power."
  - q: "Is it safe to share private information with an LLM?"
    a: "Not before you check the app's data settings. The company behind the app may save your messages, and some companies use chats to improve their models. Leave out passwords, ID numbers and client details. At work, follow your company's rules first."
---
An LLM, or large language model, is a type of AI that reads and writes language. It learned to do this from a huge amount of text. It builds each answer in small pieces, by predicting what should come next.

If you use ChatGPT, Claude or Gemini, you already use an LLM. But many people picture it wrongly. In a [survey of 2,301 US adults](https://www.searchlightinstitute.org/research/americans-have-mixed-views-of-ai-and-an-appetite-for-regulation/) from August 2025, 45% thought a tool like ChatGPT looks up an exact answer in a database.

It doesn’t, and that explains a lot about its mistakes. This guide follows one short sentence through an LLM, step by step. You don’t need any maths or code.

## What is an LLM?

An LLM, or large language model, is an AI model that learned from a huge amount of text and can now write, answer questions and work with language. The name tells you most of it:

- **Large.** It learned from a huge amount of text. It also has billions of parameters, which are tiny settings it adjusts while it learns. [GPT-3, from 2020](https://arxiv.org/abs/2005.14165), had 175 billion.
- **Language.** It works with words, and with computer code too. Many newer models also accept images and sound.
- **Model.** It’s a program that learned patterns from examples. Nobody wrote a rule for every answer.

Do you need to explain it to a friend? Say this: “An LLM is a program that learned from a huge amount of text, and it writes by working out what should come next, one small piece at a time.”

## What is the difference between AI and an LLM?

AI, or artificial intelligence, is the whole field, and an LLM is one type of AI that works with language. Every LLM is AI, but a lot of AI has nothing to do with LLMs.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Term</th><th>What it means</th><th>Examples</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">AI</th><td>Any computer system that does a task we link with human thinking</td><td>Face unlock, spam filters, film suggestions</td></tr>
    <tr><th scope="row">Generative AI</th><td>AI that makes something new</td><td>Tools that create text, images, music or video</td></tr>
    <tr><th scope="row">LLM</th><td>Generative AI that works mainly with language</td><td>GPT, Claude, Gemini, Llama</td></tr>
    <tr><th scope="row">AI app</th><td>The product you open, built around one or more models</td><td>ChatGPT, the Gemini app, Microsoft Copilot</td></tr>
  </tbody>
</table>
</div>

Think of a car. The LLM is the engine, and the app is the car around it. The app adds the chat box, your saved chats, and extras such as web search. Our guide to [generative AI](/learn/what-is-generative-ai/) covers the wider group.

## How does an LLM work step by step?

An LLM splits your text into small pieces called tokens, works out how they connect, and predicts the next token. It repeats this until the answer is finished. Let’s follow one sentence: “The weather in Reykjavik is”.

### Step 1. The LLM splits your text into tokens

A token can be a whole word, part of a word or a comma. A common word is often one token. A rare name can be several. In English, one token is [about three quarters of a word](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), according to OpenAI.

<figure class="chart">
  <img src="/img/illustrations/charts/tokens.svg" alt="The sentence The weather in Reykjavik is, split into seven tokens, with five possible next words and a made-up chance for each one" width="680" height="312" loading="eager">
  <figcaption>Our example sentence becomes 7 tokens, because the rare name splits into 3. The percentages are made up to show the idea.</figcaption>
</figure>

Each token then becomes a set of numbers, because computers work with numbers. This is also one reason why an LLM can miscount the letters in a word. It sees the pieces, not each letter.

### Step 2. The LLM works out which words belong together

LLMs use a method called attention to decide which other words matter for each word. Read this sentence:

> The trophy didn’t fit in the suitcase because it was too big.

What was too big? The trophy. Now change “big” to “small”. Suddenly “it” means the suitcase. You used the rest of the sentence to work that out, and attention lets an LLM do something similar.

The design behind this is called the transformer. It was [introduced in 2017](https://arxiv.org/abs/1706.03762), and most of today’s LLMs are built on it.

### Step 3. The LLM scores what could come next

The LLM gives every possible next token a score. After “The weather in Reykjavik is”, the word “cold” gets a high score. “Mild” gets a lower one. “Banana” gets almost nothing.

But the LLM hasn’t checked the weather. “Cold” fits the patterns it learned from text about Reykjavik. It might be 15 degrees and sunny there today.

### Step 4. The LLM picks one token and starts again

The LLM picks one of the likely tokens and adds it to the sentence. Then it runs the whole process again for the next one. This is why you often see an answer appear bit by bit.

How does it know when to stop? One of the options it can pick is a hidden sign that means “the answer ends here”.

## How is an LLM trained?

An LLM is trained in two main stages. First it learns language from a huge amount of text, called training data. Then it learns how to give useful answers.

1. **It learns language.** This stage is called pretraining. The LLM sees a piece of text, guesses the next token, and compares its guess with the real one. Then it adjusts its parameters a little. It does this again and again, with training data such as websites, books and code.
2. **It learns to help.** This stage is often called fine-tuning. The LLM learns from examples of good answers, and people compare its answers and mark the better one.

After training, the LLM doesn’t keep reading the news. What it learned stops at a date called the knowledge cut-off. For anything newer, it needs an update, a file from you or a search tool.

Some newer LLMs also learn to work through a hard problem before they answer. They’re called [reasoning models](/learn/how-reasoning-models-work/).

## Why do LLMs seem so smart if they only predict the next word?

LLMs seem smart because predicting text well forces them to pick up a lot about the world. Try to finish this:

> Anna is allergic to nuts. So for her birthday, Ben baked a cake without

You need to know what an allergy is, and what goes into a cake. An LLM that finishes millions of sentences like this has to learn something about allergies, cakes, laws and love letters too.

It can also look further ahead than one word. In 2025, Anthropic, the company behind Claude, [studied how one of its models writes a rhyme](https://www.anthropic.com/research/tracing-thoughts-language-model). The researchers expected it to look for a rhyming word at the end of the line. They found that it had chosen the word before it started the line. That was one study of one model. Still, it shows that “it only guesses the next word” is too simple.

### Does an LLM understand what you say?

Experts don’t agree on whether an LLM understands language. A [2023 paper on this debate](https://arxiv.org/abs/2210.13966) describes the arguments on both sides. Some researchers see a form of understanding. Others see patterns without meaning.

For your daily work, a different question is more useful: can you check this answer?

## Does an LLM look up its answers?

No, an LLM doesn’t look up answers by itself. It writes from patterns it learned in training. Many AI apps add a search tool, so the app can find web pages first and the LLM can write from them.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Tool</th><th>What it does</th><th>Where the answer comes from</th><th>What can go wrong</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">LLM alone</th><td>Writes a new answer</td><td>Patterns from training</td><td>It can sound right and be wrong or out of date</td></tr>
    <tr><th scope="row">LLM with search</th><td>Finds pages, then writes an answer</td><td>Those pages, plus its training</td><td>It can misread a page or choose a weak one</td></tr>
    <tr><th scope="row">Search engine</th><td>Lists pages that exist</td><td>The pages themselves</td><td>You may open a poor page</td></tr>
    <tr><th scope="row">Database</th><td>Returns a saved record</td><td>What someone entered</td><td>The record may be old or missing</td></tr>
  </tbody>
</table>
</div>

An app can also give the LLM your own files to answer from. You may hear this called [retrieval-augmented generation, or RAG](/learn/retrieval-augmented-generation/).

### Try it yourself in one minute

Ask your AI tool these two questions in a new chat:

1. “Why is Reykjavik often windy?”
2. “What is the temperature in Reykjavik right now?”

An LLM can answer the first one from training. The second one needs live data. So look for a link or a note that the tool searched the web. If there is a number but no source, don’t trust it.

## Why do LLMs hallucinate and make things up?

LLMs make things up because they write likely text, and likely text isn’t always true. This is called a hallucination. A made-up answer can look exactly like a correct one.

In 2025, [OpenAI’s researchers](https://openai.com/index/why-language-models-hallucinate/) compared it to a multiple-choice test. If you guess, you may get a point. If you leave it blank, you get nothing. Many tests for LLMs work the same way, so they reward a guess more than “I don’t know”.

They gave a simple example. They asked a popular chatbot for the title of a PhD thesis by one of the paper’s authors. It gave three different titles. All three were wrong.

Be extra careful with:

- **Small details,** such as dates, page numbers and exact quotes.
- **Sources,** because an invented title or link can look real.
- **New events,** if the tool didn’t search the web.
- **Private facts,** such as your company’s prices, unless you gave them to the tool.

## What are LLMs good for, and what are their limits?

An LLM is most useful when you give it the text and you can judge the result. It’s least useful when you need an exact fact and have no way to check it.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Task</th><th>Is an LLM a good fit?</th><th>What to do</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Rewrite, shorten or translate your text</th><td>Very good</td><td>Compare the result with your original</td></tr>
    <tr><th scope="row">Explain a topic in simple words</th><td>Good</td><td>Check the points you plan to repeat</td></tr>
    <tr><th scope="row">Get ideas or a first draft</th><td>Good</td><td>Choose, cut and add your own examples</td></tr>
    <tr><th scope="row">Find facts, quotes and sources</th><td>Only as a start</td><td>Open the original source</td></tr>
    <tr><th scope="row">Do exact sums</th><td>Not on its own</td><td>Use a calculator or a spreadsheet</td></tr>
    <tr><th scope="row">Decide about health, law or money</th><td>No</td><td>Use it to prepare questions for a professional</td></tr>
  </tbody>
</table>
</div>

Want a real task to begin with? See [how to use AI at work](/use-ai/work/).

## What are examples of large language models?

Well-known large language models include GPT, Claude, Gemini and Llama. Most of them come in several sizes, and new versions appear often.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>LLM family</th><th>Company</th><th>Where you may meet it</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">GPT</th><td>OpenAI</td><td>ChatGPT, Microsoft Copilot</td></tr>
    <tr><th scope="row">Claude</th><td>Anthropic</td><td>The Claude app</td></tr>
    <tr><th scope="row">Gemini</th><td>Google</td><td>The Gemini app, Google Search</td></tr>
    <tr><th scope="row">Muse</th><td>Meta</td><td>The Meta AI app</td></tr>
    <tr><th scope="row">Llama</th><td>Meta</td><td>You can download it and run it yourself</td></tr>
  </tbody>
</table>
</div>

Not sure which one to use? Compare the [best large language models](/best/best-large-language-models/).

## How should you check an LLM’s answer?

Check the parts that would cause a problem if they were wrong, and check them outside the chat. Here are 4 steps:

1. **Mark the facts.** Underline each name, number, date and quote.
2. **Find each one at its source.** A second answer from the same LLM isn’t a source.
3. **Read it as the person who will receive it.** Is anything missing, too strong or not true for you?
4. **Remove what you can’t confirm.** A shorter answer is better than a wrong one.

I’m Parsa Abbasi, an AI builder who focuses on SEO and marketing, and I work with AI every day. This manual check is my last step. The LLM can write the draft, but my name goes on the result.

For the full method, with an AI summary you can practise on, read [how to check AI output](/use-ai/how-to-check-ai-output/).
