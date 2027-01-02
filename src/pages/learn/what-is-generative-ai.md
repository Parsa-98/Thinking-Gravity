---
layout: ../../layouts/Article.astro
title: "What Is Generative AI? How It Works, Examples and Benefits"
short: "What is generative AI"
description: "Generative AI makes new text, pictures, music and video from your words. See how it works, simple examples, the main benefits and the risks to know."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-07-29"
updated: "2026-12-28"
readingTime: "9 min read"
image: "/img/illustrations/articles/generative-ai-pencil-drawing-the-sea.webp"
keyword: "what is generative AI"
keywords: "what is generative AI, how does generative AI work, generative AI examples, benefits of generative AI, generative AI vs AI, is ChatGPT generative AI, gen AI meaning"
takeaways:
  - "Generative AI makes new things. Other AI mostly sorts, finds or predicts."
  - "It learns patterns from many examples, then builds your answer in small steps."
  - "ChatGPT is generative AI, but generative AI also makes pictures, voices, music and video."
  - "It's great for first drafts and new ideas. It's weak when every fact must be right."
  - "Check facts, look twice at pictures, and don't type private details."
faq:
  - q: "When was generative AI invented?"
    a: "Generative AI has no single birthday. Simple programs that write text are decades old. Three big steps came later: generative adversarial networks (GANs) in 2014, diffusion models in 2015 and transformers in 2017. Most people first heard of it after ChatGPT came out in November 2022."
  - q: "What is the difference between generative AI and agentic AI?"
    a: "Generative AI makes something, and agentic AI does something. Generative AI writes an email. An AI agent can also find the address, send the email and look for a reply. Many agents use generative AI inside."
  - q: "What is the most used generative AI tool?"
    a: "ChatGPT is the most used one in the Reuters Institute survey from 2026. In six countries, 34% of people had used it in the past week. Google Gemini came second with 24%."
  - q: "Why are some people against generative AI?"
    a: "Common reasons are training on artists' work without asking them, fake pictures and voices, worries about jobs, and the electricity it needs. You can find these tools useful and still share some of these worries."
  - q: "Is generative AI bad for the environment?"
    a: "Generative AI needs a lot of electricity, but one short text needs very little. In 2026, the International Energy Agency expected data centers to use about 3% of the world's electricity by 2030. That number covers all their work, not only AI."
---
Generative AI is a type of artificial intelligence that makes new things, such as text, pictures, music, video or code. You describe what you want in normal words, and it builds an answer from patterns it learned in many examples.

To generate simply means to make. People also call it gen AI. In a [Reuters Institute survey](https://reutersinstitute.politics.ox.ac.uk/generative-ai-and-news-report-2026-standalone-tools-information-infrastructure) from 2026, 51% of people in six countries had used it in the past week. A year earlier, it was 34%.

This guide follows one small job. A child wants a bedtime story about a sock that dreams of seeing the sea. Good luck finding that in a bookstore. A library gives you stories that somebody already wrote. Gen AI writes one after you ask.

## What do “prompt” and “model” mean?

In generative AI, a prompt is what you ask for, and a model is the trained part that answers. You’ll see both words in almost every AI tool.

- **Prompt.** You type or say it in normal words, like “Write a bedtime story about a sock that wants to see the sea.”
- **Model.** You usually don’t see it. ChatGPT is an app, and a model works inside it. The same app can use different models.

## What is the difference between AI and generative AI?

AI is the whole group, and generative AI is the part of it that makes new things. Other AI mostly sorts, finds or predicts.

<div class="table-scroll">
<table>
  <thead>
    <tr><th></th><th>Other AI</th><th>Generative AI</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Main job</th><td>Chooses, sorts or predicts</td><td>Makes something new</td></tr>
    <tr><th scope="row">At bedtime</th><td>Suggests a story your child may like</td><td>Writes a story about the sock</td></tr>
    <tr><th scope="row">In your email</th><td>Moves spam to a folder</td><td>Writes a draft of your reply</td></tr>
    <tr><th scope="row">With photos</th><td>Finds your beach photos</td><td>Makes a new beach picture</td></tr>
  </tbody>
</table>
</div>

One app can use both kinds. The line can also be blurry, as [researchers at MIT](https://news.mit.edu/2023/explained-generative-ai-1109) explain, because the same methods often work for both. New to all of this? Our [beginner’s guide to AI](/learn/what-is-artificial-intelligence/) covers the basics.

### Is ChatGPT generative AI?

Yes, ChatGPT is generative AI, because it writes new text and makes new pictures. Gemini, Claude and Microsoft Copilot are generative AI too.

You may also use it without opening a chatbot. The AI Overviews above some Google results are [made with generative AI](https://support.google.com/websearch/answer/14901683?hl=en).

### Is generative AI the same as an LLM?

No, a [large language model (LLM)](/learn/what-is-an-llm/) is only one kind of generative AI. It works with language, so it can write the sock story. For a picture of the sock, you need a model that can also make images.

## How does generative AI work?

Generative AI works by learning patterns from a huge number of examples. Then it uses these patterns to build something new from your prompt, one small step at a time. For the sock story, it goes like this:

1. **It learns.** Before you get the tool, the model goes through a huge amount of text or pictures. It learns what often goes together, like socks and feet, or sea and waves.
2. **You ask.** You type your prompt about the sock.
3. **It builds.** The answer grows in small steps, not all at once.
4. **You correct it.** You write “Make it shorter and less scary,” and it makes a new version.

<figure class="chart">
  <img src="/img/illustrations/charts/generative-ai-two-ways.svg" alt="Two ways generative AI builds something new. For a story, it adds one word at a time: after A sock wants to see the, the word sea has the best chance. For a picture, it starts with random dots and cleans them up in four steps until a sock on a beach appears" width="680" height="440" loading="eager">
  <figcaption>A story grows word by word. A picture often comes out of random dots. The percentages are made up.</figcaption>
</figure>

### How does it write a story?

It looks at all the words so far and picks a good next piece. Then it does this again, until the story is finished. There is no finished story waiting inside the model. Our guide to [how ChatGPT works](/learn/how-does-chatgpt-work/) shows this step in detail.

### How does it make a picture?

Many image tools use a method called [diffusion](https://hsph.harvard.edu/advanced-learning-academy/news/diffusion-model/). In training, the model sees pictures that slowly disappear under random dots, and it learns to remove the dots. When you ask for a sock on a beach, it starts with only dots. Then it cleans them up until the picture fits your words.

### Why do you get a different answer each time?

You get a different answer because there’s often more than one good next piece, and the tool doesn’t always pick the same one. Pictures also start with new dots. So the sock may take the bus today and a suitcase tomorrow.

### Does generative AI copy what it learned?

Usually not, but it can happen. A model keeps patterns, not a folder with every picture it saw. Still, [researchers in 2023](https://arxiv.org/abs/2301.13188) got more than a thousand training pictures back out of image models. Some showed real people or company logos. If a result looks very familiar, don’t use it.

## What are examples of generative AI?

Examples of generative AI are chatbots, image makers, voice tools, music makers, video tools and coding helpers. This is what each one could do for the sock:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Type</th><th>For the sock story</th><th>Tools you may know</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Text</th><td>Write the story in 200 words</td><td><a href="https://chatgpt.com">ChatGPT</a>, <a href="https://gemini.google.com">Gemini</a>, <a href="https://claude.ai">Claude</a></td></tr>
    <tr><th scope="row">Pictures</th><td>Draw the sock on a beach</td><td><a href="https://chatgpt.com">ChatGPT</a>, <a href="https://www.adobe.com/products/firefly.html">Adobe Firefly</a></td></tr>
    <tr><th scope="row">Voice</th><td>Read the story out loud</td><td><a href="https://elevenlabs.io">ElevenLabs</a></td></tr>
    <tr><th scope="row">Music</th><td>Make a quiet song for the end</td><td><a href="https://suno.com">Suno</a></td></tr>
    <tr><th scope="row">Video</th><td>Show the sock on a wave</td><td><a href="https://runwayml.com">Runway</a></td></tr>
    <tr><th scope="row">Code</th><td>Build a small sock game</td><td><a href="https://github.com/features/copilot">GitHub Copilot</a></td></tr>
  </tbody>
</table>
</div>

Most people don’t use gen AI for socks, of course. In the Reuters Institute survey, the most common use was getting information, with 38% in the past week. About 20% had made text, and 19% had made images. For more ideas, look at [AI for everyday life](/use-ai/everyday/).

## What are the benefits of generative AI?

The main benefits of generative AI are fast first drafts, more ideas, results that fit you, less skill needed and easy changes from one form to another. Each of the five also has a limit:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Benefit</th><th>Example</th><th>The limit</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">A fast first draft</th><td>The story is there before the teeth are brushed</td><td>You still have to read and fix it</td></tr>
    <tr><th scope="row">More ideas</th><td>Ten different endings</td><td>Many of them may sound alike</td></tr>
    <tr><th scope="row">It fits you</th><td>The sock is green, like your child's favorite one</td><td>It only knows what you tell it</td></tr>
    <tr><th scope="row">You need less skill</th><td>A picture, even if you can't draw</td><td>You still have to see what's wrong</td></tr>
    <tr><th scope="row">It changes the form</th><td>The story becomes a song or a Spanish text</td><td>The meaning can change on the way</td></tr>
  </tbody>
</table>
</div>

How much time does it save? In [an MIT experiment](https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714) from 2023, 453 professionals did short writing tasks. People with ChatGPT needed about 40% less time, and their texts got 18% better scores.

But nobody checked the facts in those texts. The researchers said that the gain may be smaller in real work, because checking takes time too.

## What are the risks of generative AI?

The main risks of generative AI are made-up facts, fake pictures, fake voices, unfair patterns and lost privacy. They come from the same place as the benefits. A tool that can invent a talking sock can also invent a phone number.

- **Made-up facts.** The tool builds what sounds right, and that isn’t always true. People call this a hallucination. It’s fine in a story, but not in a question about medicine.
- **Fake pictures.** In a [Microsoft study](https://arxiv.org/html/2507.18640v1), more than 12,500 people tried to tell real pictures from AI pictures. They were right 62% of the time. Tossing a coin would give you about 50%.
- **Fake voices.** Scammers can copy the voice of a family member. If someone calls and needs money fast, the [Federal Trade Commission](https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money) (FTC) says to hang up and call a number that you know.
- **Unfair patterns.** If most heroes in the examples are boys, your sock may become a boy too. This is called bias.
- **Lost privacy.** What you type may be stored. Leave out your child’s full name, school and address.

## Who owns what generative AI makes?

In the US, nobody owns the copyright to something that AI made alone. You can usually still use it, but other countries and each tool have their own rules.

Copyright protects work that a person made, and the US Copyright Office says that a prompt alone isn’t enough. So if you write the sock story and AI draws the pictures, your text can be protected, but the pictures may not be. A [report for the US Congress](https://www.everycrsreport.com/files/2026-12-17_LSB10922_597f17fd5cab65d01e9b3a5d174958409341947a.html) explains the cases so far.

US courts are also still deciding when companies may train AI on other people’s work. For a story at home, this changes little. Before you sell something, read the tool’s rules and ask a lawyer if a lot of money is involved.

## How do you start using generative AI?

You start using generative AI with one small thing that you’d like to make, and you describe it clearly. Compare these two prompts:

- **Too short:** “Write a bedtime story.”
- **Better:** “Write a bedtime story for a 5-year-old about a sock that wants to see the sea. Use 200 words, short sentences and a calm ending.”

The second one says who it’s for, what it’s about, how long it is and how it should feel. This works for emails and pictures too. If you want to start with pictures, our guide to [better images with AI](/use-ai/create/) helps you with the first prompt.

### Is generative AI free?

Yes, you can start with generative AI for free. ChatGPT, Gemini and Claude have free plans, and all of them have limits. For example, ChatGPT’s free plan makes only [a limited number of pictures](https://chatgpt.com/pricing). For one sock story, you don’t need to pay.

### How do you check what AI made?

You check it by reading it slowly, looking up the facts, looking closely at pictures and asking what a mistake would cost. This is my manual check before I use something that gen AI made:

1. **I read it out loud.** Empty sentences are easy to hear.
2. **I mark every fact.** I look up names, numbers and dates in a source that isn’t AI.
3. **I zoom in on pictures.** I look at hands, small text and shadows first.
4. **I ask who gets hurt if it’s wrong.** If the answer is “somebody”, I don’t let AI decide alone.

A bedtime story passes this check in a minute. A contract doesn’t. For important work, use the full guide to [checking AI output](/use-ai/how-to-check-ai-output/).

And the sock? It took the bus and saw the sea. Ask again tomorrow, and it may take the train.

I’m Parsa Abbasi, an AI builder who focuses on SEO and marketing, and I work with AI every day.
