import type { ResearchData } from "@/types/portfolio";

export const researchData: ResearchData = {
  sectionTitle: "RESEARCH & INNOVATION.",
  title:
    "History-Aware Detection and Adaptive Masking of Cumulative Confidential Information Leakage in Multi-Agent AI Systems",
  status: "Ongoing Undergraduate Research",
  paragraphs: [
    "This research focuses on developing a history-aware privacy framework to detect and mitigate direct and cumulative confidential information leakage in Large Language Model (LLM)-based multi-agent AI systems. The proposed approach integrates a policy-aware privacy gateway, receiver-specific disclosure tracking, and adaptive information masking to prevent unauthorized disclosures while preserving legitimate communication between AI agents.",
    "The research uses synthetic organizational data and controlled experimental scenarios to evaluate the framework’s effectiveness in balancing information privacy, security, and task performance.",
  ],
  technologies: [
    "Python",
    "LangGraph",
    "FastAPI",
    "SQLite",
    "LLMs",
    "Multi-Agent AI Systems",
  ],
  conceptualLayers: [
    {
      step: "01",
      title: "Agent Communication",
      detail:
        "Inter-agent message flow across LLM-based multi-agent workflows.",
    },
    {
      step: "02",
      title: "Privacy Gateway",
      detail:
        "Policy-aware inspection of outgoing messages prior to receiver delivery.",
    },
    {
      step: "03",
      title: "Disclosure Tracking",
      detail:
        "History-aware state tracking direct and cumulative confidential leakage.",
    },
    {
      step: "04",
      title: "Adaptive Masking",
      detail:
        "Selective redaction preserving legitimate task communication.",
    },
  ],
};
