export const themes = [
  {
    id: "money",
    label: "Money",
    affirmations: [
      { level: "grounded", tone: "direct", text: "I can build useful skills and charge fairly for them." },
      { level: "neutral", tone: "gentle", text: "I can learn to meet money decisions with more clarity." },
      { level: "bold", tone: "encouraging", text: "I am building skills and habits that can give me more choices." },
    ],
    prompt: "Where am I avoiding a conversation, follow-up, or number that deserves attention?",
    action: "Send one invoice or follow-up, or review seven days of spending.",
    block: "Wanting more money makes me greedy.",
    reframe: "Earning fairly can support stability and give me more choices.",
    evidence: "A bill reviewed, a price discussed, or a question asked.",
  },
  {
    id: "career",
    label: "Career & business",
    affirmations: [
      { level: "grounded", tone: "encouraging", text: "Clear work creates trust faster than perfection." },
      { level: "neutral", tone: "direct", text: "A useful first version gives me something real to improve." },
      { level: "bold", tone: "gentle", text: "I am building a body of work that reflects what matters to me." },
    ],
    prompt: "What single deliverable would make this week feel meaningful?",
    action: "Work on a rough draft for 15 minutes before checking messages.",
    block: "If I cannot do it perfectly, I should wait.",
    reframe: "A first version gives me something real to improve.",
    evidence: "A draft started, feedback requested, or application submitted.",
  },
  {
    id: "confidence",
    label: "Confidence",
    affirmations: [
      { level: "grounded", tone: "gentle", text: "I do not need to feel ready before I begin." },
      { level: "neutral", tone: "encouraging", text: "I can improve through practice without comparing timelines." },
      { level: "bold", tone: "direct", text: "I am building the confidence to pursue bigger opportunities." },
    ],
    prompt: "What am I calling a flaw that might simply need more practice?",
    action: "Spend 10 minutes practicing one thing you have been postponing.",
    block: "Other people are naturally better than me.",
    reframe: "I can improve through practice without comparing timelines.",
    evidence: "An attempt made, a question asked, or a skill practiced.",
  },
  {
    id: "calm",
    label: "Calm & focus",
    affirmations: [
      { level: "grounded", tone: "calm", text: "I can give one thing my attention at a time." },
      { level: "neutral", tone: "direct", text: "A short period of focus can help me move one thing forward." },
      { level: "bold", tone: "encouraging", text: "I can create more room for thoughtful, focused work." },
    ],
    prompt: "What can wait until tomorrow without serious consequences?",
    action: "Silence nonessential notifications for 25 minutes and work on one item.",
    block: "If I stop monitoring everything, something will go wrong.",
    reframe: "A short period of focused attention can be useful; I can check back afterward.",
    evidence: "A task finished, a distraction postponed, or a break taken.",
  },
  {
    id: "relationships",
    label: "Relationships & boundaries",
    affirmations: [
      { level: "grounded", tone: "direct", text: "A clear no can protect my time and my relationships." },
      { level: "neutral", tone: "gentle", text: "I can share my limits with care, even when it feels uncomfortable." },
      { level: "bold", tone: "encouraging", text: "I am building relationships where honest boundaries can belong." },
    ],
    prompt: "Where am I saying yes mainly to avoid an uncomfortable conversation?",
    action: "Draft one kind, direct boundary message before replying.",
    block: "Setting a boundary makes me selfish.",
    reframe: "Communicating my limits gives others clearer information about what I can offer.",
    evidence: "A need named, a boundary communicated, or a thoughtful pause.",
  },
  {
    id: "wellbeing",
    label: "Health & wellbeing",
    affirmations: [
      { level: "grounded", tone: "gentle", text: "Small, supportive choices are worth making." },
      { level: "neutral", tone: "calm", text: "I can notice what support would be useful to me today." },
      { level: "bold", tone: "encouraging", text: "I am making space for care that fits my real life." },
    ],
    prompt: "What would help me feel a little more supported today?",
    action: "Take a short walk, drink water, rest, or make an appointment you have been putting off.",
    block: "If I cannot follow a perfect routine, there is no point.",
    reframe: "A manageable choice still counts, even when my routine is imperfect.",
    evidence: "A break taken, a need recognized, or support requested.",
    note: "This reflection is not a substitute for individualized medical advice.",
  },
  {
    id: "learning",
    label: "Learning & creativity",
    affirmations: [
      { level: "grounded", tone: "encouraging", text: "I can make something imperfect and learn from it." },
      { level: "neutral", tone: "gentle", text: "Exploration can be part of learning, not a test I must pass." },
      { level: "bold", tone: "direct", text: "I am making room to explore ideas and grow through practice." },
    ],
    prompt: "What idea would be fun to explore without judging the result?",
    action: "Spend 10 minutes sketching, writing, experimenting, or practicing.",
    block: "I need to be talented before I start.",
    reframe: "Exploration is part of learning, not a test I must pass.",
    evidence: "An experiment completed, a question discovered, or an idea recorded.",
  },
  {
    id: "rest",
    label: "Rest & recovery",
    affirmations: [
      { level: "grounded", tone: "calm", text: "Rest is a valid way to care for myself." },
      { level: "neutral", tone: "gentle", text: "My needs matter even when my list is unfinished." },
      { level: "bold", tone: "encouraging", text: "I am learning to make room for rest without earning it first." },
    ],
    prompt: "What kind of rest would be realistic for me today?",
    action: "Schedule a short break or reduce one nonessential commitment.",
    block: "I have to earn rest by finishing everything.",
    reframe: "My needs matter even when my list is unfinished.",
    evidence: "A break protected, a limit respected, or a task deferred.",
  },
];

export const levels = [
  { id: "grounded", label: "Grounded", description: "Easy to consider in the present." },
  { id: "neutral", label: "Neutral", description: "Open-minded, without demanding certainty." },
  { id: "bold", label: "Bold", description: "Aspirational, without promising an outcome." },
];

export const tones = [
  { id: "calm", label: "Calm" },
  { id: "gentle", label: "Gentle" },
  { id: "encouraging", label: "Encouraging" },
  { id: "direct", label: "Direct" },
];

export const emptyAppData = {
  goals: [],
  sessions: [],
  favorites: [],
  hiddenAffirmations: [],
  customAffirmations: {},
  settings: { theme: "confidence", level: "grounded", tone: "gentle", duration: 2, currency: "INR", reminders: false },
};
