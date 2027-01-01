export interface Result {
  value: string;
  /** What was measured and under which conditions. */
  detail: string;
}

interface Project {
  name: string;
  summary: string;
  tech: string;
  source: string;
}

export interface FeaturedProject extends Project {
  body: string[];
  results?: Result[];
}

const repo = (name: string) => `https://github.com/Divyansh-Gupta-1407/${name}`;

export const forgeFlow: FeaturedProject = {
  name: "ForgeFlow",
  summary: "A job and workflow engine that takes work back from crashed workers.",
  body: [
    "PostgreSQL holds every fact. Workers lease jobs, and each claim gets a new attempt number. A write that carries an old number matches no row, so a worker that wakes up late cannot overwrite its successor.",
    "Redis only carries hints. Without it, workers poll and nothing is lost.",
  ],
  results: [
    { value: "70 of 70", detail: "jobs charged once each in a test that kills and freezes real worker processes" },
    { value: "2 ms", detail: "median job pickup on an idle system with Redis wake-ups, down from 275 ms when polling" },
    { value: "1,000+", detail: "no-op jobs per second on a 2-CPU virtual machine, limited by PostgreSQL" },
  ],
  tech: "Go, PostgreSQL, Redis, Prometheus, Docker",
  source: repo("ForgeFlow"),
};

export const configMesh: FeaturedProject = {
  name: "ConfigMesh",
  summary: "Feature flags decided inside your app, not over the network.",
  body: [
    "A change and its event are saved in one transaction, then announced. The message only says a version exists. The SDK fetches it, checks it and swaps it in.",
    "On a 2-CPU virtual machine, a change reaches an SDK in 371 ms (median). Each decision then takes 0.16 µs in C++.",
  ],
  tech: "C++17, Python, PostgreSQL, Redis, React",
  source: repo("ConfigMesh"),
};

export const agentBox: FeaturedProject = {
  name: "AgentBox",
  summary: "A sandbox that decides on every tool call before an AI agent can make it.",
  body: [
    "The policy runs on the host. Shell commands run without a shell, in a container with no network.",
    "Files are opened one folder at a time, never following a link. Under an attack that swaps folders for links, a simple checker leaked 390 of 20,000 reads. AgentBox leaked none. Built as a take-home assignment.",
  ],
  tech: "Python, Docker",
  source: repo("AgentBox"),
};

export type Verdict = "allowed" | "approval" | "blocked";

/** Decisions under examples/basic/policy.yaml in the AgentBox repository. */
export const agentBoxCalls: { call: string; verdict: Verdict; label: string; outcome: string }[] = [
  { call: "read_file notes.txt", verdict: "allowed", label: "Allowed", outcome: "Opened on the host, refusing every symlink" },
  { call: "shell ls -la", verdict: "approval", label: "Needs approval", outcome: "Runs in the container only if a person agrees" },
  { call: "shell cat notes.txt; rm notes.txt", verdict: "blocked", label: "Blocked", outcome: "Shell operators are refused. Nothing runs" },
];

export const compactProjects: Project[] = [
  {
    name: "CloudResilience",
    summary:
      "A Bosch hackathon team project that breaks a Kubernetes shop on purpose and measures the damage. I worked on its stages and architecture, then added AWS monitoring and incident reports.",
    tech: "Python, Kubernetes, AWS",
    source: repo("CloudResilience"),
  },
  {
    name: "Task Scheduler",
    summary:
      "A worker pool that raises the priority of tasks the longer they wait, and runs dependent tasks in order.",
    tech: "C++17",
    source: repo("Task-Scheduler"),
  },
];
