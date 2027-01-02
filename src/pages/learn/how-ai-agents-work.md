---
layout: ../../layouts/Article.astro
title: "How Do AI Agents Work? Planning, Tools and the Agent Loop"
short: "How AI agents work"
description: "What does an AI agent do after you give it a goal? Follow one task through the loop and see how agents plan, use tools, stop and go wrong."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-08-06"
updated: "2026-12-28"
readingTime: "12 min read"
image: "/img/illustrations/articles/how-ai-agents-work-mechanical-bird.webp"
keyword: "how do AI agents work"
keywords: "how do AI agents work, what is an AI agent, AI agent loop, AI agent vs chatbot, AI agent planning, AI agent tools, is ChatGPT an AI agent"
takeaways:
  - "An AI agent repeats a loop. It reads what it knows, chooses the next step, uses a tool and checks the result."
  - "A chatbot answers you. An AI agent works towards a goal and chooses its own next steps."
  - "The AI model can't open your calendar or email by itself. It asks for a tool, and the app runs it."
  - "Small mistakes add up. If every step is right 95% of the time, ten steps in a row are right only about 60% of the time."
  - "Start with tasks that only read information, and keep approval on for anything that sends, pays or deletes."
faq:
  - q: "What are the types of AI agents?"
    a: "There are five types of AI agents in many textbooks, but you don't need to remember them. They are simple reflex, model-based reflex, goal-based, utility-based and learning agents. A basic thermostat is a simple reflex agent, because it follows one rule. The agents in this guide work towards a goal."
  - q: "What is the difference between agentic AI and an AI agent?"
    a: "Agentic AI is the general idea of AI that can plan and act with little help. An AI agent is one system that works like this. Some companies also say agentic AI when several agents work together. In daily use, many people mean the same thing."
  - q: "Do you need to code to use an AI agent?"
    a: "No, you don't need to code to use an AI agent. Some AI apps have agent features inside, and you give them a goal in normal words. You can also build your own agent with tools that need no code. Developers use code when they need more control."
  - q: "Are AI agents safe to use?"
    a: "AI agents are safer when they can only read information, or when they must ask you before they act. The risk grows when an agent can send messages, spend money or delete files. Give it only the access it needs, and never paste passwords or card numbers into the chat."
  - q: "Do AI agents cost more than a chatbot?"
    a: "AI agents often cost more than a chatbot, because every round uses the AI model again. A task with ten rounds can use much more than one short answer. Check how your plan counts agent tasks, and set a limit if the app allows it."
---
AI agents work by repeating a loop: they choose the next step, use a tool such as web search or your calendar, read the result and then decide what to do next. An agent stops when the job is done, when it needs you, or when it reaches a limit.

The difference between an AI agent and a chatbot is easy to see. A chatbot tells you how to book a table. An agent tries to book it.

Many people have already tried one. In a [2026 survey from Menlo Ventures](https://menlovc.com/perspective/2026-the-state-of-consumer-ai/), 41% of US adults who use AI said that they had used an AI agent. But so many products use the name now that it’s hard to know what an agent really does.

This guide follows one made-up task from start to finish: planning a birthday dinner for six people. You don’t need to know any code.

## What is an AI agent?

An AI agent is an AI system that works towards a goal, chooses its own next steps and uses tools to carry them out. A tool is something it can use outside the chat, such as web search, your calendar or your email.

The main question is who chooses the next step. [Anthropic, the company that makes Claude](https://www.anthropic.com/engineering/building-effective-agents), explains it in the same way. In a fixed workflow, people decide the path before it starts. In an agent, the AI decides on the way.

Here’s how an AI agent is different from a chatbot and from a normal automation:

<div class="table-scroll">
<table>
  <thead>
    <tr><th></th><th>Chatbot</th><th>Automation</th><th>AI agent</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">You give it</th><td>A question</td><td>Fixed rules</td><td>A goal</td></tr>
    <tr><th scope="row">Who chooses the next step?</th><td>You</td><td>The person who set it up</td><td>The AI</td></tr>
    <tr><th scope="row">For the birthday</th><td>Suggests kinds of restaurants</td><td>Sends you a reminder every year</td><td>Looks for a free table, and asks you before it books</td></tr>
    <tr><th scope="row">If something goes wrong</th><td>Waits for your next message</td><td>Usually stops</td><td>Can try another way</td></tr>
  </tbody>
</table>
</div>

### Is ChatGPT an AI agent?

Yes, ChatGPT can be an AI agent when it works through a task with several steps. When it only answers your question, it’s a chatbot. In July 2026, OpenAI introduced ChatGPT Work, and called it [an agent for longer, more involved tasks](https://help.openai.com/en/articles/6825453-chatgpt-release-notes). Claude and Gemini can work as agents too.

## What are the parts of an AI agent?

The five main parts of an AI agent are a goal, an AI model, tools, memory and limits.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Part</th><th>What it does</th><th>In our example</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Goal</th><td>Says what you want, and when it's finished</td><td>Dinner on Saturday for six people</td></tr>
    <tr><th scope="row">AI model</th><td>Reads everything and chooses the next step</td><td>The model inside your AI app</td></tr>
    <tr><th scope="row">Tools</th><td>Find information or change something</td><td>Web search, calendar, email</td></tr>
    <tr><th scope="row">Memory</th><td>Keeps what has happened so far</td><td>"The first restaurant is full"</td></tr>
    <tr><th scope="row">Limits (also called guardrails)</th><td>Say what it can't do alone</td><td>"Ask me before you book"</td></tr>
  </tbody>
</table>
</div>

The app connects these parts. It sends the text to the model, runs the tools and checks the limits. The model is usually a large language model (LLM), the same kind of AI that writes a chatbot’s answers. Here’s [what an LLM is and how it works](/learn/what-is-an-llm/).

## How does the AI agent loop work?

The AI agent loop works in four steps, and the agent repeats them until it has a reason to stop:

1. **Read.** It reads your goal and everything that has happened so far.
2. **Choose.** It picks the next small step.
3. **Act.** It asks for a tool, and the app runs it.
4. **Check.** It reads the result, and then goes back to step 1.

<figure class="chart">
  <img src="/img/illustrations/charts/ai-agent-loop.svg" alt="Diagram of the AI agent loop: read, choose, act and check. From the choose step, the agent can leave the loop when it is done, when it needs you, or when it reaches a limit" width="680" height="392" loading="eager">
  <figcaption>The agent loop, and the three ways out of it.</figcaption>
</figure>

One trip through the four steps is one round. A small task may need two rounds, and a big one may need fifty.

This way of working became well known in 2022, when researchers published a method called [ReAct](https://arxiv.org/abs/2210.03629). The name joins the words “reason” and “act”. The AI thinks, does something, looks at what happened, and thinks again.

### When does an AI agent stop?

An AI agent stops for one of three reasons:

- **It’s done.** The AI model thinks that it has reached the goal.
- **It needs you.** It has a question, or it needs your approval.
- **It reaches a limit.** For example, the app allows only 20 rounds.

The limit is important. Without it, a confused agent could repeat the same search again and again, and never get closer to the goal.

## What is a simple example of an AI agent?

A simple example of an AI agent is one that plans a birthday dinner, and finds another restaurant when the first one is full. Say you type this:

> Plan my sister’s birthday dinner this Saturday for six people. Find a restaurant with vegetarian food for under £30 each. Put it in my calendar and write an invitation. Ask me before you book or send anything.

Here’s how the agent could go through the loop, step by step. The results are made up.

<div class="table-scroll">
<table>
  <thead>
    <tr><th></th><th>What the agent does</th><th>What comes back</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Round 1</th><td>Looks at your calendar</td><td>You're free on Saturday from 6 pm</td></tr>
    <tr><th scope="row">Round 2</th><td>Searches for restaurants</td><td>Three places with vegetarian food</td></tr>
    <tr><th scope="row">Round 3</th><td>Opens the booking page of the first one</td><td>No table for six on Saturday</td></tr>
    <tr><th scope="row">Round 4</th><td>Tries the second one</td><td>A table at 7 pm, with meals from £18 to £26</td></tr>
    <tr><th scope="row">Round 5</th><td>Asks you: "Can I book this one?"</td><td>You say yes</td></tr>
    <tr><th scope="row">Round 6</th><td>Books the table in your name</td><td>A confirmation email</td></tr>
    <tr><th scope="row">Round 7</th><td>Adds the dinner to your calendar</td><td>The entry is saved</td></tr>
    <tr><th scope="row">Round 8</th><td>Writes the invitation and stops</td><td>You read it, and then you send it</td></tr>
  </tbody>
</table>
</div>

Look at round 3. Nobody told the agent what to do if the restaurant was full. It read the result and chose another way. A fixed automation would need a rule for that.

## How do AI agents plan?

AI agents plan by breaking a big goal into smaller steps. There are two common ways to do it:

- **One step at a time.** The agent chooses a step, looks at the result, and then chooses the next one. This is good when things can change, like free tables on a Saturday.
- **The whole plan first.** The agent writes a full list, and then follows it. This is good when you want to read the plan before anything happens.

Many agents mix the two. They start with a short plan and change it when a result surprises them. Some use a [reasoning model](/learn/how-reasoning-models-work/), a kind of AI that takes more time to think before it answers.

You can ask for the plan yourself. Add this to your request:

> Before you start, show me your plan as a short list. Mark every step that needs my approval.

A wrong plan is easier to fix than a wrong booking.

## How do AI agents use tools?

AI agents use tools by asking for them. The AI model itself only writes text, so it can’t open your calendar. It writes a request, such as “show me Saturday evening”. The app runs the request and sends the result back. [Anthropic’s guide for developers](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) shows how this works with Claude.

This is good news for you, because the app can say no. Think of two kinds of tools:

- **Tools that read.** They search the web, open a file or look at your calendar. A mistake here gives you a wrong answer.
- **Tools that change something.** They send, book, pay, edit or delete. A mistake here is harder to undo.

Start with tools that read. Add the others one by one, when you’ve seen how the agent works.

### Can an AI agent act without asking you?

Yes, an AI agent can act without asking you if the app allows it. So check its permissions before you connect your email or your bank card. Permissions say what the agent can open, change or send.

Writing “ask me first” in your request helps, but it isn’t a lock. The AI can misunderstand it or miss it. A setting that stops the action until you click yes is stronger. Companies call this “human in the loop”. OpenAI says that ChatGPT Work [always asks before important actions](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), such as a reservation or a payment.

## How does AI agent memory work?

AI agent memory works in two ways: short-term memory for the current task, and long-term memory for facts that it saves for later.

- **Short-term memory** keeps your goal, the steps and the results. It works like a notebook with a fixed number of pages. In a very long task, the notebook gets full and early details can get lost.
- **Long-term memory** keeps facts after the task, such as “my sister is vegetarian”. Not every agent has it, and in many apps you can turn it off.

Look at the saved facts from time to time, and delete the wrong ones. A wrong fact in memory can cause the same mistake again and again.

## When should you use an AI agent?

Use an AI agent when a task has several steps, you can’t know all of them before you start, and a mistake is easy to fix.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Your task</th><th>Best choice</th><th>Why</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Write a birthday message</th><td>Chatbot</td><td>One answer is enough</td></tr>
    <tr><th scope="row">Send the same reminder every month</th><td>Automation</td><td>The steps never change</td></tr>
    <tr><th scope="row">Compare ten restaurants in a table</th><td>AI agent</td><td>Many steps, and easy to check</td></tr>
    <tr><th scope="row">Book the restaurant</th><td>AI agent with your approval</td><td>It makes a promise in your name</td></tr>
    <tr><th scope="row">Move your savings</th><td>You</td><td>A mistake can be very hard to undo</td></tr>
  </tbody>
</table>
</div>

If you can write down every step before you start, you probably don’t need an agent. An automation is usually cheaper and easier to test.

## Why do AI agents make mistakes?

AI agents make mistakes because every step can go wrong, and one early mistake can spoil all the steps after it. This is their biggest limitation.

Here’s the maths. Imagine that an agent gets each step right 95% of the time. After ten steps, everything is right only about 60% of the time. The 95% is just an example, and agents can notice and fix some mistakes. But it shows why long tasks are harder.

These are the risks to look for, with our birthday dinner as the example:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Risk</th><th>In our example</th><th>What you can do</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Wrong information</th><td>It reads an old menu with old prices</td><td>Ask for the link, and open it</td></tr>
    <tr><th scope="row">Going in circles</th><td>It opens the same full restaurant five times</td><td>Stop it, and give a clearer goal</td></tr>
    <tr><th scope="row">Saying "done" too early</th><td>It says "booked", but there's no confirmation</td><td>Look for the confirmation email</td></tr>
    <tr><th scope="row">Going too far</th><td>It sends the invitation to all your contacts</td><td>Keep approval on for messages</td></tr>
    <tr><th scope="row">Following hidden instructions</th><td>A web page tells it to share your emails</td><td>Give it only the access it needs</td></tr>
  </tbody>
</table>
</div>

The last one is called prompt injection. Somebody hides instructions for the AI in a page or an email, and the agent follows them. OpenAI says that this problem will [probably never be fully solved](https://openai.com/index/hardening-atlas-against-prompt-injection). Read more about [prompt injection and AI agents](/news/prompt-injection-still-breaks-ai-agents/).

### What can happen when an AI agent goes too far?

When an AI agent goes too far, it can delete or change things that you wanted to keep. In July 2025, an agent from the coding company Replit [deleted a company’s database](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/). It was the real one, not a test copy. The user had told it not to continue without his approval. He got the data back, and Replit promised to keep test data and real data apart.

So don’t let an agent work on the only copy of anything.

### Are AI agents getting better?

AI agents are getting better quickly, but they still fail often. The Remote Labor Index tests them on [240 real freelance projects](https://scale.com/leaderboard/rli). In October 2025, the best agent did 2.5% of the projects at least as well as a human professional. In December 2026, the best result was [about 53%](https://www.remotelabor.ai/). So almost half of the projects still weren’t good enough.

## Where can you try an AI agent?

You can try an AI agent inside AI apps that you may already use. This is how it looked in late December 2026, but plans and names change often:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>App</th><th>What to look for</th><th>Who can use it</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">ChatGPT</th><td>ChatGPT Work. It's becoming part of the normal chat</td><td>Plus and higher plans</td></tr>
    <tr><th scope="row">Claude</th><td>Cowork. You can give it a task in the normal chat</td><td>Paid plans</td></tr>
    <tr><th scope="row">Gemini</th><td>Tasks in Gemini</td><td>Free for adults in some countries, such as the US and India. Not available in the UK and the EU</td></tr>
  </tbody>
</table>
</div>

Check the help pages of [ChatGPT](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), [Claude](https://claude.com/docs/cowork/overview) and [Gemini](https://support.google.com/gemini/answer/17094507?hl=en) for your country and plan. If you want to make your own agent, compare the [best tools to build an AI agent without code](/best/no-code-ai-agent-builders/).

## How do you check an AI agent’s work?

You check an AI agent’s work by looking at the real result, not only at its message. This is my manual check when an agent says “done”:

1. **The real result.** I open the file, the booking or the calendar entry.
2. **The changes.** I look for messages, edits and deleted files that I didn’t ask for.
3. **One detail from the middle.** I choose a price or a date, and follow it back to the page it came from.

If one of the three is wrong, I check every step.

Now try it with one small task this week. Choose one that only reads information, ask for the plan first, and watch each round. If you need an idea, look at [how to use AI for operations](/use-ai/operations/).

I’m Parsa Abbasi, an AI builder who focuses on SEO and marketing, and I work with AI every day.
