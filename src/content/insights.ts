// DUMMY ARTICLES: invented titles, summaries, dates and photos for layout only.
// Replace every entry with real Bitrock articles before launch.
// Shared by the homepage Insights section and the /insights page.
// Keep the list newest first: the first entry is the lead article.

export type ArticleKind = "Essay" | "Brief" | "Industry note" | "Guide";

export type Article = {
  slug: string;
  kind: ArticleKind;
  /** Reading time in minutes. */
  read: number;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  title: string;
  summary: string;
  image: string;
};

export const articles: Article[] = [
  {
    slug: "what-feasibility-studies-get-wrong-about-demand",
    kind: "Essay",
    read: 8,
    date: "2026-11-26",
    title: "What feasibility studies get wrong about demand",
    summary:
      "Most feasibility studies size the market and stop there. The harder question is who will switch, how quickly, and what it will take to make them.",
    image: "/images/article-1.jpg",
  },
  {
    slug: "sizing-a-market-in-a-week",
    kind: "Guide",
    read: 6,
    date: "2026-11-12",
    title: "Sizing a market in a week: TAM, SAM and SOM in practice",
    summary:
      "A working method for a fast, defensible market size, and the three shortcuts that quietly inflate the numbers.",
    image: "/images/article-2.jpg",
  },
  {
    slug: "five-signals-reshaping-education-in-south-asia",
    kind: "Industry note",
    read: 6,
    date: "2026-10-29",
    title: "Five signals reshaping education in South Asia",
    summary:
      "Enrolment patterns, fee sensitivity and the rise of hybrid learning: what we are seeing across school and university projects.",
    image: "/images/article-3.jpg",
  },
  {
    slug: "survey-sample-sizes-that-hold-up",
    kind: "Brief",
    read: 4,
    date: "2026-10-15",
    title: "Survey sample sizes that hold up in the boardroom",
    summary:
      "How many responses is enough? A short guide to sample sizes, margins of error and when a smaller sample is the right call.",
    image: "/images/step-research.jpg",
  },
  {
    slug: "reading-a-due-diligence-report",
    kind: "Guide",
    read: 7,
    date: "2026-09-30",
    title: "How to read a commercial due diligence report",
    summary:
      "The five pages that matter, the assumptions to test first, and the questions to put to the team that wrote it.",
    image: "/images/step-strategise.jpg",
  },
  {
    slug: "quick-service-wait-times",
    kind: "Brief",
    read: 3,
    date: "2026-09-16",
    title: "Where quick-service restaurants lose their minutes",
    summary:
      "Lessons from time and motion studies: the hand-offs, layouts and peak-hour habits that add up to long waits.",
    image: "/images/case-featured.jpg",
  },
  {
    slug: "rooftop-solar-who-buys-first",
    kind: "Industry note",
    read: 5,
    date: "2026-08-28",
    title: "Rooftop solar: who buys first, and why",
    summary:
      "Early adopters in commercial solar are not who most providers expect. What segmentation work tells us about the first wave.",
    image: "/images/step-analyse.jpg",
  },
  {
    slug: "from-report-to-roadmap",
    kind: "Essay",
    read: 9,
    date: "2026-08-07",
    title: "From report to roadmap: why good research still goes unused",
    summary:
      "Research rarely fails on the evidence. It fails in the hand-off to the people who have to act on it. How to close that gap.",
    image: "/images/step-implement.jpg",
  },
  {
    slug: "kpis-that-survive-the-first-quarter",
    kind: "Brief",
    read: 4,
    date: "2026-07-22",
    title: "KPIs that survive the first quarter",
    summary:
      "Most implementation KPIs are abandoned within months. A short checklist for measures teams actually keep tracking.",
    image: "/images/step-discover.jpg",
  },
  {
    slug: "entering-the-gcc-from-sri-lanka",
    kind: "Essay",
    read: 10,
    date: "2026-07-03",
    title: "Entering the GCC from Sri Lanka: what the numbers miss",
    summary:
      "Market data makes the Gulf look straightforward. Partners, licensing and buyer expectations tell a more careful story.",
    image: "/images/banner.jpg",
  },
];

export const leadArticle = articles[0];

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** "26 NOV 2026" */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
