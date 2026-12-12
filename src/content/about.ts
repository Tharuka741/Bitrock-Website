// About page copy. Hero, Who we are and the principles use the wording from
// the user's mockups; vision and mission are confirmed. Photos are
// placeholders (reused homepage images). Stats are shared with the homepage
// (see home.ts).

export const aboutHero = {
  intro:
    "Bitrock is a market research and corporate strategy firm based in Colombo, Sri Lanka. We help businesses understand their markets, make better decisions and plan their growth.",
  image: { src: "/images/step-discover.jpg", tag: "NUGEGODA · COLOMBO · 6.87° N" },
};

export const whoWeAre = {
  lead: "We help businesses decide with confidence and plan with clarity.",
  body: [
    "We help multinationals, enterprises and growing businesses understand their markets, make better decisions and turn those decisions into clear strategic plans.",
    "We pair rigorous research and data analytics with practical strategy work, so every engagement moves from evidence to insight to action, ending in a plan the leadership team can execute.",
    "Bitrock is also the project and insights arm of Lyceum Global Holdings (LGH). We lead market research, feasibility studies and strategic projects for the group's companies, and bring that hands-on experience of building and growing businesses to every client we work with.",
  ],
  // Shown in order as a scrolling strip: wide, portrait, wide, portrait.
  photos: [
    { src: "/images/step-research.jpg", caption: "FIELDWORK · INTERVIEW IN PROGRESS", shape: "wide" },
    { src: "/images/step-strategise.jpg", caption: "WORKSHOP WALL", shape: "portrait" },
    { src: "/images/step-analyse.jpg", caption: "ANALYSIS AT THE DESK", shape: "wide" },
    { src: "/images/step-implement.jpg", caption: "PROGRESS REVIEW", shape: "portrait" },
  ] as const,
};

export const vision =
  "To be the most trusted partner for evidence-led decisions in South Asia and the markets beyond.";

export const mission =
  "To give every client the evidence, insight and strategy to decide with confidence, and to stay with them as they act on it.";

export const values = [
  { title: "Confidentiality and integrity", body: "Your data and plans stay with us." },
  { title: "Evidence first", body: "Every figure is sourced and cross-checked." },
  { title: "Decision-focused", body: "We answer the question that drives your next move." },
  { title: "Actionable", body: "Our work ends in a plan, not just a report." },
];
