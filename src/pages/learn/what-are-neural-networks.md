---
layout: ../../layouts/Article.astro
title: "What Are Neural Networks? Layers, Weights and Learning"
short: "What are neural networks"
description: "Neural networks are AI models made of small units that pass numbers on. See how layers, weights and learning work with a garden sprinkler and no code."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-07-27"
updated: "2026-12-28"
readingTime: "11 min read"
image: "/img/illustrations/articles/neural-networks-tree-roots.webp"
keyword: "what are neural networks"
keywords: "what are neural networks, what is a neural network, how does a neural network learn, layers in a neural network, weights in neural networks, hidden layers, backpropagation, neural network vs brain, is ChatGPT a neural network"
takeaways:
  - "A neural network is a lot of small units that multiply, add and pass a number on."
  - "Weights are the numbers that say how much each input counts. They're what changes when a network learns."
  - "Hidden layers combine simple signals, so the network can handle what one unit can't."
  - "Learning means guessing, measuring the mistake and turning the weights a little, many times."
  - "You can read every weight of a network and still not know why it gave an answer."
faq:
  - q: "Who invented neural networks?"
    a: "Several people did, step by step. Warren McCulloch and Walter Pitts described an artificial neuron in the 1940s. Frank Rosenblatt showed a network that could learn in 1958. In 2024, John Hopfield and Geoffrey Hinton won the Nobel Prize in Physics for work that made today's networks possible."
  - q: "How many hidden layers does a neural network need?"
    a: "There is no fixed number. A small task may need one hidden layer, and a large language model can have dozens. More layers can find more complex patterns, but they also need more data, more computing power and more time."
  - q: "Do you need math to understand neural networks?"
    a: "No, multiplying and adding are enough for the main idea. You need more math, mostly algebra and calculus, if you want to build and train your own networks for work."
  - q: "Is a neural network an algorithm or a model?"
    a: "A trained neural network is a model. The algorithm is the method that trains it, for example gradient descent. The model is what you have afterwards, with its layers and its finished weights."
  - q: "What is the main downside of neural networks?"
    a: "They need many examples and a lot of computing power, and it's hard to see why they gave an answer. For a small task with clear rules, a simpler method is often cheaper and easier to check."
---
Neural networks are AI models made of many small units, called neurons, that pass numbers to each other. They learn from examples by changing how much each number counts. Deep learning, chatbots and face unlock are all built on them.

The idea is small, and you can test it with a pencil. In this guide, we’ll build a tiny network that decides if a sprinkler should water a young tree tonight. The garden is made up, but the math is real.

Then we’ll go from three numbers to the billions inside a chatbot.

## How does one artificial neuron work?

An artificial neuron multiplies each input by a weight, adds up the results and checks if the total is high enough. That’s all it does.

Our sprinkler neuron gets three facts. A yes counts as 1, and a no counts as 0.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Input</th><th>Weight</th><th>What the weight says</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">The soil is dry</th><td>+3</td><td>A strong reason to water</td></tr>
    <tr><th scope="row">Tomorrow will be hot</th><td>+1</td><td>A small reason to water</td></tr>
    <tr><th scope="row">It will rain tonight</th><td>−2</td><td>A reason not to water</td></tr>
  </tbody>
</table>
</div>

The sprinkler turns on only if the total is above 2. Let’s try two evenings:

- **Dry soil, hot day, no rain.** 1 × 3 + 1 × 1 + 0 × −2 = 4. That’s above 2, so the water runs.
- **Dry soil, hot day, rain.** 1 × 3 + 1 × 1 + 1 × −2 = 2. That’s not above 2, so it stays off.

The last step, “is it above 2?”, is a simple **activation function**. It decides what the neuron passes on.

## What are weights in a neural network?

Weights are numbers that set how strongly one neuron affects the next one. A big weight makes an input matter a lot. A weight near zero makes it almost silent, and a negative weight works against the answer.

There’s one more number, called the bias. It moves the line that the total has to cross. In our garden, that line is 2. If you save water, you could move it to 3, and the sprinkler would run less often.

Weights and biases together are called **parameters**. Our neuron has four: three weights and one bias.

### What are the weights in ChatGPT?

The weights in ChatGPT are a huge set of numbers that its model learned in training. Everything it learned from its training text is stored in them.

How many are there? OpenAI doesn’t say for its newest ChatGPT models. But it did publish the weights of another model, gpt-oss-120b. That one has [36 layers and about 117 billion parameters](https://arxiv.org/html/2508.10925v1). A model that you can download like this is called **open-weight**. The file you get is full of numbers, not sentences or saved web pages.

## What do the layers in a neural network do?

The layers in a neural network split the work into steps, and each layer passes its numbers to the next one. There are three kinds:

- **Input layer.** It takes in the facts, like the number from a soil sensor.
- **Hidden layers.** They combine the facts into new signals. A network can have one or many of them.
- **Output layer.** It gives the answer, like “send a message”.

### Why isn’t one neuron enough?

For each fact, one neuron can only say “the more, the better” or “the more, the worse”. Many questions aren’t that simple.

Say you want a message when the soil is too dry **or** too wet. One neuron can’t do that. With a positive weight, more water means more alarm. With a negative weight, less water means more alarm. It can’t say that both ends are bad and the middle is fine.

Two neurons in a hidden layer solve it. One watches for too dry, and the other watches for too wet. Each one does its own check and passes on a yes or a no. The output neuron sends the message if either one speaks up.

<figure class="chart">
  <img src="/img/illustrations/charts/neuron-and-network.svg" alt="Two drawings. One neuron: dry soil yes times 3, hot day yes times 1 and rain no times minus 2 add up to 4, which is above 2, so the sprinkler turns on. Three layers: a soil sensor in the input layer sends its number to two hidden neurons, too dry and too wet, and both lead to one output neuron that sends a message" width="680" height="470" loading="eager">
  <figcaption>One neuron weighs facts. A hidden layer lets the network combine them in new ways.</figcaption>
</figure>

“Hidden” sounds mysterious, but it only means that these layers sit between the input and the output. In a real network, nobody gives them names like “too dry”. The network finds its own useful signals while it learns.

### What does deep mean in deep learning?

Deep means that a network has many layers. Google’s glossary calls a network [deep](https://developers.google.com/machine-learning/glossary) when it has more than one hidden layer. So deep learning is [machine learning](/learn/what-is-machine-learning/) with deep neural networks.

### Why does a network need activation functions?

Without activation functions, many layers would act like one simple layer. Adding up sums only gives you another sum. The small check in every neuron lets the network learn patterns that aren’t straight lines, like “too dry or too wet”.

## How does a neural network learn?

A neural network learns by guessing, measuring its mistake and changing its weights a little. Then it does the same again, often millions of times.

Let’s train the sprinkler. At first, it knows nothing, so we set all three weights to 1. We show it all eight kinds of evenings with the right answer. When it’s wrong, we move the weight of each “yes” up or down by 1. These are its first three mistakes:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Evening</th><th>Total</th><th>Its guess</th><th>Right answer</th><th>New weights (dry, hot, rain)</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Dry, hot, rain</th><td>3</td><td>On</td><td>Off</td><td>0, 0, 0</td></tr>
    <tr><th scope="row">Dry, hot</th><td>0</td><td>Off</td><td>On</td><td>1, 1, 0</td></tr>
    <tr><th scope="row">Dry</th><td>1</td><td>Off</td><td>On</td><td>2, 1, 0</td></tr>
  </tbody>
</table>
</div>

After three rounds, every guess is right, and the weights are 3, 1 and −2. These are the weights from the first table. Nobody typed them in. **They came out of eight small corrections.**

Look at the rain. Once in every round, the sprinkler ran on a rainy evening. So this weight fell from 1 to 0, then to −1 and to −2. The line at 2 didn’t move here, to keep the math easy. A real network learns that number too.

A psychologist named Frank Rosenblatt showed this idea in 1958 with a system called the perceptron. After 50 tries, [it could tell](https://news.cornell.edu/node/313946) if a card was marked on the left or on the right.

### What does a neural network learn from?

A neural network learns from **training data**, which is a set of examples. In our garden, that’s the eight evenings with the right answers.

Now imagine that nobody showed it a rainy evening. Its rain weight would stay at 1, and it would water your tree in the rain. Large networks have the same problem. What’s missing or wrong in the examples ends up in the weights.

### What are backpropagation and gradient descent?

Backpropagation finds out how much each weight added to the mistake. Gradient descent then changes the weights in small steps to make the mistake smaller.

With one neuron, it’s easy to see which weight to fix. With many layers, it isn’t. A [paper from 1986](https://www.nature.com/articles/323533a0) made backpropagation famous as an answer to that.

Think of a shower with a tap that’s hard to set:

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Word</th><th>What it means</th><th>In the shower</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Loss function</th><td>Measures how far the answer is from the right one</td><td>How far the water is from nice and warm</td></tr>
    <tr><th scope="row">Backpropagation</th><td>Finds each weight's part in the mistake</td><td>Which tap made it too cold</td></tr>
    <tr><th scope="row">Gradient descent</th><td>Changes the weights in small steps to lower the loss</td><td>You turn the tap a little and feel again</td></tr>
    <tr><th scope="row">Learning rate</th><td>Sets the size of each step</td><td>Turn too far, and it jumps from ice to fire</td></tr>
  </tbody>
</table>
</div>

A large network repeats this for billions of weights. That’s why companies train on GPUs. These chips can do many small calculations at the same time.

## Is a neural network like a human brain?

A neural network is only a little like a human brain. The brain gave it the name and the first idea, but the network is math, not biology.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Question</th><th>Your brain</th><th>A neural network</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">What is a neuron?</th><td>A living cell</td><td>A small calculation</td></tr>
    <tr><th scope="row">How does it send signals?</th><td>With electricity and chemicals</td><td>With numbers</td></tr>
    <tr><th scope="row">How many kinds are there?</th><td>Very many, and each one is a bit different</td><td>Usually a few simple kinds</td></tr>
    <tr><th scope="row">When does it learn?</th><td>All your life</td><td>Mostly in training. After that, the weights are usually frozen</td></tr>
  </tbody>
</table>
</div>

Your brain has about [86 billion neurons and 100 trillion connections](https://www.quantamagazine.org/ai-is-nothing-like-a-brain-and-thats-ok-20250430/), and it runs on roughly 20 watts. That’s less than many old light bulbs. So a network with billions of weights isn’t “almost a brain”. The two numbers count different things.

## What are the main types of neural networks?

The main types are feedforward networks, convolutional networks, recurrent networks and transformers. They all use neurons, layers and weights, but they connect them in different ways.

<div class="table-scroll">
<table>
  <thead>
    <tr><th>Type</th><th>Good at</th><th>Where you may meet it</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Feedforward network</th><td>Simple decisions, one way from input to output</td><td>Our sprinkler</td></tr>
    <tr><th scope="row">Convolutional network (CNN)</th><td>Pictures</td><td>Photo search, medical scans</td></tr>
    <tr><th scope="row">Recurrent network (RNN)</th><td>Things in order, like sound or text</td><td>Older voice and translation tools</td></tr>
    <tr><th scope="row">Transformer</th><td>Long texts, and also pictures and sound</td><td>Chatbots</td></tr>
  </tbody>
</table>
</div>

Two examples from real products: Google Translate [moved to neural networks](https://blog.google/products/translate/found-translation-more-accurate-fluent-sentences-google-translate/) in 2016. And Apple says that Face ID uses them to [notice tricks like masks](https://support.apple.com/en-us/102381).

## Is ChatGPT a neural network?

Yes, the model inside ChatGPT is a neural network. It’s a transformer, trained to guess the next piece of text. This kind of model is called a [large language model](/learn/what-is-an-llm/).

The app around it has more parts, like web search and safety filters. Our guide shows [how ChatGPT writes an answer](/learn/how-does-chatgpt-work/).

### Is every AI a neural network?

No, not every AI is a neural network. Some AI follows written rules, and some uses other learning methods, like decision trees.

These methods can even be the better choice. A [study from 2022](https://arxiv.org/abs/2207.08815) compared them on 45 sets of data in tables. On medium-sized tables, tree-based models beat neural networks, and they were faster. Neural networks are strongest with text, pictures and sound.

## Why are neural networks called a black box?

Neural networks are called a black box because you can see every number inside and still not know why they gave an answer.

With three weights, you can explain the sprinkler. With 117 billion, you can’t. One weight alone says almost nothing.

This matters when a network fails. In a [study from 2018](https://arxiv.org/abs/1707.08945), researchers from the University of Michigan and other schools put black and white stickers on a real stop sign. A person still sees a stop sign. But the network they tested got it wrong in 84.8% of the video frames from a moving car. **It had learned something about stop signs, but not what we see.**

Researchers are trying to open the box. This field is called interpretability. In October 2026, Nick Cammarata from the startup Goodfire [reported](https://singularityhub.com/2026/10/26/is-ai-really-a-black-box-neural-networks-may-be-easier-to-understand-than-we-thought/) that about 90% of the neurons in one language model follow one main idea. These are early results, and other experts want stricter tests.

### How can you check an answer from a black box?

You can check it from the outside. You can’t read the weights, but you can find out what counts for the answer.

This is my manual check when an AI answer matters:

1. **I write my own answer first.** Two lines are enough. If I read the AI’s answer first, it’s hard to think of another one.
2. **I take out one fact and ask again in a new chat.** If the answer stays the same, that fact had little weight.
3. **I add a fact that shouldn’t count.** I may write that I’m tired, or that it’s Monday. If the advice turns around, I don’t use it.
4. **I don’t take its reasons as proof.** When a chatbot explains itself, it writes one more text. It doesn’t show me its weights.

Chatbots also change their words on their own, so I ask twice before I decide. For facts and numbers, follow our steps for [checking AI output](/use-ai/how-to-check-ai-output/).

## How can you try a neural network without code?

You can try a neural network without code in [TensorFlow Playground](https://playground.tensorflow.org/), a free page that trains a small one in your browser. Its job is to separate blue dots from orange dots.

1. **Press play.** The background turns blue and orange while the network learns. Thicker lines are stronger weights.
2. **Take away all hidden layers and play again.** Now it can’t draw a circle around the blue dots. It can only split the page with a straight line.
3. **Put one layer back.** It has two neurons, and you get a stripe through the middle. Add a third neuron, and the color closes around the blue dots.

The stripe is our soil sensor again: too much on one side, too much on the other, and fine in the middle. If a word on the page is new to you, let AI [explain it step by step](/use-ai/learn/).

Or take the pencil again. The soil is dry, tomorrow will be cool, and it will rain tonight. Does our sprinkler turn on? You get 3 − 2 = 1, so it stays off. You just did by hand what a neural network does.

I’m Parsa Abbasi, an AI builder who focuses on SEO and marketing, and I work with AI every day.
