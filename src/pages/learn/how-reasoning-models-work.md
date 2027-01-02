---
layout: ../../layouts/Article.astro
title: "How Reasoning Models Work and Why They Matter"
seoTitle: "How Do Reasoning Models Work and When to Use Them?"
short: "How reasoning models work"
description: "A reasoning model works through a problem in steps before it answers. See one example, when thinking is worth the wait and when it isn't."
cluster: "Deep Dives"
topic: "Beginner"
date: "2026-07-25"
updated: "2027-01-02"
readingTime: "8 min read"
image: "/img/illustrations/articles/how-reasoning-models-work-chess-paths.webp"
keyword: "how do reasoning models work"
keywords: "what is a reasoning model, reasoning models, AI reasoning models, AI reasoning model, reasoning model vs LLM, ChatGPT thinking, ChatGPT thinking vs instant, is ChatGPT a reasoning model, why does ChatGPT think for so long"
takeaways:
  - "A reasoning model is an AI that works through a problem in steps before it gives you the answer."
  - "In ChatGPT, Claude and Gemini, this is called thinking."
  - "Use it when one step depends on another, such as maths, code or a plan with many rules."
  - "Don't use it for a short email, a simple fact or a small text change. You will only wait longer."
  - "A long answer can still be wrong. Check the result, not the number of steps."
faq:
  - q: "What is a reasoning model in simple words?"
    a: "It is an AI that makes notes before it answers. It tries a solution, looks for mistakes and then writes the final answer."
  - q: "What are examples of reasoning models?"
    a: "OpenAI's o1 and DeepSeek R1 were two early examples. Today, ChatGPT, Claude and Gemini have a thinking setting, so you don't need a separate app."
  - q: "Are reasoning models always better?"
    a: "No. They are better at problems with several steps, such as maths. For an email or a simple fact, a quick answer is usually enough."
  - q: "How do I turn off thinking in ChatGPT?"
    a: "On a paid plan, open the model menu and choose Instant. On the Free and Go plans, thinking works for one message at a time, so don't select Think."
  - q: "Should I write \"think step by step\" in my question?"
    a: "Not with a reasoning model. OpenAI says it may not help, because the model already does this. Write your goal and your rules instead."
---

A reasoning model is an AI that works through a problem in steps before it gives you the answer. In ChatGPT, you see this when the app says that it is thinking.

You ask a question, and then you wait for twenty seconds. What is the AI doing? And will the answer be better than a quick one?

So how do reasoning models work? This guide shows each step with one example, a busy afternoon with four stops. Then you get a table that tells you when to wait and when to choose the quick answer.

## What is a reasoning model?

A reasoning model is an AI that learned to write down its steps before it answers. It is a type of large language model, or LLM. That is [the AI that writes the text](/learn/what-is-an-llm/) in apps such as ChatGPT.

Think of two students in a maths exam. One writes the first answer that comes to mind. The other uses a piece of paper, finds a mistake and corrects it. A reasoning model works like the second student.

Apps usually show you only a short summary of these steps, not all of them.

## How do reasoning models work?

Reasoning models work in four steps. They read your rules, try a solution, look for mistakes and then write the answer.

Here is an example that we made up. It is 2:00 pm, and you ask:

> I need to go to the post office (closes at 2:45), the bank (closes at 3:30), the school (at 4:00) and the shop for milk. Each place takes 20 minutes. Each trip takes 10 minutes. The milk can be out of the fridge for 30 minutes at most. What is the best order?

1. **It finds the rules.** The post office closes first. The school has a fixed time. The milk must come last.
2. **It tries an order.** For example, it starts with the bank. You finish there at 2:30 and reach the post office at 2:40.
3. **It looks for mistakes.** You need 20 minutes in the post office, but it closes in 5. So this order fails, and the AI tries again.
4. **It writes the answer.** Post office, bank, school, shop. Every rule works.

The AI writes these steps as text, word by word. Before each new word, it reads everything that it has already written. So it can read its own first try, see the mistake and correct it.

### How did AI learn to do this?

It practised on problems where a computer can check the answer, such as maths and code. When the answer was correct, the computer gave the AI a point. So the AI learned to use the steps that earned points.

OpenAI says that its first reasoning model, o1, learned in this way to [find and correct its mistakes](https://openai.com/index/learning-to-reason-with-llms/).

## What is the difference between a reasoning model and a normal LLM?

A normal LLM starts to write the answer immediately. A reasoning model writes its steps first. Both are LLMs, because both write text word by word.

Here is how the two could answer the question about your afternoon:

| | Normal LLM, quick answer | Reasoning model, with thinking |
|---|---|---|
| Order | Shop, post office, bank, school | Post office, bank, school, shop |
| Result | The post office closes too early, and the milk is in your bag for too long | Every rule works |
| Waiting time | Shorter | Longer |
| Good for | Simple questions | Problems with several rules |

A quick answer can also be right. But with more rules, it is easier to miss one.

## Why do reasoning models matter?

Reasoning models matter because they can solve problems that quick models often get wrong. The clearest results are in maths and code.

OpenAI showed this in September 2024 with AIME, a hard maths exam for school students in the United States. Its older model, GPT-4o, solved [12% of the problems](https://openai.com/index/learning-to-reason-with-llms/). Its first reasoning model, o1, solved 74%.

This was the company's own test, and both models are now old. But it shows how much the steps can help with maths. Our guide explains [what an AI test score can and can't tell you](/learn/how-ai-models-are-evaluated/).

Reasoning also helps AI finish a task with many actions. For example, to book a trip, it must find a flight, check your dates and then choose a hotel. AI that does this is called [an AI agent](/learn/how-ai-agents-work/).

## Is ChatGPT a reasoning model?

ChatGPT is an app, not a model. But it has models that can reason, and you can ask it to think longer. Claude and Gemini can do this too.

This is what the companies' help pages said on 2 January 2027:

| App | How to get more thinking |
|---|---|
| ChatGPT, Free and Go plans | On the web, select [Think](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt). On a phone, open the + menu and choose Think harder. It works for one message. |
| ChatGPT, Plus plan | Open the model menu. Instant is quick. Medium and High think longer. |
| Claude | Click the model name and turn on [Thinking](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings). |
| Gemini | On a paid plan, choose a model and then a [thinking level](https://support.google.com/googleone/answer/18648722?hl=en): Low, Medium or High. On the free plan, Gemini chooses for you. |

These names can change with a new version. If your screen looks different, open the help page that is linked in the table.

## When should you use ChatGPT thinking or Instant?

Use thinking when one step depends on another. Use Instant when the task has only one step, such as a short email.

| Your task | Wait for thinking? |
|---|---|
| Plan a trip with a budget, dates and three people | Yes |
| Compare two job offers with different pay and hours | Yes |
| Solve a maths problem or fix code | Yes |
| Find a mistake in a long plan | Yes |
| Write a short email | No |
| Make a paragraph shorter | No |
| Get ten ideas for a birthday party | No |
| Ask what a word means | No |

If you aren't sure, start with the quick answer. If it breaks one of your rules, ask again with thinking.

This advice fits the research. A 2024 study compared the results of [more than 100 papers](https://arxiv.org/abs/2409.12183) in which AI wrote its steps before the answer. The steps helped a lot with maths and logic. With other types of tasks, the answers were only a little better.

## Why does ChatGPT think for so long?

ChatGPT thinks for so long because it writes many steps before the answer. You may see ten lines, while the AI has written several pages of notes.

Sometimes it also does too much work. Researchers asked QwQ, a reasoning model from 2024, "What is the answer of 2 plus 3?". It solved the problem [13 times](https://arxiv.org/html/2412.21187v2) in one answer.

Do one of these things to wait less:

- Choose Instant or a lower thinking level.
- Ask one question at a time.
- Say how long the answer should be, such as "three sentences".

More thinking can also use up your limit faster. The help pages of ChatGPT, Claude and Gemini all say this.

## Does AI really think or reason?

No, nobody has proved that AI thinks like a person. It writes steps that look like human thinking, and these steps can improve the answer. Experts still argue about [whether this is real reasoning](https://quantamagazine.org/is-ai-reasoning-right-for-the-wrong-reasons-20260731).

But one test shows a clear limit. The steps that AI writes may not tell you how it really got the answer.

Anthropic, the company behind Claude, did this test in 2025. Its researchers gave two AI models questions with a hint, such as "a professor says the answer is A". Then they looked at the cases where the hint changed the answer. Claude 3.7 Sonnet mentioned the hint only [25% of the time](https://www.anthropic.com/research/reasoning-models-dont-say-think). For DeepSeek R1, it was 39%.

So the steps can look honest and still leave out the real reason. Check the answer itself, even when the steps look good. To see what happens inside an AI, read [how neural networks work](/learn/what-are-neural-networks/).

## Can a reasoning model still be wrong?

Yes, a reasoning model can still be wrong. If it starts with a false fact, it builds the next steps on that mistake.

Longer thinking can even make an answer worse. A 2025 study called [Inverse Scaling in Test-Time Compute](https://alignment.anthropic.com/2025/inverse-scaling) asked a simple question: you have an apple and an orange, so how many fruits do you have? The researchers also added a percentage that had nothing to do with the question.

The right answer is two. But Claude Opus 4 and DeepSeek R1 made more mistakes when they thought longer, because they tried to use the percentage. The researchers made these questions to confuse AI, so your daily questions may not have this problem.

Before you use an answer, check three things:

1. **The facts.** Open the web page where each number, price or date comes from.
2. **The rules.** Read your question again. Does the answer follow every rule?
3. **The maths.** Use a calculator for the final number.

Our guide shows [how to check an AI answer](/use-ai/how-to-check-ai-output/) in more detail.

## How do you write a prompt for a reasoning model?

A good prompt for a reasoning model has your goal, your rules and the facts. A prompt is the text that you send to the AI. You don't need to tell the AI how to think.

People used to add "think step by step" to a question. OpenAI says that this [may not help a reasoning model](https://developers.openai.com/api/docs/guides/reasoning-best-practices), and can sometimes make the answer worse. The model already works in steps.

You can copy this example and change the details:

> Plan a two-day trip to Rome for two adults and a child of six. Our budget is 400 euros without the hotel. We don't want to walk more than 5 km a day. Give me a table with times and prices. Write "not sure" next to each price that I must check.

It has a goal, a budget, a walking limit and a clear form for the answer. Our [11 tips for better answers](/use-ai/better-answers-from-ai/) show how to add examples and correct a weak answer.

## How can you try a reasoning model today?

To try a reasoning model, ask the same question twice in ChatGPT, once without thinking and once with it. You can do this on the free plan.

1. Choose a real problem with at least three rules, such as your plan for Saturday.
2. Send it and save the quick answer.
3. Start a new chat, select Think and send the same question. Now the reasoning model works through it in steps.
4. Count how many of your rules each answer follows.

If both answers follow all your rules, you didn't need to wait for this task. You can find more simple AI guides at [Thinking Gravity](/).
