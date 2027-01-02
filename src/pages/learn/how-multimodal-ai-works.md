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
    a: "An app is multimodal if it uses the photo and your words together. Some apps only copy the text out of a photo. They can't tell you if the photo shows a dog or a car."
  - q: "Can multimodal AI understand a video?"
    a: "Partly. It usually looks at some pictures from the video, not at every moment. So it can miss something that happens quickly, such as a goal. Write down the minute the AI mentions, and watch that minute yourself."
  - q: "Do I need to pay for multimodal AI?"
    a: "No. You can send photos on the free plans of ChatGPT, Gemini and Claude. Free plans have lower limits, so you may have to wait before you send more."
  - q: "Can AI tell who is in my photo?"
    a: "Don't use it for that. Claude refuses to name people in photos, and a guess about a stranger can hurt someone."
---

Multimodal AI is AI that works with more than one type of information, such as text, photos, sound and video. It turns text, photos and sound into numbers, so one system can compare them and use them together.

You send ChatGPT a photo of your fridge and ask what to cook. It sees eggs, spinach and cheese, and it suggests an omelette. But how did it see the eggs?

This guide follows that photo from your phone to the answer. You don't need maths or code.

## What does multimodal mean in AI?

In AI, multimodal means that one system can work with two or more types of information. Text, photos, sound and video are four different types.

An AI that reads only text is not multimodal. You have to describe your fridge to it in words. A multimodal AI can look at the photo and read your question at the same time.

The important word is "together". Your photo shows what food you have. Your question says what you want. The AI needs both to suggest a dinner.

## How does multimodal AI work?

Multimodal AI works in four steps. It cuts your photo and words into small pieces, turns them into numbers, connects them and writes an answer.

Here is our fridge example:

1. **It cuts your photo and your question into pieces.** The photo becomes a grid of small squares. The question becomes words and parts of words.
2. **It turns each piece into a list of numbers.** One list stands for a square with part of an egg. Another list stands for the word "cook".
3. **It connects the pieces.** The AI compares the squares with each other and with your question. The word "cook" makes the food more important than the fridge light.
4. **It writes the answer.** It builds the answer a few letters or one word at a time, as [the AI behind ChatGPT](/learn/what-is-an-llm/) does.

So the AI doesn't see a photo as you do. You see eggs. The AI gets long lists of numbers.

### How big are the squares?

They are very small. Claude uses squares of [28 by 28 pixels](https://platform.claude.com/docs/en/build-with-claude/vision). Pixels are the tiny dots that make a picture. A photo of 1,000 by 1,000 pixels becomes 1,296 squares.

### How does AI know that a shape is an egg?

It learned from a huge number of photos that had words next to them. For example, an AI from OpenAI called CLIP learned from [400 million pictures with text](https://arxiv.org/abs/2103.00020) from the internet.

After many photos of eggs with the word "egg", the numbers for the picture and the word become similar. That is how the AI connects them. The part that learns this is called [a neural network](/learn/what-are-neural-networks/).

## How does AI understand voice and video?

AI cuts sound into very short pieces and turns each piece into numbers, as it does with a photo. For video, it uses still pictures from the video together with the sound.

### How does AI understand your voice?

AI understands your voice in one of two ways:

- **It turns your voice into text first.** Then the AI reads the text. It gets your words, but it can't hear if you sound angry or happy.
- **It uses the sound itself.** The AI can then also notice how you speak, or a dog that barks behind you.

ChatGPT used the first way until 2024. OpenAI wrote that its main AI [couldn't notice the tone of your voice or the noise behind you](https://openai.com/index/hello-gpt-4o/). Then it trained one AI on text, pictures and sound together.

### How does AI understand a video?

AI looks at pictures from the video, one after another, and uses the sound too. Google's guide says that many Gemini models look at [one picture for each second](https://ai.google.dev/gemini-api/docs/video-understanding) of a video. If a ball crosses the line between two pictures, the AI may miss it.

## Is ChatGPT a multimodal AI?

Yes, ChatGPT is a multimodal AI. You can send it text, photos, voice and video files, and it can answer with text, voice or a picture. Gemini and Claude are multimodal too.

This is what the companies' help pages say on 2 January 2027:

| App | What you can send | What to know |
|---|---|---|
| ChatGPT | Text, photos, voice, video files | Photos work on [free and paid plans](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq). ChatGPT may analyse only part of a video. |
| Gemini | Text, photos, voice, sound files, video files | Without a paid plan, video can be [up to 5 minutes](https://support.google.com/gemini/answer/14903178?hl=en) and sound up to 10 minutes. |
| Claude | Text, photos, voice | [Voice works on all plans](https://support.claude.com/en/articles/11101966-use-voice-mode). Claude turns your speech into text first. |

These limits change often, so check the help page if you need an exact number. To learn more about the first app, read [how ChatGPT works](/learn/how-does-chatgpt-work/).

## What are examples of multimodal AI?

A common example of multimodal AI is ChatGPT when it answers a question about your photo. Here are five ways to use ChatGPT, Gemini or Claude in daily life:

- **Read a letter.** Take a photo of a letter in another language. Ask what it says and what you must do.
- **Fix a problem.** Send a photo of an error message on your screen. Ask what it means and what to try first.
- **Understand a chart.** Send the chart from a report. Ask for the main point in two sentences.
- **Cook dinner.** Send a photo of your fridge. Ask for three meals that take less than 30 minutes.
- **Practise a language.** Speak to the AI in Spanish. Ask it to correct your mistakes after each answer.

Companies use it too. For example, a repair worker can send a photo of a broken machine with a voice note. The AI can write the first version of the report, and the worker corrects it.

Our [guide to AI for everyday life](/use-ai/everyday/) has more examples for your home, your meals and your trips.

## What is the difference between generative AI and multimodal AI?

Generative AI makes something new, such as a recipe or a picture. Multimodal AI works with more than one type of information, such as a photo and a question.

Many apps are both. ChatGPT looks at your fridge photo, so it is multimodal. It writes a new recipe, so it is generative.

An AI can also be only one of them:

- **Only generative:** an AI that reads text and writes text.
- **Only multimodal:** a search tool that finds your photos when you type "beach". It connects words and photos, but it makes nothing new.

Our guide explains [what generative AI is](/learn/what-is-generative-ai/) with more examples. If you want to make pictures, start with [how to create images with AI](/use-ai/create/).

## Why does AI misread photos?

AI misreads photos because it can answer from what it usually sees, not from what is in your photo. It can also lose small details when the app makes the photo smaller.

A [study from 2025](https://arxiv.org/abs/2505.23941) shows this. The researchers edited a picture of a dog and added a fifth leg. Then they asked five AI models to count the legs. Most of the time, the models still said four, because dogs normally have four legs.

The study also used edited logos, flags and chess boards. The five models counted correctly only about 17% of the time. On the pictures without edits, they got 100%.

Newer AI does better, but it still makes this mistake. The researchers say that Google's Gemini 3 Pro got [50.6%](https://vlmsarebiased.github.io/) on the same test.

OpenAI's help page also gives a [list of weak points](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq). ChatGPT may have problems with:

- how many things are in the photo
- small text
- photos that are turned or upside down
- the exact place of things, such as pieces on a chess board
- charts where the lines differ only by colour or style
- medical images, such as CT scans

Don't use ChatGPT to read a medical scan. Ask a doctor.

## How do you ask AI about a photo?

To ask AI about a photo, send a clear picture, ask for a list of what it sees, and then ask your real question. The list shows you a mistake before it changes the answer.

1. **Take a clear photo.** Use good light and hold the phone straight.
2. **Show only the important part.** If you ask about one label, cut out the rest of the photo.
3. **Ask for a list first.** For example: "List everything you can see in this fridge. Write 'not sure' next to anything that isn't clear."
4. **Correct the list.** If the AI says milk and it is yoghurt, tell it.
5. **Ask your question.** For example: "Now suggest three dinners with only this food."

Then compare every number, name and date in the answer with the photo. Our guide shows [how to check an AI answer](/use-ai/how-to-check-ai-output/) in four steps. For questions with text only, use our [11 tips for better answers](/use-ai/better-answers-from-ai/).

## Is it safe to upload photos to ChatGPT or Gemini?

A photo of food or a plant is a low risk, because it shows nothing private. Don't upload a photo that shows your bank card, ID or address. OpenAI may use your chats to train its AI.

On the Free, Plus and Pro plans, this training is [on by default](https://help.openai.com/en/articles/7730893-data-controls-faq). You can turn it off:

1. Open **Settings** in ChatGPT.
2. Choose **Data controls**.
3. Turn off **Improve the model for everyone**.

After that, OpenAI says it [won't use your new chats](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) for training. But if you press thumbs up or down on an answer, that chat may still be used.

This setting doesn't make a photo private, because the photo still goes to OpenAI.

Google has different privacy rules for Gemini. It says that people [check some of the chats](https://support.google.com/gemini/answer/13594961?hl=en), and it asks you not to enter confidential information.

Before you send any photo, look for these things and hide them:

- passports, ID cards and bank cards
- names, addresses and phone numbers
- the faces of other people, above all children
- work papers and customer information
- passwords on a screen or on a note

## How can you try multimodal AI now?

To try multimodal AI for free, open ChatGPT, Gemini or Claude and send a photo of your fridge. Ask: "List everything you can see in this photo." Then compare the list with your fridge.

You will see which things the AI found, which it missed and which it got wrong. You can find more simple AI guides at [Thinking Gravity](/).
