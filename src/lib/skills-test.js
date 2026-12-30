// The AI Skills Test: rounds, levels, question picking and scoring.
//
// The questions live in src/data/skills-test-bank.json, in four levels:
//   beginner, literate, fluent and native, with 50 questions each.
// Each question has id, t (topic), q (question), o (three options, the first
// one is right), u (a page to read) and e (the explanation shown on the result page).
//
// A test is 40 questions: 10 drawn from each level, one level per round.
// Options are shown in random order, with "I'm not sure" (worth 0) always last.
// A right answer is worth 1, 2, 3 or 4 points by round, so 100 points in all.
// A round is passed with 7 or more right out of 10. The level comes from the
// rounds passed, not from the total score.

// name, level in the bank, points per right answer, intro on the gate
export const ROUNDS = [
  ["Beginner", "beginner", 1, "Ten questions about what AI is, and what it isn't."],
  ["AI literate", "literate", 2, "Ten questions about getting useful answers and spotting bad ones."],
  ["AI fluent", "fluent", 3, "Ten questions about why AI behaves the way it does."],
  ["AI native", "native", 4, "Ten questions about building, testing and controlling work with AI. Take your time."],
];

export const RING_LINES = [
  "10 questions about what AI is",
  "10 questions about getting good answers",
  "10 questions about why AI behaves as it does",
  "10 questions about building and testing with AI",
];

// right answers out of 10 needed to pass a round
export const PASS = 7;

export const TOPICS = {
  use: ["Using AI well", "/use-ai/work/"],
  check: ["Checking AI output", "/use-ai/how-to-check-ai-output/"],
  how: ["How AI works", "/learn/how-does-chatgpt-work/"],
  sys: ["AI systems and agents", "/learn/how-ai-agents-work/"],
  safe: ["Safety and privacy", "/news/prompt-injection-still-breaks-ai-agents/"],
};

// name, text, button label, button link
export const LV = [
  ["Beginner", "You're at the start, and that's a good place to be. You don't need technical knowledge. Learn the few basic ideas first, then try AI on one small task.", "Start with the basics", "/learn/"],
  ["AI literate", "You know the basics and can use AI for simple tasks. Your next step is trust: knowing which answers you can use and which you need to check.", "Learn to check AI output", "/use-ai/how-to-check-ai-output/"],
  ["AI fluent", "You understand AI and you know how to get good results. Now move from single prompts to work you can repeat in your own job.", "Choose the guide for your job", "/use-ai/#by-job"],
  ["AI native", "AI is part of how you work. You know how it works, you test it, and you know what to keep for yourself. Now improve one process, and help someone else learn.", "Improve your workflows", "/use-ai/operations/"],
];

export const shuffle = (a, rnd = Math.random) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// how many questions of each topic a test draws from each level
const QUOTA = {
  beginner: { how: 3, use: 2, check: 2, safe: 2, sys: 1 },
  literate: { use: 3, check: 3, safe: 2, how: 1, sys: 1 },
  fluent: { how: 4, sys: 2, check: 2, safe: 1, use: 1 },
  native: { sys: 4, check: 3, safe: 1, use: 1, how: 1 },
};

/**
 * Draw 10 questions from one level, avoiding ones already seen until the bank runs low.
 * With 50 questions a level, the first five tests never repeat a question.
 * If a topic runs out, the rest are filled from the same level.
 */
export function draw(bank, level, seen, rnd = Math.random) {
  let pool = shuffle(bank[level].filter((q) => !seen.has(q.id)), rnd);
  if (pool.length < 10) {
    bank[level].forEach((q) => seen.delete(q.id));
    pool = shuffle(bank[level], rnd);
  }
  const out = [];
  for (const [t, n] of Object.entries(QUOTA[level])) out.push(...pool.filter((q) => q.t === t).slice(0, n));
  for (const q of pool) if (out.length < 10 && !out.includes(q)) out.push(q);
  out.forEach((q) => seen.add(q.id));
  return shuffle(out, rnd);
}

/**
 * A fresh test. Each entry: question id, round, and the order its options are
 * shown in (-1 is "I'm not sure", always last).
 */
export function newTest(bank, seen, rnd = Math.random) {
  const pick = ROUNDS.map((r) => draw(bank, r[1], seen, rnd));
  return {
    i: 0,
    gate: true,
    a: Array(40).fill(null),
    q: pick.flatMap((l, r) => l.map((q) => ({ id: q.id, r, ord: shuffle([0, 1, 2], rnd).concat(-1) }))),
  };
}

/** Points for one answer: option 0 is right and earns the round's points. */
export const pts = (q, a) => (a === 0 ? ROUNDS[q.r][2] : 0);

/**
 * Score a finished test. rs: points per round; right: right answers per round.
 * Everyone starts as Beginner. AI literate needs rounds 1 and 2 passed,
 * AI fluent rounds 1 to 3, AI native all four. next: the first round still to
 * pass for the next level (-1 for AI native).
 */
export function grade(q, a) {
  const rs = [0, 0, 0, 0];
  q.forEach((x, i) => (rs[x.r] += pts(x, a[i])));
  const total = rs.reduce((s, x) => s + x);
  const right = rs.map((p, k) => p / ROUNDS[k][2]);
  const next = right.findIndex((n) => n < PASS);
  const passed = next < 0 ? 4 : next;
  const l = Math.max(0, passed - 1);
  return { rs, right, total, l, next };
}
