---
layout: ../../layouts/Article.astro
title: "What Is Fine Tuning? A Simple Guide With Examples"
seoTitle: "What Is Fine Tuning in AI? A Simple Guide With Examples"
short: "What is fine tuning?"
description: "What is fine tuning in AI? It is extra training that teaches a model to do one job your way. See simple examples, costs, limits and when you need it."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-08-15"
updated: "2027-01-02"
readingTime: "9 min read"
image: "/img/illustrations/articles/what-is-fine-tuning/what-is-fine-tuning-flower-shop-lesson.webp"
keyword: "what is fine tuning in AI"
keywords: "what is fine tuning, how does LLM fine tuning work, LLM fine tuning examples, what is LoRA fine tuning, when to use RAG vs fine tuning, fine tuning meaning, does ChatGPT allow fine tuning"
takeaways:
  - "Fine tuning in AI is extra training for a model that already has general skills. It uses examples of one job to teach the model how to do that job."
  - "It is good at teaching a habit, such as a tone, a format or a way to sort messages. It is a poor way to teach new facts."
  - "If AI needs your prices, rules or documents, let it look them up. This is called RAG."
  - "Most people don't need fine tuning. Try clear instructions first, then documents, then fine tuning."
  - "You can't fine tune the ChatGPT app. Companies usually fine tune open models, which anyone can download, or pay for a cloud service."
faq:
  - q: "What is fine tuning in simple terms?"
    a: "Fine tuning is extra training for an AI model that already works. You show it many examples of one job, and it learns to do that job in the same way."
  - q: "What is the difference between training and fine tuning?"
    a: "Training builds a model from the beginning with a huge amount of text. Fine tuning comes later. It uses a much smaller set of examples to teach the finished model one job."
  - q: "How many examples do you need for fine tuning?"
    a: "Google recommends starting with 100 examples for its Gemini models. Harder jobs can need thousands. Good examples matter more than a large number of weak ones."
  - q: "Is a custom GPT the same as fine tuning?"
    a: "No. A custom GPT uses your instructions and files, but the model inside stays the same. Fine tuning changes the model itself."
  - q: "Does fine tuning stop AI from making things up?"
    a: "No. A fine tuned model can still be wrong. One study found that teaching a model new facts this way can even make it invent more. Check important answers against a source."
---

Fine tuning in AI is extra training for a model that already has general skills. You show the model many examples of one job, and it learns to do that job in the same way.

Think of a new colleague in a flower shop. They already know how to read and write. You don't teach them English. You show them 200 good replies to customers, and they learn how your shop answers. Fine tuning does the same with AI.

This guide uses that flower shop from start to finish. You don't need code or maths.

## What is fine tuning in AI?

Fine tuning in AI means changing a trained model a little, so it does one job better. The **model** is the part of an AI tool that writes the answers. ChatGPT, Claude and Gemini all run on models.

A model first learns from a huge amount of text. That is called training, and it gives the model general skills. Training comes first in [how ChatGPT works](/learn/how-does-chatgpt-work/) too. Fine tuning comes after training and uses far fewer examples.

So the model keeps its general skills and learns a new habit.

## What is an example of fine tuning in AI?

One example of fine tuning is a flower shop that teaches AI to answer customers in its own style. The staff are warm and quick, and they always offer two choices. This shop is not real. We wrote both answers to show the difference.

A customer writes: "My roses arrived broken."

<div class="note-card is-ai">
<p class="note-card-title">Before fine tuning</p>
<p>We sincerely apologise for any inconvenience. Flowers can be damaged during delivery for several reasons. Please contact our customer service team with your order number for further assistance.</p>
</div>

<div class="note-card is-ai">
<p class="note-card-title">After fine tuning</p>
<p>Oh no, I'm so sorry about your roses! Please send us one photo today. Would you like new roses tomorrow, or your money back? You choose.</p>
</div>

The first answer is polite, but it could come from any company. The second one sounds like the shop. Nobody had to explain the style in the question, because the model learned it from examples.

### Real examples of fine tuned AI

- **ChatGPT.** The first ChatGPT was itself fine tuned. [OpenAI started with a GPT-3.5 model](https://openai.com/index/chatgpt/). People wrote example conversations and ranked its answers, and the model learned from them.
- **Customer service.** SK Telecom, a phone company in South Korea, worked with OpenAI to fine tune GPT-4 for its customer service. [OpenAI says](https://openai.com/index/introducing-improvements-to-the-fine-tuning-api-and-expanding-our-custom-models-program/) the satisfaction score rose from 3.6 to 4.5 out of 5.
- **Medical images.** Stanford researchers [fine tuned an image model](https://hai.stanford.edu/ai-definitions/what-is-fine-tuning) to make artificial chest X-rays for research.

The SK Telecom numbers are not from an independent test. OpenAI shared them, and OpenAI also sold the service.

## How does LLM fine tuning work?

LLM fine tuning takes 5 steps. An LLM is a [large language model](/learn/what-is-an-llm/), the kind of AI model behind ChatGPT.

1. **Choose a trained model.** The shop starts with a model that already writes well.
2. **Collect good examples.** The shop takes 200 real customer messages and the best reply to each one. It removes names, addresses and other private details.
3. **Train the model on them.** The model writes its own reply, and the computer compares it with the shop's reply. Then it changes the settings inside the model a little, so the next reply is closer. This happens again and again.
4. **Test it with new messages.** The shop uses messages that were not in the examples. This shows if the model learned the habit or only remembered the answers.
5. **Use it and keep checking.** If the shop changes its style, it needs new examples and another round of training.

Here is what the examples look like:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Customer message</th><th>Good reply from the shop</th></tr>
  </thead>
  <tbody>
    <tr><td>Can I change the delivery day?</td><td>Of course! Is Thursday or Friday better for you?</td></tr>
    <tr><td>The card had the wrong name on it.</td><td>I'm so sorry about that! Shall we send a new card, or take the price of the card off your order?</td></tr>
    <tr><td>Do you have flowers without a strong smell?</td><td>Yes, we do! Would you like tulips or hydrangeas?</td></tr>
  </tbody>
</table>
</div>

Look at the pattern. Each reply is short and warm, and each one gives two choices. The model learns this pattern. If half of the examples were cold and long, it would learn that too.

## Can fine tuning teach AI new facts?

Not well. Fine tuning is good at teaching AI how to answer. It is a poor way to teach it what is true.

[A 2024 study](https://arxiv.org/abs/2405.05904) by researchers at Technion and Google tested this. The models learned the new facts slowly. After the models learned those facts, they made things up more often. Not everyone agrees. [Unsloth](https://unsloth.ai/docs/get-started/fine-tuning-for-beginners/faq-+-is-fine-tuning-right-for-me), a company that makes fine tuning tools, says that fine tuning can teach new facts.

There is also a simple problem with facts. They change. If the shop trains its model on last year's prices, the model may give last year's prices. To fix one price, the shop would have to train the model again.

## When should you use RAG vs fine tuning?

Use RAG when AI needs your facts. Use fine tuning when AI needs to learn your way of working. RAG is short for retrieval-augmented generation. It means that AI looks for the answer in your documents before it writes.

Often you need neither. Start with the first row of this table and move down only if it isn't enough.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Your problem</th><th>What to use</th><th>In the flower shop</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">The answer is too long, too cold or too general</th><td>Better instructions</td><td>"Answer in 3 short sentences and offer two choices."</td></tr>
    <tr><th scope="row">AI doesn't know your facts</th><td>RAG, so AI can read your documents</td><td>AI opens today's price list before it answers.</td></tr>
    <tr><th scope="row">You repeat one job thousands of times, and instructions alone don't work well enough</th><td>Fine tuning</td><td>The model learns from 200 good replies.</td></tr>
  </tbody>
</table>
</div>

You can also use them together. A fine tuned model can write in the shop's style, and RAG can give it today's prices. Our guide explains [how RAG works](/learn/retrieval-augmented-generation/).

## What is LoRA fine tuning?

LoRA is a cheaper way to fine tune an AI model. It leaves the original model as it is and trains a small extra part that works with it. The name is short for low-rank adaptation.

Imagine a printed cookbook. You don't print the whole book again to change a few recipes. You add notes to the pages. The book stays the same, and the notes change what you cook.

The saving can be very large. In [the paper that introduced LoRA](https://arxiv.org/abs/2106.09685), the researchers used it with GPT-3. That model has 175 billion settings inside. With LoRA, the number of settings to train was 10,000 times smaller.

You don't need to understand the maths to use this idea. If a service offers "LoRA fine tuning", it means the smaller and cheaper kind.

## Does ChatGPT allow fine tuning?

No, you can't fine tune the ChatGPT app. You can give it custom instructions or build a custom GPT, but the model inside stays the same.

Developers could fine tune some OpenAI models in the past. OpenAI [closed that service](https://developers.openai.com/api/docs/deprecations) on 15 December 2026. This is what the main companies offered when we checked on 2 January 2027:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Models</th><th>Can you fine tune them?</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">OpenAI, the maker of ChatGPT</th><td>Not by yourself. The service for developers closed in December 2026.</td></tr>
    <tr><th scope="row">Gemini</th><td>Not in Google AI Studio or the Gemini API. <a href="https://ai.google.dev/gemini-api/docs/model-tuning">Google offers it</a> on its platform for companies.</td></tr>
    <tr><th scope="row">Claude</th><td><a href="https://platform.claude.com/docs/en/about-claude/glossary">Not in the Claude API</a> at the moment.</td></tr>
    <tr><th scope="row">Open models, such as Llama and Qwen</th><td>Yes. You can download them, or use a service that trains them for you.</td></tr>
  </tbody>
</table>
</div>

An open model is one that you can download and change. The rules are different for each one, so read [what open source AI means](/learn/what-open-source-ai-means/) before you choose.

## How much does AI fine tuning cost?

A small job can cost only a few dollars to train. On 2 January 2027, [Together AI](https://www.together.ai/pricing) listed LoRA fine tuning for a small Qwen model at $0.34 per million tokens, with a minimum charge of $4. A token is a small piece of text, often part of a word.

Here is our own estimate for the flower shop. It has 200 examples, and each one is about 200 tokens long. The model reads all of them 3 times. That makes 120,000 tokens, which costs about 4 cents. So the shop would pay the $4 minimum.

But training is only one part of the cost. The shop also pays for:

- **Time.** Someone has to choose and correct 200 good replies.
- **Testing.** Someone has to read the new answers and find the mistakes.
- **Running the model.** The shop pays to use its model after the training too.
- **Doing it again.** A new style or a new model means another round.

## What can go wrong with fine tuning?

Fine tuning has four main risks. The model can copy mistakes, get worse at other jobs, show private details or still be wrong.

- **It copies your mistakes.** If your examples have errors, the model learns the errors.
- **It can get worse at other jobs.** The model learns something new and loses some of what it knew before. Researchers call this [catastrophic forgetting](https://arxiv.org/abs/2308.08747).
- **It can repeat private details.** Remove names, phone numbers and health information from your examples before you start.
- **It can still sound sure and be wrong.** Keep a person in the process, and [check what AI gives you](/use-ai/how-to-check-ai-output/).

## Do you need fine tuning?

No, not if you use AI for your own emails, ideas or study. Clear instructions and a good example in your message are usually enough.

Fine tuning starts to make sense when all three of these are true:

1. You do the same job many times a day.
2. You tried clear instructions, and the answers are still not reliable.
3. You have at least 100 good examples of the job.

Not there yet? Take one task and write 3 examples of a perfect answer. Put them in your message to ChatGPT, Claude or Gemini and ask for a fourth one in the same style. It's free to try, and it shows you if examples help with your task. Our [11 tips for better answers](/use-ai/better-answers-from-ai/) can help with the message.

You can find a good task in our guide to [using AI at work](/use-ai/work/), or learn more simple AI topics at [Thinking Gravity](/).
