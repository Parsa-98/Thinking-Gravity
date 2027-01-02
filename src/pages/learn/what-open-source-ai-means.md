---
layout: ../../layouts/Article.astro
title: "What Is Open Source AI?"
seoTitle: "What Is Open Source AI? Meaning, Examples and Risks"
short: "What is open source AI?"
description: "Open source AI is AI that anyone can use, study, change and share. See real examples, what is free, what is safe, and how it differs from open weight AI."
cluster: "Deep Dives"
topic: "Beginner"
date: "2026-07-18"
updated: "2027-01-02"
readingTime: "8 min read"
image: "/img/illustrations/articles/what-is-open-source-ai/open-source-ai-cake-and-recipe.webp"
keyword: "what is open source AI"
keywords: "open source AI meaning, open source vs closed source AI, open source vs open weight AI, open source AI examples, is ChatGPT open source, is open source AI free, is open source AI safe"
takeaways:
  - "Open source AI is AI that anyone can use, study, change and share without asking for permission."
  - "Many models that are called open source are really open weight. You can download the finished model, but the company doesn't share everything it used to make it."
  - "ChatGPT, Claude and Gemini are closed. Olmo is one of the clearest examples of open source AI."
  - "The download is usually free. A strong computer or an online service still costs money."
  - "A model on your own computer can keep your chats private. An online app sends them to a company, even if its model is open."
faq:
  - q: "What is open source AI in simple words?"
    a: "Open source AI is AI that anyone can use, study, change and share. The makers share the finished model, the code and clear information about the data they used."
  - q: "Is DeepSeek open source?"
    a: "DeepSeek is usually called open weight. Anyone can download its models and use them under the MIT licence, which has very few rules. The company doesn't share all its training data."
  - q: "Is Gemini open source?"
    a: "No. Gemini is closed. Google also makes Gemma, a separate family of models that you can download."
  - q: "Can a business use open source AI?"
    a: "Usually yes, but the licence decides. Apache 2.0 and MIT both allow business use. Some companies write their own licence with extra rules, so read it first."
  - q: "What is the best open source AI?"
    a: "There is no single best one. It depends on your task and your computer. A smaller model that runs well on your laptop can be more useful than a larger one that doesn't run at all."
---

Open source AI is AI that anyone can use, study, change and share. You don't need to ask for permission or pay for a licence.

Think of a cake. With open source AI, you get the cake and the full recipe. With closed AI, you can only buy a slice in the café. Other companies give you the whole cake but keep the recipe. This is called open weight AI.

People often mix up the first group and the last one. This guide shows you which AI belongs where, what is free and what is safe.

## What does open source mean in AI?

In AI, open source means that the makers share the finished model, the code and information about the data, and let everyone use them. The idea comes from software. Anyone can read the code of an open source program, change it and share the new version.

AI has more parts than normal software, so sharing the code is not enough. The Open Source Initiative, a group that looks after the meaning of open source, wrote [a definition for AI](https://opensource.org/ai/open-source-ai-definition) in 2024. It asks the makers to share three things:

- **The finished model.** This is the part that writes the answers. It stores what it learned as a very long list of numbers. These numbers are called **weights**.
- **The code.** This is the program that trains the model and runs it.
- **Information about the data.** This explains what the model learned from, in enough detail for an expert to build a similar one.

The makers must also let you use, study, change and share all of it, for any purpose.

Not everyone likes this definition. Some people say that the makers should share the training data too, not only information about it.

## What is the difference between open source and closed source AI?

You can download and change open source AI. You can only use closed source AI through its company or a partner.

| | Open source AI | Closed source AI |
| --- | --- | --- |
| **Where it runs** | On your computer or any online service | Only through the company or its partners |
| **Can you see how it was made?** | Yes | No, or only a little |
| **Can you change it?** | Yes | Only in the ways the company allows |
| **Who helps when it breaks?** | You, or a community | The company |
| **Example** | Olmo | ChatGPT |

Closed AI is easier to start with, because you only open a website and type. Open source AI gives you more control, but you or your company must do more of the work.

## What is the difference between open source and open weight AI?

With open weight AI, you can download the finished model, but you don't get everything that was used to make it. With open source AI, you get the model, the code and the information about its data.

Open weight AI is the cake without the recipe. You can eat it and put your own topping on it. But you can't see exactly what is inside or bake the same cake again.

[A researcher who explains this for PBS](https://www.pbs.org/newshour/science/whats-the-difference-between-closed-open%E2%80%91source-and-open-weight-ai-a-researcher-explains) puts DeepSeek and Qwen in the open weight group.

Open weight models are still very useful. You can run them on your own computer. You can also teach them your style, which is called [fine tuning](/learn/how-fine-tuning-works/).

The problem is the name. Companies and news sites often say "open source" when they mean "open weight". So look at what you really get, not at the label.

## What are some examples of open source AI?

Olmo is one of the clearest examples of open source AI. It comes from Ai2, a research institute in the US that doesn't work for profit. [Ai2 shares](https://allenai.org/olmo) the models, the code and the training data.

Most other famous names are open weight or closed. This is what we found on 2 January 2027:

| AI | What is it? | What should you know? |
| --- | --- | --- |
| **Olmo 3** | Open source | You get the model, the code and the data. |
| **DeepSeek** | Open weight | The [MIT licence](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) lets you use it for almost anything. |
| **Qwen** | Open weight | [Qwen4-35B](https://huggingface.co/Qwen/Qwen4-35B-A3B) uses the Apache 2.0 licence. Some other Qwen models have different rules. |
| **Gemma 4** | Open weight | Google moved it to [the Apache 2.0 licence](https://opensource.googleblog.com/2026/03/gemma-4-expanding-the-gemmaverse-with-apache-20.html) in 2026. |
| **Llama 4** | Open weight, with extra rules | [Meta's own licence](https://github.com/meta-llama/llama-models/blob/main/models/llama4/LICENSE) says that companies with more than 700 million monthly users must ask Meta first. |
| **ChatGPT, Claude and Gemini** | Closed | You can't download the models behind them. |

A licence is the text that says what you can and can't do with a model. Apache 2.0 and MIT are two common open source licences. With both, you can use the model, change it and sell what you make with it.

The Open Source Initiative doesn't give certificates to models. It did check some models when it wrote the definition. [An earlier Olmo passed](https://opensource.org/ai/faq), and Llama 2 did not.

## Is ChatGPT open source AI?

No, ChatGPT is not open source, even though the company is called OpenAI. You can use the app, but you can't download the models that run it.

OpenAI also made an open weight model called [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b). Anyone can download this model. But it is not ChatGPT, which is a separate product.

You can learn more about the app in our guide to [how ChatGPT works](/learn/how-does-chatgpt-work/).

## Is open source AI free?

Open source AI is usually free to download, but running it is not always free. You pay in one of two ways:

- **You use your own computer.** Small models run on a good laptop. OpenAI says that gpt-oss-20b needs 16 GB of memory. The largest models need special computers that cost far more.
- **You use an online service.** The service runs the model for you and charges for each use. Some also have a free plan.

Open models are often cheaper than closed ones. [A study by researchers at MIT and Georgia Tech](https://mitsloan.mit.edu/ideas-made-to-matter/ai-open-models-have-benefits-so-why-arent-they-more-widely-used) looked at one service that sells access to many models, from May to September 2025. These services count text in tokens. A token is a small piece of text, often part of a word. On average, a million tokens cost 23 cents with open models and $1.86 with closed models.

## Is open source AI as good as ChatGPT?

Open models are often close, but closed models are still a little stronger on average. In the same MIT and Georgia Tech study, open models reached about 90% of the score of closed models.

The gap also became smaller. An open model usually caught up with a new closed model in 13 weeks. One year earlier, it took 27 weeks.

These numbers are from 2025, and AI changes fast. Our list of [the best large language models](/best/best-large-language-models/) shows newer scores. For simple jobs, such as a summary or a short email, you may not notice a difference.

## Is open source AI safe and private?

Open source AI can be more private than a normal AI app, but it is not always safe. It depends on where you run it and where you downloaded it.

**On your own computer, your chats can stay with you.** For example, the makers of LM Studio, an app that runs open models, say that [nothing you type in a chat leaves your device](https://lmstudio.ai/docs/app/offline).

**In an online app, your chats go to a company.** DeepSeek is a good example. You can download its model and run it at home. But if you use the DeepSeek app, [its privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) says that your data is stored in China. It is the same name, but the privacy is very different.

There are three risks to know:

- **People can remove the safety rules.** Anyone can change an open model, so some people make versions that answer dangerous questions. In 2026, [CBS News counted](https://www.cbsnews.com/news/open-weight-ai-models-safety-risks/) more than 8,000 models on Hugging Face under the word "abliterated". It means that the safety rules were removed.
- **A bad file can harm your computer.** [Hugging Face](https://huggingface.co/docs/hub/security-pickle), a large site for open models, tells people to load models only from makers they trust.
- **It can still be wrong.** Open models make things up too, so [check the answers](/use-ai/how-to-check-ai-output/) that matter.

## How can you tell if an AI is really open source?

Ask these four questions. You can usually find the answers on the model's page on Hugging Face.

1. **Can I download the model?** If not, it is closed.
2. **Does the licence let everyone use it for any purpose?** Look for Apache 2.0 or MIT. Read any other licence with care.
3. **Do the makers share the code they used to train it?**
4. **Do they explain what data they used?**

If all four answers are yes, you can call it open source. If only the first one or two are yes, it is open weight. Many models are in between. For example, the makers may share the code but say little about the data.

## How can you try an open model without code?

You can try an open AI model with an app such as LM Studio, without writing code. These steps come from [its help pages](https://lmstudio.ai/docs/app/basics):

1. Check on the LM Studio website that your computer has enough memory. Then install the app.
2. Open the Discover tab and choose a model. Start with a small one.
3. Wait for the download. Model files are large.
4. Open the Chat tab, choose your model and start writing.

After the download, the chat works without the internet.

## Should you use open source AI?

You don't need open source AI for everyday tasks. ChatGPT, Claude and Gemini are easier to start and need no strong computer.

Open source or open weight AI is worth a try when one of these is true:

- You have private text that must not leave your computer.
- You need AI in a place without the internet.
- You want to change how the model works.
- Your company uses AI so much that the price matters.

Not sure yet? Write down one task where privacy matters to you, and try a small open model with it. To see what happens inside the model, read our guide to [large language models](/learn/what-is-an-llm/). You can find more simple AI guides at [Thinking Gravity](/).
