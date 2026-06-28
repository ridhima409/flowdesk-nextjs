export type StageId = "backlog" | "in-progress" | "review" | "done";

export interface Stage {
  id: StageId;
  label: string;
  hint: string;
}

export interface Task {
  id: string;
  title: string;
  stage: StageId;
  owner: string;
  tag: "design" | "engineering" | "growth" | "ops";
  dueInDays: number;
}

export const STAGES: Stage[] = [
  { id: "backlog", label: "Backlog", hint: "Not started" },
  { id: "in-progress", label: "In Progress", hint: "Being worked" },
  { id: "review", label: "Review", hint: "Needs eyes" },
  { id: "done", label: "Done", hint: "Shipped" },
];

export const TAG_COLOR: Record<Task["tag"], string> = {
  design: "bg-teal/20 text-teal border-teal/40",
  engineering: "bg-amber/20 text-amber border-amber/40",
  growth: "bg-purple-400/15 text-purple-300 border-purple-400/30",
  ops: "bg-paper-dim/15 text-paper-dim border-paper-dim/30",
};

export const SAMPLE_TASKS: Task[] = [
  { id: "t1", title: "Redesign onboarding checklist", stage: "in-progress", owner: "Asha", tag: "design", dueInDays: 2 },
  { id: "t2", title: "Fix invite-link expiry bug", stage: "review", owner: "Karthik", tag: "engineering", dueInDays: 1 },
  { id: "t3", title: "Draft Q3 pricing page copy", stage: "backlog", owner: "Meera", tag: "growth", dueInDays: 6 },
  { id: "t4", title: "Migrate billing to webhooks", stage: "in-progress", owner: "Rohan", tag: "engineering", dueInDays: 4 },
  { id: "t5", title: "Vendor contract renewal", stage: "backlog", owner: "Priya", tag: "ops", dueInDays: 9 },
  { id: "t6", title: "Ship dark-mode for dashboard", stage: "done", owner: "Karthik", tag: "engineering", dueInDays: 0 },
  { id: "t7", title: "Customer interview synthesis", stage: "review", owner: "Asha", tag: "design", dueInDays: 3 },
  { id: "t8", title: "Set up referral tracking", stage: "backlog", owner: "Meera", tag: "growth", dueInDays: 8 },
  { id: "t9", title: "Quarterly security review", stage: "done", owner: "Priya", tag: "ops", dueInDays: 0 },
];
