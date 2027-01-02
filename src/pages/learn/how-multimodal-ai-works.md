---
layout: ../../layouts/Article.astro
title: "What Is Multimodal AI and How Does It Work?"
seoTitle: "What Is Multimodal AI and How Does It Work?"
short: "What is multimodal AI?"
description: "Multimodal AI works with text, photos, sound and video together. Follow one photo step by step, see daily examples and learn what to check."
cluster: "Deep Dives"
topic: "Beginner"
date: "2026-07-16"
updated: "2027-01-02"
readingTime: "8 min read"
image: "/img/illustrations/articles/multimodal-ai-prism.webp"
keyword: "how does multimodal AI work"
keywords: "what is multimodal AI, multimodal AI, multimodal AI definition, what does multimodal mean in AI, multimodal AI examples, multimodal AI applications, is ChatGPT multimodal, generative AI vs multimodal AI, is it safe to upload photos to ChatGPT"
takeaways:
  - "Multimodal AI is AI that works with more than one type of information, such as text, photos, sound and video."
  - "It turns each type into lists of numbers. Then one system can use them together."
  - "You may already use it. ChatGPT, Gemini and Claude can all answer questions about a photo."
  - "AI can misread a photo. Check numbers, small text and how many things there are."
  - "Before you send a photo, hide names, addresses, faces and bank details."
faq:
  - q: "What is multimodal AI in simple words?"
    a: "It is AI that works with more than one type of information. For example, you send a photo and a question, and the AI uses both to answer."
  - q: "Is every AI that accepts photos multimodal?"
    a: "An app is multimodal if it uses the photo and your words together. An app that only copies the text out of a photo does less. It doesn't know what else is in the picture."
  - q: "Can multimodal AI understand a video?"
    a: "Partly. It usually looks at some pictures from the video, not at every moment. So it can miss something that happens quickly. Check the important part of the video yourself."
  - q: "Do I need to pay for multimodal AI?"
    a: "No. You can send photos on the free plans of ChatGPT, Gemini and Claude. Free plans have lower limits, so you may have to wait before you send more."
  - q: "Can AI tell who is in my photo?"
    a: "Don't use it for that. Claude refuses to name people in photos, and a guess about a stranger can hurt someone."
---

Multimodal AI is AI that works with more than one type of information, such as text, photos, sound and video. It turns each type into numbers, so one system can use them together.

You send ChatGPT a photo of your fridge and ask what to cook. It sees eggs, spinach and cheese, and it suggests an omelette. But how did it see the eggs?

This guide follows that photo from your phone to the answer. You don't need maths or code.

## What does multimodal mean in AI?

Multimodal means "more than one type of information". Text is one type. Photos, sound and video are other types.

An AI that reads only text is not multimodal. You have to describe your fridge to it in words. A multimodal AI can look at the photo and read your question at the same time.

The important word is "together". Your photo shows what food you have. Your question says what you want. The AI needs both to suggest a dinner.

## How does multimodal AI work?

Multimodal AI works in four steps. It cuts your photo and words into small pieces, turns them into numbers, connects them and writes an answer.

Here is our fridge example:

1. **It cuts everything into pieces.** Your photo becomes a grid of small squares. Your question becomes words and parts of words.
2. **It turns each piece into a list of numbers.** One list stands for a square with part of an egg. Another list stands for the word "cook".
3. **It connects the pieces.** The AI compares the squares with each other and with your question. The word "cook" makes the food more important than the fridge light.
4. **It writes the answer.** It builds the answer a few letters or one word at a time, as [every large language model](/learn/what-is-an-llm/) does.

So the AI doesn't see a photo as you do. You see eggs. The AI gets long lists of numbers.

### How big are the squares?

They are very small. Claude uses squares of [28 by 28 pixels](https://platform.claude.com/docs/en/build-with-claude/vision). Pixels are the tiny dots that make a picture. A photo of 1,000 by 1,000 pixels becomes 1,296 squares.

### How does AI know that a shape is an egg?

It learned from a huge number of photos that had words next to them. For example, one well-known AI from OpenAI learned from [400 million pictures with text](https://arxiv.org/abs/2103.00020) from the internet.

After many photos of eggs with the word "egg", the numbers for the picture and the word become similar. That is how the AI connects them. The part that learns this is called [a neural network](/learn/what-are-neural-networks/).

## How does AI understand voice and video?

AI cuts sound into very short pieces and turns each piece into numbers, as it does with a photo. For video, it usually takes some pictures from the video and adds the sound.

**Voice.** There are two ways to do it:

- **First turn the voice into text.** Then the AI reads the text. This works well for words, but the AI can't hear if you sound angry or happy.
- **Use the sound itself.** The AI can then also notice how you speak, or a noise behind you.

ChatGPT used the first way until 2024. OpenAI wrote that its main AI [couldn't notice the tone of your voice or the noise behind you](https://openai.com/index/hello-gpt-4o/). Then it trained one AI on text, pictures and sound together.

**Video.** Google's guide says that many Gemini models look at [one picture for each second](https://ai.google.dev/gemini-api/docs/video-understanding) of a video. If a ball crosses the line between two pictures, the AI may miss it.

## Is ChatGPT a multimodal AI?

Yes, ChatGPT is a multimodal AI. You can send it text, photos, voice and video files, and it can answer with text, voice or a picture. Gemini and Claude are multimodal too.

This is what the companies' help pages say on 2 January 2027:

| App | What you can send | What to know |
|---|---|---|
| ChatGPT | Text, photos, voice, video files | Photos work on [free and paid plans](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq). It may not look at the whole video. |
| Gemini | Text, photos, voice, sound files, video files | Without a paid plan, video can be [up to 5 minutes](https://support.google.com/gemini/answer/14903178?hl=en) and sound up to 10 minutes. |
| Claude | Text, photos, voice | [Voice works on all plans](https://support.claude.com/en/articles/11101966-use-voice-mode). Claude turns your speech into text first. |

These limits change often, so check the help page if you need an exact number. To learn more about the first app, read [how ChatGPT works](/learn/how-does-chatgpt-work/).

## What are examples of multimodal AI?

A common example of multimodal AI is a chatbot that answers a question about your photo. Here are five ways to use it in daily life:

- **Read a letter.** Take a photo of a letter in another language. Ask what it says and what you must do.
- **Fix a problem.** Send a photo of an error message on your screen. Ask what it means and what to try first.
- **Understand a chart.** Send the chart from a report. Ask for the main point in two sentences.
- **Cook dinner.** Send a photo of your fridge. Ask for three meals that take less than 30 minutes.
- **Practise a language.** Speak to the AI in Spanish. Ask it to correct your mistakes after each answer.

Companies use it too. For example, a repair worker can send a photo of a broken machine with a voice note. The AI can write the first version of the report, and the worker corrects it. You can find more ideas in our [guide to AI for everyday life](/use-ai/everyday/).

## What is the difference between generative AI and multimodal AI?

Generative AI makes new things, such as text or pictures. Multimodal AI works with more than one type of information. One word is about what the AI makes, and the other is about what it can work with.

Many apps are both. ChatGPT looks at your fridge photo, so it is multimodal. It writes a new recipe, so it is generative.

An AI can also be only one of them. An AI that reads text and writes text is generative, but not multimodal. Our guide explains [what generative AI is](/learn/what-is-generative-ai/) with more examples. If you want to make pictures, start with [how to create images with AI](/use-ai/create/).

## Why does AI misread photos?

AI misreads photos because it can answer from what it usually sees, not from what is in your photo. It can also lose small details when the app makes the photo smaller.

Researchers showed this with [changed pictures](https://arxiv.org/abs/2505.23941). They gave a dog a fifth leg and asked five AI models to count the legs. The models still said four, because dogs normally have four legs.

On all the changed pictures, the five models counted correctly only about 17% of the time. With the normal pictures, they got 100%.

Newer AI does better, but it still makes this mistake. The researchers say that Google's Gemini 3 Pro got [50.6%](https://vlmsarebiased.github.io/) on the same test.

OpenAI's help page also gives a [list of weak points](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq). ChatGPT may have problems with:

- how many things are in the photo
- small text
- photos that are turned or upside down
- the exact place of things, such as pieces on a chess board
- charts where the lines differ only by colour or style
- medical images, such as CT scans

Don't use ChatGPT to read a medical scan. Ask a doctor.

## How can you get a better answer from a photo?

Send a clear photo, ask what the AI sees first, and then ask your real question. This helps you find a mistake before it changes the answer.

1. **Take a clear photo.** Use good light and hold the phone straight.
2. **Show only the important part.** If you ask about one label, cut out the rest of the photo.
3. **Ask for a list first.** For example: "List everything you can see in this fridge. Write 'not sure' next to anything that isn't clear."
4. **Correct the list.** If the AI says milk and it is yoghurt, tell it.
5. **Ask your question.** For example: "Now suggest three dinners with only this food."

Then compare every number, name and date in the answer with the photo. Our guide shows [how to check an AI answer](/use-ai/how-to-check-ai-output/) in four steps. For questions with text only, use our [11 tips for better answers](/use-ai/better-answers-from-ai/).

## Is it safe to upload photos to ChatGPT?

It is fine for a photo with nothing private in it, such as food or a plant. Don't upload photos that show private information, because OpenAI may use your chats to train its AI.

On the Free, Plus and Pro plans, this training is [on by default](https://help.openai.com/en/articles/7730893-data-controls-faq). You can turn it off:

1. Open **Settings** in ChatGPT.
2. Choose **Data controls**.
3. Turn off **Improve the model for everyone**.

After that, OpenAI says it [won't use your new chats](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) for training. The photo still goes to OpenAI, so this setting doesn't make it private.

Gemini has its own rules. Google says that people [check some of the chats](https://support.google.com/gemini/answer/13594961?hl=en), and it asks you not to enter confidential information.

Before you send any photo, look for these things and hide them:

- passports, ID cards and bank cards
- names, addresses and phone numbers
- the faces of other people, above all children
- work papers and customer information
- passwords on a screen or on a note

## What should you try first?

Start with one photo that has nothing private in it, such as your fridge or a plant. Ask the AI to list what it sees. Then count the things yourself and compare.

In five minutes, you will know what the AI sees well and what it misses. You can find more simple AI guides at [Thinking Gravity](/).
