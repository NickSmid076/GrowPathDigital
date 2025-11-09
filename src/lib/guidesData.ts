export interface Guide {
  id: number;
  title: string;
  description: string;
  type: "Guide" | "Checklist" | "Playbook";
  icon: "rocket" | "check-circle" | "trending-up";
}

export const guides: Guide[] = [
  {
    id: 1,
    title: "7-Step Framework for a Lead-Generating Website",
    description:
      "From wireframe to SEO, how to design a site that converts visitors into leads.",
    type: "Guide",
    icon: "rocket",
  },
  {
    id: 2,
    title: "Automation Kickoff Checklist",
    description:
      "Plan, prioritize, and implement your first automation project efficiently.",
    type: "Checklist",
    icon: "check-circle",
  },
  {
    id: 3,
    title: "Organic Outreach Playbook",
    description:
      "How to build authority and generate warm leads without paid ads.",
    type: "Playbook",
    icon: "trending-up",
  },
];
