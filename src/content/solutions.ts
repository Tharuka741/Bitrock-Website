// Solutions page copy, from the "Solutions" design (project/Solutions.dc.html).
// Photos are reused Unsplash placeholders; the design calls for renders
// (rock strata, aerial grid, road junction, coastline, production line, lit stone).

export type Stage = "UNDERSTAND" | "DECIDE" | "GROW" | "IMPROVE" | "MODERNISE";

export type Solution = {
  /** Anchor on /solutions, e.g. /solutions#data-analytics. */
  id: string;
  title: string;
  /** Short name for the footer. */
  short: string;
  tagline: string;
  stage: Stage;
  intro: string;
  deliverables: string[];
  engagement: { title: string; body: string };
  image: string;
};

export const solutions: Solution[] = [
  {
    id: "market-research",
    title: "Market Research & Intelligence",
    short: "Market Research",
    tagline: "Where to play, who buys, and who you're up against.",
    stage: "UNDERSTAND",
    intro:
      "Primary and secondary research that gives you an accurate, current picture of your market, customers and competitors.",
    deliverables: [
      "Market sizing (TAM, SAM, SOM)",
      "Consumer and customer research",
      "Competitive intelligence and benchmarking",
      "Industry and sector analysis",
      "Country and PESTLE analysis",
      "Brand, pricing and satisfaction studies",
    ],
    engagement: {
      title: "Market assessment reports",
      body: "Size, structure, growth drivers and competitive landscape of a market or sector.",
    },
    image: "/images/new/market research.png",
  },
  {
    id: "data-analytics",
    title: "Data & Analytics",
    short: "Data & Analytics",
    tagline: "Decisions that rest on evidence, not instinct.",
    stage: "UNDERSTAND",
    intro: "We collect, structure and analyse data so your decisions rest on evidence, not instinct.",
    deliverables: [
      "Survey design, fieldwork and analytics",
      "Data collection and database building",
      "Statistical analysis and predictive modelling",
      "BI dashboards and KPI reporting",
      "Customer segmentation and profiling",
      "Demand forecasting",
    ],
    engagement: {
      title: "Customer and stakeholder studies",
      body: "Surveys, interviews and focus groups with customers, students, employees or partners.",
    },
    image: "/images/new/data analytics.png",
  },
  {
    id: "corporate-strategy",
    title: "Corporate Strategy",
    short: "Corporate Strategy",
    tagline: "Where to go next, and what to put behind it.",
    stage: "DECIDE",
    intro: "We help leadership teams set direction, allocate resources and plan for what comes next.",
    deliverables: [
      "Strategic planning and roadmaps",
      "Business model and portfolio review",
      "Scenario planning and risk assessment",
      "Commercial due diligence",
      "Partnership, M&A and investment screening",
      "Board and leadership strategy briefs",
    ],
    engagement: {
      title: "Commercial due diligence",
      body: "An independent view of a target's market, position and growth outlook for investors.",
    },
    image: "/images/new/corporate.png",
  },
  {
    id: "growth-go-to-market",
    title: "Growth & Go-to-Market",
    short: "Growth & GTM",
    tagline: "New markets, new segments, and a plan to win them.",
    stage: "GROW",
    intro: "Strategies that take products, services and brands into new markets and new customer segments.",
    deliverables: [
      "Market entry and expansion strategy",
      "Go-to-market (GTM) planning",
      "Pricing and positioning strategy",
      "Feasibility studies and business cases",
      "New product and venture development",
      "Sales channel and partner strategy",
    ],
    engagement: {
      title: "Market entry and GTM plans",
      body: "Where to play, how to win and the route to market for a new city, country or segment.",
    },
    image: "/images/new/go to market.png",
  },
  {
    id: "operations-optimisation",
    title: "Operations Optimisation",
    short: "Operations",
    tagline: "More output and better service, for less.",
    stage: "IMPROVE",
    intro: "Evidence-based improvements that raise productivity, improve service and reduce cost.",
    deliverables: [
      "Process mapping and redesign",
      "Time and motion studies",
      "Productivity and capacity analysis",
      "Cost optimisation",
      "KPI and performance frameworks",
      "Supply chain and service efficiency",
    ],
    engagement: {
      title: "Operational efficiency reviews",
      body: "On-site studies that reveal bottlenecks, cost drivers and productivity gains.",
    },
    image: "/images/new/operations.png",
  },
  {
    id: "business-transformation",
    title: "Business Transformation & Modern Solutions",
    short: "Transformation",
    tagline: "A roadmap for the technology and ways of working ahead.",
    stage: "MODERNISE",
    intro: "Roadmaps that help organisations adopt new technology, data and ways of working.",
    deliverables: [
      "Digital transformation roadmaps",
      "AI and automation opportunity assessments",
      "Technology and solution selection",
      "Data strategy and governance",
      "Change management support",
      "Implementation support and tracking",
    ],
    engagement: {
      title: "Transformation roadmaps",
      body: "A phased plan for the technology, data and people changes that create real business value.",
    },
    image: "/images/new/business transformations.png",
  },
];

/** "Where we help": the four needs clients come with, and the solutions for each. */
export const helpNeeds = [
  { name: "Understand", line: "the market, the customer and the competition.", icon: "search", solutions: [0, 1] },
  { name: "Decide", line: "on a direction, and what to put behind it.", icon: "compass", solutions: [2] },
  { name: "Grow", line: "into new markets, segments and channels.", icon: "trend", solutions: [3] },
  {
    name: "Improve & modernise",
    line: "how the business runs, and get it ready for what is next.",
    icon: "cycle",
    solutions: [4, 5],
  },
] as const;

export const methods = [
  {
    label: "RESEARCH METHODS",
    items: [
      "Desk and secondary research",
      "Quantitative surveys",
      "In-depth interviews (IDIs)",
      "Focus groups (FGDs)",
      "Expert interviews",
      "Field observation and mystery shopping",
    ],
  },
  {
    label: "STRATEGY FRAMEWORKS",
    items: [
      "PESTLE and Porter's Five Forces",
      "SWOT and benchmarking",
      "TAM, SAM, SOM sizing",
      "Segmentation and journey mapping",
      "Ansoff and BCG matrices",
    ],
  },
];

export const engagementModels = [
  { title: "Project-based", body: "A defined scope and timeline, built around one decision.", bestFor: "A SPECIFIC QUESTION" },
  { title: "Retainer", body: "Ongoing research and strategy support as your plans evolve.", bestFor: "CONTINUOUS INSIGHT" },
  { title: "On-demand briefs", body: "Fast answers to focused questions, when you need them.", bestFor: "QUICK DECISIONS" },
];
