// Homepage copy and data. Items marked [Placeholder] or "sample" must be
// replaced with real Bitrock content before launch.

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Case Studies", href: "#work" },
  { label: "Solutions", href: "#services" },
  { label: "Insights", href: "#insights" },
];

export const industries = [
  "Education & EdTech",
  "Food & Beverage",
  "Retail & FMCG",
  "Healthcare & Pharma",
  "Technology, Media & Telecom",
  "Automotive & Mobility",
  "BFSI",
  "Oil, Gas & Energy",
  "Professional Services",
];

export const statement =
  "We help multinationals, enterprises and growing businesses decide with confidence and plan with clarity, moving every engagement from evidence to insight to action.";

export const pillars = [
  {
    tag: "RESEARCH",
    title: "Market research",
    body: "We gather and verify market, customer and competitor data through primary and secondary research.",
  },
  {
    tag: "ANALYSE",
    title: "Data & analytics",
    body: "We turn raw data into insight through statistical analysis, modelling and clear visualisation.",
  },
  {
    tag: "STRATEGISE",
    title: "Corporate strategy",
    body: "We shape strategies, growth plans and roadmaps, and support teams as they execute them.",
  },
];

export type Capability = {
  title: string;
  short: string;
  desc: string;
  tags: string[];
};

export const capabilities: Capability[] = [
  {
    title: "Market Research & Intelligence",
    short: "research",
    desc: "Primary and secondary research that gives you an accurate, current picture of your market, customers and competitors.",
    tags: [
      "Market sizing (TAM, SAM, SOM)",
      "Consumer research",
      "Competitive intelligence",
      "Industry & PESTLE analysis",
      "Brand & pricing studies",
    ],
  },
  {
    title: "Data & Analytics",
    short: "analytics",
    desc: "We collect, structure and analyse data so your decisions rest on evidence, not instinct.",
    tags: [
      "Survey design & fieldwork",
      "Database building",
      "Predictive modelling",
      "BI dashboards & KPIs",
      "Segmentation",
      "Demand forecasting",
    ],
  },
  {
    title: "Corporate Strategy",
    short: "strategy",
    desc: "We help leadership teams set direction, allocate resources and plan for what comes next.",
    tags: [
      "Strategic planning & roadmaps",
      "Portfolio review",
      "Scenario planning",
      "Commercial due diligence",
      "M&A screening",
      "Board strategy briefs",
    ],
  },
  {
    title: "Growth & Go-to-Market",
    short: "growth",
    desc: "Strategies that take products, services and brands into new markets and new customer segments.",
    tags: [
      "Market entry",
      "GTM planning",
      "Pricing & positioning",
      "Feasibility studies",
      "New ventures",
      "Channel strategy",
    ],
  },
  {
    title: "Operations Optimisation",
    short: "operations",
    desc: "Evidence-based improvements that raise productivity, improve service and reduce cost.",
    tags: [
      "Process mapping",
      "Time & motion studies",
      "Capacity analysis",
      "Cost optimisation",
      "KPI frameworks",
    ],
  },
  {
    title: "Business Transformation",
    short: "transformation",
    desc: "Roadmaps that help organisations adopt new technology, data and ways of working.",
    tags: [
      "Digital roadmaps",
      "AI & automation assessments",
      "Solution selection",
      "Data governance",
      "Change management",
    ],
  },
];

export const problems = [
  {
    icon: "question",
    title: "Decisions on assumptions",
    body: "Capital is committed before anyone has checked the market.",
  },
  {
    icon: "eye-off",
    title: "Markets you can't see clearly",
    body: "Customers, rivals and demand shift faster than internal reports.",
  },
  {
    icon: "document",
    title: "Plans that stay on paper",
    body: "Strategy decks that never turn into a roadmap people can run.",
  },
  {
    icon: "trend-down",
    title: "Operations leaking value",
    body: "Hidden bottlenecks and costs that quietly hold back growth.",
  },
] as const;

export const benefits = [
  {
    key: "A",
    title: ["Decide on", "evidence"],
    body: "Replace assumptions with verified data and clear analysis before you commit time and capital.",
  },
  {
    key: "B",
    title: ["Sharper", "strategy"],
    body: "Clear priorities and a practical roadmap your leadership team can execute.",
  },
  {
    key: "C",
    title: ["Grow with", "confidence"],
    body: "Enter markets and launch offers backed by research and a tested go-to-market plan.",
  },
  {
    key: "D",
    title: ["Leaner", "operations"],
    body: "Find the bottlenecks and costs holding back productivity, and fix them.",
  },
  {
    key: "E",
    title: ["Modernise", "with purpose"],
    body: "Adopt digital, data and AI solutions where they create real business value.",
  },
  {
    key: "F",
    title: ["One partner,", "end to end"],
    body: "Research, analytics and strategy from one team, without building it in-house.",
    inverted: true,
  },
];

export const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We define the business question, the objectives and the decisions the work must support.",
    image: "/images/step-discover.jpg",
  },
  {
    n: "02",
    title: "Research",
    body: "We gather primary and secondary data, drawing on expert networks across sectors.",
    image: "/images/step-research.jpg",
  },
  {
    n: "03",
    title: "Analyse",
    body: "We validate, model and interpret the data to surface insight, gaps and opportunities.",
    image: "/images/step-analyse.jpg",
  },
  {
    n: "04",
    title: "Strategise",
    body: "We turn insight into clear recommendations, strategic options and a prioritised roadmap.",
    image: "/images/step-strategise.jpg",
  },
  {
    n: "05",
    title: "Implement",
    body: "We support execution with KPIs, progress reviews and periodic updates helping organisations stay on top.",
    image: "/images/step-implement.jpg",
  },
];

// SAMPLE FIGURES: replace with real numbers before launch.
export const stats = [
  { value: "120", suffix: "+", tag: "SAMPLE · ENGAGEMENTS", label: "research and strategy engagements delivered" },
  { value: "25", suffix: "k+", tag: "SAMPLE · RESPONDENTS", label: "people surveyed and interviewed in the field" },
  { value: "90", suffix: "%", tag: "SAMPLE · REPEAT CLIENTS", label: "of clients come back for a second engagement" },
  { value: "9", suffix: "", tag: "INDUSTRIES", label: "industries covered, from education to energy" },
];

export const engagementModels = [
  { title: "Project-based", body: "A defined scope and timeline." },
  { title: "Retainer", body: "Ongoing research and strategy support." },
  { title: "On-demand briefs", body: "Fast answers to focused questions." },
];

// DUMMY CASE STUDIES: replace before launch.
export const featuredCase = {
  meta: "FEATURED · F&B · 2026",
  metric: "[00%]",
  metricLabel: "[Result metric — placeholder]",
  title: "[Placeholder] Feasibility study and market entry plan for a new café format",
  image: "/images/case-featured.jpg",
};

export const caseStudies = [
  { sector: "EDUCATION", year: "2026", title: "[Placeholder] Student and parent study across a school network", type: "Customer & stakeholder study" },
  { sector: "RETAIL", year: "2025", title: "[Placeholder] Time and motion study for a quick-service outlet", type: "Operational efficiency review" },
  { sector: "ENERGY", year: "2025", title: "[Placeholder] Market assessment for a solar energy provider", type: "Market assessment report" },
  { sector: "INVESTORS", year: "2025", title: "[Placeholder] Commercial due diligence on a regional target", type: "Commercial due diligence" },
  { sector: "GCC", year: "2024", title: "[Placeholder] Market entry and GTM plan for the Middle East", type: "Market entry & GTM plan" },
];

export const industryDetails = [
  { name: "Education & EdTech", q: "Where is demand for our programmes heading, and who are we really competing with?", asks: ["Student & parent studies", "Market sizing", "Feasibility for new campuses"] },
  { name: "Food & Beverage", q: "Will a new outlet or format pay back in this location?", asks: ["Feasibility studies", "Time & motion studies", "Consumer research"] },
  { name: "Retail & FMCG", q: "Which products, prices and channels should we prioritise?", asks: ["Pricing & positioning", "Customer segmentation", "Channel strategy"] },
  { name: "Healthcare & Pharma", q: "How big is this therapy area, and how do we reach it?", asks: ["Market assessment", "Competitive intelligence", "Go-to-market planning"] },
  { name: "Technology, Media & Telecom", q: "Is there a market for this product, and how do we launch it?", asks: ["Market entry strategy", "Demand forecasting", "GTM planning"] },
  { name: "Automotive & Mobility", q: "How will customers move, and where should we invest?", asks: ["Industry analysis", "Scenario planning", "Investment screening"] },
  { name: "BFSI", q: "Which segments are underserved, and what do they need?", asks: ["Customer research", "Segmentation & profiling", "Commercial due diligence"] },
  { name: "Oil, Gas & Energy", q: "Where is the energy transition creating real demand?", asks: ["Market assessment", "Country & PESTLE analysis", "Strategic roadmaps"] },
  { name: "Professional Services", q: "How do we grow without losing what clients value?", asks: ["Satisfaction studies", "Portfolio review", "Process redesign"] },
];

export const regions = [
  { name: "South Asia", note: "HQ · COLOMBO" },
  { name: "Middle East & GCC" },
  { name: "Europe" },
  { name: "The Americas" },
];

// PLACEHOLDER ARTICLES
export const articles = [
  { kind: "ESSAY", read: "8 MIN", title: "[Placeholder] What feasibility studies get wrong about demand", image: "/images/article-1.jpg" },
  { kind: "BRIEF", read: "4 MIN", title: "[Placeholder] Sizing a market in a week: TAM, SAM and SOM in practice", image: "/images/article-2.jpg" },
  { kind: "INDUSTRY NOTE", read: "6 MIN", title: "[Placeholder] Five signals reshaping education in South Asia", image: "/images/article-3.jpg" },
];

export const footerColumns = [
  {
    title: "Solutions",
    links: [
      { label: "Market Research", href: "#services" },
      { label: "Data & Analytics", href: "#services" },
      { label: "Corporate Strategy", href: "#services" },
      { label: "Growth & GTM", href: "#services" },
      { label: "Operations", href: "#services" },
      { label: "Transformation", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Case Studies", href: "#work" },
      { label: "Solutions", href: "#services" },
      { label: "Insights", href: "#insights" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export const contact = {
  address: ["10 Raymond Road,", "Nugegoda, Sri Lanka"],
  phone: "+94 76 600 1064",
  phoneHref: "tel:+94766001064",
  email: "info@thisisbitrock.com",
};

export const socials = [
  { label: "LinkedIn", short: "in", href: "#top" },
  { label: "Facebook", short: "f", href: "#top" },
  { label: "Instagram", short: "ig", href: "#top" },
  { label: "X", short: "X", href: "#top" },
];
