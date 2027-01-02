---
layout: ../../layouts/Article.astro
title: "What Is Machine Learning? How Training and Inference Work"
short: "What is machine learning"
description: "Machine learning is software that learns from examples. See how training, inference and generalization work, with one pear, real examples and no code."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-07-31"
updated: "2026-12-28"
readingTime: "9 min read"
image: "/img/illustrations/articles/what-is-machine-learning-sorting-pears.webp"
keyword: "what is machine learning"
keywords: "what is machine learning, how does machine learning work, training vs inference, generalization in machine learning, machine learning vs AI, overfitting, types of machine learning, machine learning examples"
takeaways:
  - "Machine learning is one way to build AI. The software learns from examples, not from written rules."
  - "Training is when the model learns. Inference is when you use it."
  - "A model doesn't learn while it answers you. Later training is a separate step."
  - "Generalization means that the model also works on things it has never seen."
  - "Before you trust a model, ask what its examples left out."
faq:
  - q: "Who invented machine learning?"
    a: "No single person invented machine learning. Arthur Samuel, who worked at IBM, made the name popular in 1959. He wrote about a computer program that got better at checkers by playing the game."
  - q: "Can you learn machine learning without coding?"
    a: "Yes, you can learn the ideas without coding. With Teachable Machine, a free Google tool, you can train a small model in your browser with your own photos. You need code later if you want to build bigger models for work."
  - q: "How much data does machine learning need?"
    a: "It depends on the job. A simple model for one small task may need hundreds or thousands of examples, and a large chatbot needs a huge amount of text. Good examples that look like real life matter as much as the number."
  - q: "What takes more computing power, training or inference?"
    a: "Training a large model takes much more computing power than answering one question. But training ends, and inference happens every time somebody uses the model. With millions of users, inference can cost more in total."
  - q: "Is generative AI the same as machine learning?"
    a: "No, generative AI is one part of machine learning. It makes new things, like texts and pictures. Many other machine learning tools only sort or predict, like a spam filter or a map app."
---
Machine learning is a way to build software that learns from examples, instead of following rules that a person wrote. It’s behind spam filters, movie tips and chatbots like ChatGPT.

This guide follows one pear. You stand in a store and wonder if it’s ripe. Could an app tell you from a photo?

It’s an example, but [researchers](https://arxiv.org/abs/2604.22788) work on the same question with avocados and mangoes. We’ll teach the app, use it, and then try to fool it. These steps have names: training, inference and generalization.

## What is the difference between AI and machine learning?

AI is the big group, and machine learning is one way to build it. Deep learning is one kind of machine learning.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Word</th><th>In simple words</th><th>Example</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Artificial intelligence</th><td>Software that does things people normally need their mind for</td><td>A chess program with written rules</td></tr>
    <tr><th scope="row">Machine learning</th><td>AI that learns from examples</td><td>A spam filter</td></tr>
    <tr><th scope="row">Deep learning</th><td>Machine learning with many layers</td><td>Face unlock</td></tr>
  </tbody>
</table>
</div>

These layers are part of a [neural network](/learn/what-are-neural-networks/). That’s a model made of layers, and each layer passes what it found to the next one. For the biggest word in the table, read our [beginner’s guide to AI](/learn/what-is-artificial-intelligence/).

### Is ChatGPT AI or machine learning?

ChatGPT is both. It’s an AI app, and the model inside it was built with machine learning. This kind of model is called a [large language model](/learn/what-is-an-llm/).

## What are examples of machine learning in real life?

You probably use machine learning every day, for example in spam filters, movie tips, bank alerts, map apps, voice typing and chatbots. Each one learned from the past to guess something new:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Example</th><th>It learned from</th><th>Now it guesses</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Spam filter</th><td>Emails that people marked as spam</td><td>If this new email is spam</td></tr>
    <tr><th scope="row">Movie tips</th><td>What many people watched</td><td>What you may like tonight</td></tr>
    <tr><th scope="row">Bank alert</th><td>Past payments, real and fake</td><td>If this payment is strange</td></tr>
    <tr><th scope="row">Map app</th><td>Many past trips</td><td>When you'll arrive</td></tr>
    <tr><th scope="row">Voice typing</th><td>Recordings with the written words</td><td>What you just said</td></tr>
    <tr><th scope="row">Chatbot</th><td>A huge amount of text</td><td>Which words make a good answer</td></tr>
  </tbody>
</table>
</div>

## How does machine learning work?

Machine learning works by finding a pattern that connects many examples with their answers.

Without it, you’d have to write the rule yourself, like “A ripe pear is yellow.” But how yellow? And what about bad light, brown spots or a red pear? With machine learning, nobody writes the rule. You show the computer a lot of pears, and it searches for what the ripe ones have in common.

Here’s the whole process in one picture:

<figure class="chart">
  <img src="/img/illustrations/charts/training-and-inference-pears.svg" alt="Three steps with pears. Training: the app sees yellow pears with the answer ripe and green pears with the answer not ripe. Inference: it sees a new yellow pear and says ripe, which is right. Generalization: it sees a green Anjou pear that is ripe, but says not ripe, which is wrong" width="680" height="400" loading="eager">
  <figcaption>The app learned that yellow means ripe. That works for one kind of pear, but not for all of them.</figcaption>
</figure>

## What is training in machine learning?

Training is the step where a model learns from examples. It guesses, sees the right answer and changes a little, many times.

For the pear app, it looks like this:

1. **People collect photos.** Each photo gets the right answer, “ripe” or “not ripe”. This answer is called a label.
2. **The model guesses.** At first, it’s no better than tossing a coin.
3. **It compares.** The label shows if the guess was wrong, and by how much.
4. **It adjusts.** The model changes its internal settings a little, so the next guess is a bit better. These settings are called weights.
5. **It repeats.** After many rounds, most guesses are right.

The photos are the training data. Nobody told the model what “ripe” means. It found something in the photos that fits the labels. In our case, that’s probably the color yellow. Remember this, because it causes trouble later.

### What is the difference between an algorithm and a model?

An algorithm is the method for learning, and a model is the result. Think of the algorithm as the way you study, and the model as what you know afterwards.

### Why does training data matter so much?

Training data matters because a model repeats what’s in its examples, even the unfair parts. Wrong labels, bad photos and missing groups all end up in its answers.

One famous case is a test tool from Amazon that rated people who applied for jobs. In 2018, Reuters [reported](https://www.cnbc.com/2018/10/10/amazon-scraps-a-secret-ai-recruiting-tool-that-showed-bias-against-women.html) that Amazon had stopped it. The tool had learned from ten years of resumes, mostly from men, so it gave lower scores to resumes with the word “women’s”. This is called bias.

## What is inference in machine learning?

Inference is the step where you use the finished model. You give it something new, and it gives you an answer.

You take a photo of your pear, and the app says “ripe, 90%”. It doesn’t look for your pear in its old photos. It uses what it learned.

The 90% is called a confidence score. It shows how sure the model is, but a sure model can still be wrong.

<div class="table-scroll">
<table>
  <thead>
    <tr><th></th><th>Training</th><th>Inference</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">What happens</th><td>The model learns</td><td>The model answers</td></tr>
    <tr><th scope="row">With the pear</th><td>Thousands of photos with labels</td><td>One photo without a label</td></tr>
    <tr><th scope="row">When</th><td>Before you get the app, and again for updates</td><td>Every time you use it</td></tr>
    <tr><th scope="row">Does the model change?</th><td>Yes</td><td>Usually not</td></tr>
    <tr><th scope="row">Like at school</th><td>Studying</td><td>Taking the exam</td></tr>
  </tbody>
</table>
</div>

### Does ChatGPT learn from your conversations?

ChatGPT’s model doesn’t learn while you chat. When it answers you, that’s inference.

But your chats can be used later. OpenAI says that it [may train its models](https://help.openai.com/en-us/articles/5722486-how-your-data-is-used-to-improve-model-performance) with chats from Free, Plus and Pro users. You can turn this off in the data controls. ChatGPT can also save notes about you, but that’s a notebook next to the model, not new training.

## What is generalization in machine learning?

Generalization means that a model also works on examples it has never seen. It’s the real goal, because nobody needs an app that only knows old photos.

Let’s try to fool the pear app. All of its training photos showed Bartlett pears, which turn from green to yellow when they ripen. Now you show it a ripe green Anjou pear. According to [USA Pears](https://www.usapears.org/pear-faq/), this kind doesn’t change its color much. It’s sweet, soft and still green.

The app says “not ripe”. It’s wrong, and it may even be very sure.

The app didn’t break. It learned a rule that was true for its examples and false for the rest of the store.

### What is overfitting?

Overfitting means that a model learns its examples too closely, so it does badly on new ones. It’s like a student who learns last year’s exam answers by heart.

Imagine that three ripe pears in the photos had a blue sticker. An overfitted model may learn “blue sticker means ripe”. The opposite problem is underfitting. Then the model is too simple and misses even the clear pattern.

### How do people test a model?

People test a model with examples that they kept away from it during training. This is called test data.

The test only helps if it looks like real life. If the test photos show only Bartlett pears too, our app gets a great score, and nobody notices the problem.

This happens outside the kitchen as well. In [a study from 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764), researchers trained models to find pneumonia in chest X-rays from different hospitals. In three of five comparisons, the models did worse on X-rays from other hospitals. A model could also tell which hospital a picture came from, almost every time. **So it may have used the hospital as a clue, not only the lungs.**

## What are the main types of machine learning?

The main types of machine learning are supervised, unsupervised, self-supervised and reinforcement learning. They differ in what the model gets to learn from.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Type</th><th>What it learns from</th><th>With pears</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Supervised</th><td>Examples with the right answer</td><td>Photos with "ripe" or "not ripe"</td></tr>
    <tr><th scope="row">Unsupervised</th><td>Examples without answers</td><td>It puts pears that look alike into groups</td></tr>
    <tr><th scope="row">Self-supervised</th><td>Examples that hide a part of themselves</td><td>It guesses the hidden half of a pear photo</td></tr>
    <tr><th scope="row">Reinforcement</th><td>Trying, with points for good results</td><td>A robot hand gets a point for every pear it picks up without a bruise</td></tr>
  </tbody>
</table>
</div>

Chatbots learn much of what they know through self-supervised learning. The model guesses the next piece of a sentence, and the real sentence shows if it was right.

## Is machine learning always accurate?

No, machine learning isn’t always accurate, because every answer is a guess based on examples. You can test a tool yourself, and you don’t need code for it.

This is my manual check when a tool says that it learned from data:

1. **I start with a normal case.** If it fails here, I stop.
2. **I look for its Anjou pear.** I give it something that was probably missing from its examples, like an old photo or a rare name.
3. **I change one small thing.** Different light or one other word shouldn’t turn the answer around.
4. **I come back later.** The world changes, and an old model may not. This is called data drift.

For chatbots and texts, use our guide to [checking AI output](/use-ai/how-to-check-ai-output/).

### When don’t you need machine learning?

You don’t need machine learning when a simple rule does the job. A reminder at 7 o’clock or a sum in a spreadsheet works better without it. It’s also a bad choice when you have few examples and a mistake would really hurt someone.

If you want to learn more, let AI [explain a topic step by step](/use-ai/learn/), or train a small model yourself with Google’s free [Teachable Machine](https://teachablemachine.withgoogle.com/).

And your pear? Press gently near the stem. If it gives a little, it’s ripe. You don’t need an app for that.

I’m Parsa Abbasi, an AI builder who focuses on SEO and marketing, and I work with AI every day.
