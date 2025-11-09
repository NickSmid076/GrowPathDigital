export type NavItem = {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

export type NavGroup = {
  label: string;
  href: string;
  items?: NavItem[];
};

export const navigationGroups: NavGroup[] = [
  {
    label: "About",
    href: "/about",
    items: [],
  },
  {
    label: "Services",
    href: "/services",
    items: [
      {
        label: "Full-Stack Development",
        href: "/services/fullstack",
        description:
          "Build a foundation engineered for growth with modern web platforms and SEO.",
      },
      {
        label: "Lead Generation",
        href: "/services/lead-generation",
        description:
          "From visibility to predictable growth with AI-powered lead systems.",
      },
      {
        label: "AI Automation & Agents",
        href: "/services/ai-automation",
        description:
          "Intelligence that works while you sleep with AI-powered automation.",
      },
    ],
  },
  {
    label: "Case Studies",
    href: "/case-studies",
    items: [
      {
        label: "Modern CPA Portal Prototype",
        href: "/case-studies/modern-cpa-portal",
        description: "From static brochure site to conversion-ready client platform.",
      },
      {
        label: "Tax Advisory Lead Engine",
        href: "/case-studies/tax-advisory-lead-engine",
        description: "Turning expertise into a scalable client acquisition system.",
      },
      {
        label: "CFO-as-a-Service Growth Site",
        href: "/case-studies/cfo-as-a-service",
        description: "Crystallizing ROI for digital-first CFO teams.",
      },
      {
        label: "Bookkeeping Automation Landing",
        href: "/case-studies/bookkeeping-automation",
        description: "Visualizing the true value of automation.",
      },
      {
        label: "Corporate Services Registration",
        href: "/case-studies/corporate-services-registration",
        description: "Simplifying the complex.",
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    items: [
      {
        label: "Reports",
        href: "/resources/reports",
        description:
          "Research-backed reports and downloadable templates for digital transformation.",
      },
      {
        label: "Guides",
        href: "/resources/guides",
        description:
          "Step-by-step playbooks and checklists designed for professional services growth.",
      },
      {
        label: "Calculators & Tools",
        href: "/resources/calculators",
        description:
          "Interactive tools that reveal insights into revenue, risk, automation, and performance.",
      },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
    items: [],
  },
];

export type Stat = {
  label: string;
  value: string;
  detail: string;
};

export const stats: Stat[] = [
  {
    label: "Pipeline influenced",
    value: "$146M",
    detail:
      "Attributed revenue generated through integrated growth engagements.",
  },
  {
    label: "Average CAC reduction",
    value: "32%",
    detail: "Efficiency improvements across multi-quarter programs.",
  },
  {
    label: "Experiments shipped",
    value: "480+",
    detail:
      "Validated experiments launched across lifecycle, media, and product.",
  },
];

export type ProcessStep = {
  title: string;
  phase: string;
  description: string;
  deliverables: string[];
};

export const processTimeline: ProcessStep[] = [
  {
    title: "Signal Mapping",
    phase: "Weeks 0–2",
    description:
      "Audit quant and qual inputs to outline a growth thesis grounded in customer signal.",
    deliverables: [
      "Unified KPI hierarchy",
      "Journey friction heatmap",
      "Opportunity canvas",
    ],
  },
  {
    title: "Experiment Systems",
    phase: "Weeks 3–6",
    description:
      "Stand up rituals, tooling, and analytics so pods ship with confidence.",
    deliverables: [
      "Experiment backlog & velocity targets",
      "Lifecycle orchestration blueprint",
      "Activation & retention instrumentation plan",
    ],
  },
  {
    title: "Compounding Growth",
    phase: "Weeks 7–12",
    description:
      "Operationalise experimentation across lifecycle, paid media, and product surfaces.",
    deliverables: [
      "Channel operating scorecard",
      "Creative & messaging playbooks",
      "Automation routines across media and lifecycle",
    ],
  },
  {
    title: "Enablement & Scale",
    phase: "Ongoing",
    description:
      "Transition ownership with documentation, training, and governance to maintain momentum.",
    deliverables: [
      "Growth operating manual",
      "Capability workshops",
      "Measurement & alerting framework",
    ],
  },
];

export type Value = {
  title: string;
  description: string;
  icon: "users" | "radar" | "activity" | "shield-check";
};

export const values: Value[] = [
  {
    title: "Operators at Heart",
    description:
      "We integrate with your teams, ship work shoulder-to-shoulder, and leave you with repeatable systems.",
    icon: "users",
  },
  {
    title: "Signal Over Noise",
    description:
      "Every initiative ladders to the indicators that predict revenue, not vanity metrics.",
    icon: "radar",
  },
  {
    title: "Design for Trust",
    description:
      "Clarity, cadence, and transparency ensure stakeholders can make confident decisions.",
    icon: "shield-check",
  },
];

export type CaseStudy = {
  client: string;
  sector: string;
  outcome: string;
  description: string;
  href: string;
  metrics: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    client: "Arclight Analytics",
    sector: "Enterprise SaaS",
    outcome: "Scaled multi-product pipeline 3.2× while lowering CAC",
    description:
      "Embedded experimentation pods across product and paid media to unlock net-new demand in three regions.",
    href: "/case-studies#saas-expansion",
    metrics: ["32% CAC efficiency", "3.2× pipeline velocity", "41% demo-to-close"],
  },
  {
    client: "Nova Markets",
    sector: "Marketplace",
    outcome: "Balanced liquidity across 18 priority cities",
    description:
      "Introduced predictive supply-demand modelling and lifecycle programs that stabilised growth.",
    href: "/case-studies#marketplace-liquidity",
    metrics: ["2.4× GMV uplift", "22% faster fill rates", "Zero stock-out weeks"],
  },
  {
    client: "Orbital Finance",
    sector: "Fintech",
    outcome: "Lifted funded accounts 41% in two quarters",
    description:
      "Rebuilt onboarding, triggered lifecycle journeys, and automated media to drive high-intent conversion.",
    href: "/case-studies#fintech-activation",
    metrics: ["41% funded accounts", "26% LTV increase", "18% NPS lift"],
  },
];

export type Resource = {
  title: string;
  description: string;
  href: string;
  category: string;
};

export const resources: Resource[] = [
  {
    title: "Growth Architecture Playbook",
    description:
      "Align leadership around a growth thesis with clear KPIs, rituals, and investment roadmap.",
    href: "/resources#architecture",
    category: "Playbook",
  },
  {
    title: "Signal-Based KPI Templates",
    description:
      "Downloadable dashboards to benchmark acquisition, activation, and retention loops.",
    href: "/resources#templates",
    category: "Template",
  },
  {
    title: "Experiment Velocity Tracker",
    description:
      "Operational toolkit for managing hypothesis backlog, velocity, and learning cadence.",
    href: "/resources#velocity",
    category: "Toolkit",
  },
];

export type Article = {
  title: string;
  description: string;
  href: string;
  date: string;
  readingTime: string;
};

export const articles: Article[] = [
  {
    title: "Designing Signal-Driven Funnels",
    description:
      "Connect product, marketing, and revenue data so teams prioritise the right levers.",
    href: "/blog#signal-driven-funnels",
    date: "Oct 2024",
    readingTime: "8 min read",
  },
  {
    title: "Media Mix for Compounding ROI",
    description:
      "Structure paid media to confidently recycle outcomes into growth.",
    href: "/blog#media-mix",
    date: "Sep 2024",
    readingTime: "6 min read",
  },
  {
    title: "Retention as a Profit Centre",
    description:
      "Embed lifecycle marketing and product velocity to increase customer LTV.",
    href: "/blog#retention-profit",
    date: "Aug 2024",
    readingTime: "7 min read",
  },
];

export const footerLinks: { title: string; items: NavItem[] }[] = [
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Leadership", href: "/about#team" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Work",
    items: [
      { label: "Services", href: "/services" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Engagement Models", href: "/services#models" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Insights", href: "/blog" },
      { label: "Templates", href: "/resources" },
      { label: "Newsletter", href: "/resources#newsletter" },
    ],
  },
];

export const socialLinks: NavItem[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/growpathdigital",
    external: true,
  },
  {
    label: "Substack",
    href: "https://growpathdigital.substack.com",
    external: true,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@growpathdigital",
    external: true,
  },
];

