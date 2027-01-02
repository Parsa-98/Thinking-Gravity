---
layout: ../../layouts/Article.astro
title: "What Is Retrieval-Augmented Generation (RAG)?"
seoTitle: "What Is RAG in AI? Retrieval-Augmented Generation Explained"
short: "What is RAG"
description: "RAG means AI looks something up before it answers you. See how it works with one simple example, which apps use it and why it can still be wrong."
cluster: "Deep Dives"
topic: "Beginner"
date: "2026-07-20"
updated: "2027-01-03"
readingTime: "8 min read"
image: "/img/illustrations/articles/retrieval-augmented-generation-library-book.webp"
keyword: "what is retrieval augmented generation"
keywords: "what is RAG in AI, what is RAG, RAG AI meaning, RAG AI, how does RAG work, RAG vs LLM, retrieval augmented generation example, RAG vs fine tuning, does ChatGPT use RAG, is ChatGPT RAG, what is RAG in LLM"
takeaways:
  - "RAG means that AI looks for information first and then uses it to write the answer."
  - "The information can come from your files, a company's documents or the web."
  - "ChatGPT, Claude and Gemini Notebook can all look things up like this."
  - "RAG makes wrong answers less common, but it doesn't stop them. AI can find the wrong page or misread the right one."
  - "Ask for the exact sentence and the page number. Then open the page and read it."
faq:
  - q: "What does RAG stand for in AI?"
    a: "RAG stands for retrieval-augmented generation. Retrieval means finding information, augmented means adding it to your question, and generation means writing the answer."
  - q: "Can you explain RAG in simple words?"
    a: "RAG is like an exam where you can open the book. The AI finds the right page first and then writes the answer, so it doesn't depend only on its memory."
  - q: "Is ChatGPT a RAG model?"
    a: "No. ChatGPT is an app that uses a large language model. ChatGPT uses RAG when it searches the web or your files before it answers."
  - q: "Do I need to code to use RAG?"
    a: "No. Upload a file to an app such as Gemini Notebook and ask a question about it. You need technical help only to build your own RAG system for a company."
  - q: "Does RAG train the AI on my files?"
    a: "No. RAG only lets the AI read parts of your files while it answers. But an app may have its own rules about your data, so check its privacy settings before you upload something private."
---

Retrieval-augmented generation (RAG) means that AI looks for information first and then uses it to write your answer. The information can come from your files, a company's documents or the web.

You may have used RAG without knowing its name. When you ask ChatGPT about today's news, it searches the web, reads some pages and then answers. That is RAG.

This guide explains RAG with one example, a washing machine that stops working. You'll also learn why AI can read your file and still give you a wrong answer.

## What is RAG in AI?

RAG, or retrieval-augmented generation, is a way to give AI the right information before it answers. Without RAG, AI answers from what it learned in training, which is like its memory.

Imagine that you take the same exam twice. The first time, you must remember everything. The second time, you can open the book and look for the answer. Luis Lastras from IBM Research uses [the same comparison](https://research.ibm.com/blog/retrieval-augmented-generation-RAG). RAG is the exam with the open book.

The three letters describe three actions:

- **Retrieval** means finding the information.
- **Augmented** means adding that information to your question.
- **Generation** means writing the answer.

The name comes from [a research paper from 2020](https://arxiv.org/abs/2005.11401). Its lead author, Patrick Lewis, later said that the team [would have chosen a better name](https://blogs.nvidia.com/blog/what-is-retrieval-augmented-generation/) if they had known how popular it would become.

## How does retrieval-augmented generation work?

Retrieval-augmented generation works in three steps. It finds the right text, adds it to your question and then writes the answer.

Here is how RAG works with an example that we made up. Your washing machine, a W200, stops and shows the code E4. You upload its 60-page manual to an AI app and ask, "What does E4 mean?"

1. **Find.** The app searches the manual for the parts that fit your question. It finds the table of codes on page 42.
2. **Add.** The app puts the text from page 42 next to your question. You don't see this step.
3. **Answer.** The AI reads both and writes, "E4 means that the water can't leave the machine. Clean the filter. See page 42."

The AI didn't read all 60 pages for this answer. It read the small part that the search found.

### How does AI find the right part?

Before you ask, the app cuts the manual into short parts, often a few paragraphs each. Then it compares your question with every part and picks the closest ones.

Many apps compare the meaning, not only the words. So you can ask "Why is there still water inside?" and the app can find a page about "drainage problems".

## What is an example of retrieval-augmented generation?

A simple example of RAG is an AI app that reads your manual before it explains an error code. This table shows how the answer could change:

| | Without RAG | With RAG |
|---|---|---|
| Where AI looks | Only in its memory | In the manual for your W200 |
| Answer | "E4 is often a problem with the door." | "E4 means that the water can't leave the machine." |
| Can you check it? | No page to open | Yes, open page 42 |
| What can go wrong | AI guesses, because each brand uses its own codes | AI finds the wrong page |

Companies use RAG for the same reason. Here are three common examples:

- **A shop** lets its chatbot read the return rules before it [answers a customer](/use-ai/support/).
- **An office** lets workers ask how many holidays they have left.
- **A lawyer** asks one question, and AI looks for the answer in thousands of old court cases.

## What is the difference between RAG and an LLM?

In RAG vs LLM, each has its own job. The LLM writes the answer, and RAG brings it the information. LLM is short for [large language model](/learn/what-is-an-llm/). It is the AI inside apps such as ChatGPT.

So you don't choose between RAG and an LLM. RAG needs an LLM to write the answer. But an LLM can work without RAG, and then it answers from its training.

An LLM's training stops before the app reaches you. If a shop changed its prices this morning, the LLM can't know them from training. With RAG, it reads the new price list first.

## Does ChatGPT use RAG?

Yes, ChatGPT uses RAG when it searches the web or looks for an answer in a long file. It doesn't need RAG for every question. If you ask for a birthday message, there is nothing to look up.

This is what the help pages of three apps said in January 2027:

| App | When it looks things up |
|---|---|
| ChatGPT | It can [search the web](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) when your question needs new information. In the Enterprise version, it also [searches your files](https://help.openai.com/en/articles/10029836-optimizing-file-uploads-in-chatgpt-enterprise) when they are too long to read at once. |
| Claude | In a project on a paid plan, [RAG turns on by itself](https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects) when your files get too big. |
| Gemini Notebook | It [finds the most relevant parts](https://support.google.com/notebooklm/answer/16269187?hl=en) when you add many files. Google [changed its name](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) from NotebookLM in July 2026. |

Only Claude's page uses the word RAG. The other two describe the same idea in different words.

AI search engines also use RAG, with web pages in place of your files. See [how AI search engines work](/learn/how-ai-search-engines-work/).

## Does RAG stop AI hallucinations?

No, RAG makes false answers less common, but it doesn't stop them. When AI makes something up and says it like a fact, people call it a hallucination.

Researchers from Stanford and Yale tested this in 2024. They asked about 200 legal questions to AI tools made for lawyers. These tools use RAG to search real court cases and laws. Still, the tools from LexisNexis and Thomson Reuters gave false information [between 17% and 33% of the time](https://arxiv.org/abs/2405.20362).

The companies may have improved these tools since 2024. But one lesson hasn't changed. A link under an answer doesn't prove that the answer is right, so open the link and read it.

## Why does RAG give wrong answers about your files?

RAG often gives a wrong answer because the search found the wrong part of your file, or missed the right one. The AI then writes a confident answer from the wrong text.

Here are four common problems and what you can do:

| Problem | Example | What to do |
|---|---|---|
| It finds the wrong page | The manual covers two machines, and AI reads the codes for the W100 | Write the exact name, such as "W200", in your question |
| It reads only some parts | You ask for a summary of 300 pages, and AI leaves out a chapter | Ask about one chapter at a time |
| Your file is old | You uploaded last year's price list | Delete the old file and upload the new one |
| The answer isn't in the file | AI guesses and doesn't tell you | Write "If the answer isn't in the file, say so" |

You can add this text to any question about a file:

> Use only the file that I uploaded. Copy the exact sentence that gives the answer, and tell me the page number. If the answer isn't in the file, write "not in the file".

Then open that page and read the sentence yourself. AI can also write a wrong page number. For prices, dates and health advice, use all the steps in [how to check an AI answer](/use-ai/how-to-check-ai-output/).

## Should you use RAG or fine tuning?

Use RAG when AI needs your facts, such as prices or rules. Use fine tuning when AI must learn a style or a way of working.

Fine tuning means training an AI model again with your own examples. That takes more work, and you must do it again when the facts change. With RAG, you only replace the file. If you're not sure, try RAG first. Then read [what fine tuning is](/learn/how-fine-tuning-works/) and what it costs.

## Is RAG outdated in 2027?

No, RAG isn't outdated. AI still needs a way to find new facts and private files.

People ask this because AI can now read much longer texts at once. The amount that it can read is called its context window. So for one short file, the app may read all of it and not search.

But a company can have thousands of files, and they don't all fit in one question. Reading too much text for each question also costs more. Two AI engineers, Hamel Husain and Ben Clavié, wrote in 2025 that [RAG isn't dead](https://hamel.dev/notes/llm/rag/not_dead.html). They say that the simple RAG systems from 2023 had real problems. Their answer is a better search, not the end of RAG.

## How can you try RAG today?

To try RAG without code, upload a long manual to ChatGPT or Gemini Notebook, the old NotebookLM, and ask about one detail.

1. Find the PDF manual of something you own, such as your washing machine.
2. Open a page in the middle and choose one small fact.
3. Upload the PDF and ask about that fact. Ask for the exact sentence and the page number.
4. Compare the answer with the page.
5. Now ask about something that isn't in the manual. A good answer says that it isn't there.

Don't start with private papers, such as a contract or a medical letter. Read the app's privacy settings first.

If the AI invents an answer in step 5, don't trust that app with important files without checking. You can read more AI guides in simple words at [Thinking Gravity](/).
