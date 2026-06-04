export const brand = {
  name: "Decisions",
  productName: "ClearCall",
  descriptor: "Decisions function",
  platform: "A function of the Company Brain",
  tagline: "The call you make. The outcome you learn.",
  subline:
    "Executive decision layer inside Company Brain — structured under pressure, researched before commit, reviewed when reality answers.",
} as const;

export const motivationalLines = [
  {
    line: "Clarity is the only leverage that compounds under pressure.",
    author: "ClearCall Command",
  },
  {
    line: "The decision you don't record is the regret you'll repeat.",
    author: "Operator doctrine",
  },
  {
    line: "Judgment isn't luck. It's reviewed outcomes, stacked over time.",
    author: "Founder intelligence",
  },
  {
    line: "When the stakes are high, fuzzy thinking is the most expensive line item.",
    author: "Executive brief",
  },
  {
    line: "Your next breakthrough isn't more data — it's a better call, documented.",
    author: "ClearCall",
  },
  {
    line: "CEOs don't need more opinions. They need a memory of what actually worked.",
    author: "Decision science",
  },
] as const;

export const authPrompts = {
  login: {
    eyebrow: "Sign in",
    title: "Resume your decision record",
    subtitle: "Every logged call. Every scheduled review. One place that remembers what your calendar won't.",
  },
  signup: {
    eyebrow: "Create account",
    title: "Build judgment that compounds",
    subtitle: "Founders who review outcomes outperform founders who only move fast.",
  },
} as const;

export const frameworks = [
  {
    id: "ICE",
    name: "ICE scoring",
    summary: "Impact × confidence × ease — force a numeric comparison when options look equally attractive on slides.",
  },
  {
    id: "PROS_CONS",
    name: "Pros / cons",
    summary: "Classic tradeoff mapping with structured options so the debate survives the meeting room.",
  },
  {
    id: "REVERSIBILITY",
    name: "Reversibility check",
    summary: "Classify one-way vs two-way doors, spell reversal cost, and define early signals before you commit.",
  },
  {
    id: "FREEFORM",
    name: "Freeform journal",
    summary: "Narrative capture when the decision is political, cultural, or too early to score.",
  },
] as const;

export const faqItems = [
  {
    q: "What is a decision call?",
    a: "A logged judgment under pressure: context, framework, chosen path, confidence, and a scheduled review date when reality can answer.",
  },
  {
    q: "Why schedule reviews?",
    a: "Calendars forget. ClearCall pings your future self to record GREAT / OK / REGRET / TOO_EARLY so judgment compounds instead of anecdotes.",
  },
  {
    q: "Can I edit after logging?",
    a: "Yes, until an outcome is recorded. Completed calls are immutable — archive and log a successor if the story changed.",
  },
  {
    q: "Is my data private?",
    a: "Decisions are scoped to your account. We do not train models on your journal. See Security and Privacy for detail.",
  },
] as const;

export const marketingPages = {
  features: {
    eyebrow: "Product",
    title: "Every framework operators actually use",
    subtitle:
      "ICE for prioritization, pros/cons for debate, reversibility for one-way doors, and freeform for the calls that do not fit a spreadsheet.",
  },
  about: {
    eyebrow: "About",
    title: "Judgment infrastructure for people who ship",
    subtitle:
      "ClearCall exists because the most expensive mistakes are not missing data — they are unrecorded decisions and unreviewed outcomes.",
  },
  security: {
    eyebrow: "Security",
    title: "Your decision record stays yours",
    subtitle:
      "Tenant isolation by user ID, bcrypt credentials, rate limits on auth, and defense-in-depth on every mutation.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Talk to the team",
    subtitle: "Enterprise pilots, security reviews, and product feedback — we read every note from operators in the field.",
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy policy",
    subtitle: "How ClearCall handles account data, decision content, and cookies on this demo deployment.",
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms of service",
    subtitle: "The rules for using ClearCall on this demo environment.",
  },
  help: {
    eyebrow: "Help",
    title: "Operator guide",
    subtitle: "Frameworks, review cadence, archives, and habits that make your decision layer trustworthy.",
  },
} as const;
