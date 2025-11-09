export interface Report {
  id: number;
  type: "Report" | "White Paper" | "Insight Brief";
  title: string;
  description: string;
  icon: "book-open" | "file-text" | "lightbulb";
}

export const reports: Report[] = [
  {
    id: 1,
    type: "Report",
    title: "The Value of Digital Transformation in Professional Services",
    description:
      "Benchmarks and strategy frameworks for digital maturity, based on global consulting insights.",
    icon: "book-open",
  },
  {
    id: 2,
    type: "White Paper",
    title: "From Marketing to Growth Systems",
    description:
      "How service firms transition from campaigns to continuous systems of acquisition.",
    icon: "file-text",
  },
  {
    id: 3,
    type: "Insight Brief",
    title: "AI & Automation in Advisory Firms",
    description:
      "How AI reshapes client service delivery, efficiency, and growth opportunity.",
    icon: "lightbulb",
  },
];
