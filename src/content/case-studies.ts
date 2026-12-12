// DUMMY CASE STUDIES: invented clients, figures and photos for layout only.
// Replace every entry with real, approved Bitrock work before launch.
// Shared by the homepage section and the /case-studies page.

export type CaseStudy = {
  slug: string;
  /** Full industry name, matching `industries` in home.ts. */
  industry: string;
  /** Short uppercase label for compact meta lines. */
  tag: string;
  region: string;
  year: string;
  client: string;
  title: string;
  /** The decision the client faced: the question the work answered. */
  decision: string;
  service: string;
  metric: string;
  metricLabel: string;
  image: string;
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "cafe-format-feasibility",
    industry: "Food & Beverage",
    tag: "F&B",
    region: "South Asia",
    year: "2026",
    client: "A Colombo café group",
    title: "Feasibility study and market entry plan for a new café format",
    decision: "Will a second, smaller format pay back in suburban Colombo?",
    service: "Feasibility study",
    metric: "18 mo",
    metricLabel: "projected payback on the recommended site",
    image: "/images/case-featured.jpg",
    featured: true,
  },
  {
    slug: "school-network-student-study",
    industry: "Education & EdTech",
    tag: "EDUCATION",
    region: "South Asia",
    year: "2026",
    client: "A private school network",
    title: "Student and parent study across a school network",
    decision: "Why are enrolments slowing at our newer campuses?",
    service: "Customer & stakeholder study",
    metric: "2,400",
    metricLabel: "students and parents surveyed",
    image: "/images/article-3.jpg",
  },
  {
    slug: "quick-service-time-and-motion",
    industry: "Food & Beverage",
    tag: "F&B",
    region: "South Asia",
    year: "2025",
    client: "A quick-service restaurant chain",
    title: "Time and motion study for a quick-service outlet",
    decision: "Where are we losing time between order and pickup?",
    service: "Operational efficiency review",
    metric: "−22%",
    metricLabel: "average wait time after the redesign",
    image: "/images/article-1.jpg",
  },
  {
    slug: "solar-market-assessment",
    industry: "Oil, Gas & Energy",
    tag: "ENERGY",
    region: "South Asia",
    year: "2025",
    client: "A solar energy provider",
    title: "Market assessment for a commercial solar provider",
    decision: "How big is the rooftop solar market, and who buys first?",
    service: "Market assessment",
    metric: "4",
    metricLabel: "priority customer segments identified",
    image: "/images/step-analyse.jpg",
  },
  {
    slug: "lender-commercial-due-diligence",
    industry: "BFSI",
    tag: "BFSI",
    region: "South Asia",
    year: "2025",
    client: "A regional investment fund",
    title: "Commercial due diligence on a regional lender",
    decision: "Should we invest, and on what assumptions?",
    service: "Commercial due diligence",
    metric: "6 wks",
    metricLabel: "from kickoff to investment committee",
    image: "/images/article-2.jpg",
  },
  {
    slug: "gcc-market-entry",
    industry: "Technology, Media & Telecom",
    tag: "TMT",
    region: "Middle East & GCC",
    year: "2024",
    client: "A Sri Lankan software company",
    title: "Market entry and go-to-market plan for the Middle East",
    decision: "Which GCC market should we enter first, and how?",
    service: "Market entry & GTM plan",
    metric: "3",
    metricLabel: "markets ranked, one recommended",
    image: "/images/step-strategise.jpg",
  },
  {
    slug: "pharma-therapy-area-sizing",
    industry: "Healthcare & Pharma",
    tag: "HEALTHCARE",
    region: "South Asia",
    year: "2024",
    client: "A pharmaceutical distributor",
    title: "Therapy-area sizing for a pharmaceutical distributor",
    decision: "Where should our next product line come from?",
    service: "Market sizing",
    metric: "5",
    metricLabel: "therapy areas sized and ranked",
    image: "/images/step-discover.jpg",
  },
  {
    slug: "household-brand-pricing",
    industry: "Retail & FMCG",
    tag: "RETAIL",
    region: "South Asia",
    year: "2024",
    client: "A household goods brand",
    title: "Pricing and positioning review for a household brand",
    decision: "Are we priced right against new private labels?",
    service: "Pricing & positioning study",
    metric: "+4 pts",
    metricLabel: "gross margin recovered in the pilot",
    image: "/images/step-implement.jpg",
  },
  {
    slug: "accounting-firm-client-study",
    industry: "Professional Services",
    tag: "SERVICES",
    region: "South Asia",
    year: "2023",
    client: "A mid-size accounting firm",
    title: "Client satisfaction study for an accounting firm",
    decision: "Why do mid-size clients leave after year two?",
    service: "Satisfaction study",
    metric: "31",
    metricLabel: "in-depth client interviews",
    image: "/images/step-research.jpg",
  },
];

export const featuredCase = caseStudies.find((c) => c.featured) ?? caseStudies[0];
