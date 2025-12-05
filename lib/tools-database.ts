export type PricingTier = "free" | "freemium" | "paid"

export interface Tool {
  name: string
  category: string
  pricing: PricingTier
  description: string
  useCases: string[]
  url: string
  approvalStatus: "approved"
  isInternal?: boolean
}

export const toolsDatabase: Tool[] = [
  {
    name: "Qualtrics",
    category: "surveys",
    pricing: "paid",
    description: "Enterprise-grade survey builder with quotas, branches, and panel management.",
    useCases: ["PMF surveys", "NPS / CSAT / CES", "Complex experimental logic"],
    url: "https://www.qualtrics.com",
    approvalStatus: "approved",
  },
  {
    name: "Purple Hub",
    category: "recruitment",
    pricing: "paid",
    description: "Internal orchestration tool for customer communications and incentive tracking.",
    useCases: ["Interview recruiting", "Panel activation", "Survey invitations"],
    url: "https://purplehub.com",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Maze",
    category: "usability",
    pricing: "free",
    description: "Async usability and concept testing with heatmaps, metrics, and AI summaries.",
    useCases: ["Prototype validation", "Task success tracking", "Concept prioritization"],
    url: "https://maze.co",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Figma",
    category: "design",
    pricing: "free",
    description: "Primary design workspace for flows, prototypes, and developer handoff.",
    useCases: ["High-fidelity prototypes", "Design systems", "Collaboration"],
    url: "https://www.figma.com",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "FigJam",
    category: "collaboration",
    pricing: "free",
    description: "Lightweight whiteboard for workshops, lightning demos, and journey sketches.",
    useCases: ["Research synthesis", "Workshops", "Journey mapping"],
    url: "https://www.figma.com/figjam",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Miro",
    category: "collaboration",
    pricing: "freemium",
    description: "Enterprise whiteboard for large workshops and cross-squad rituals.",
    useCases: ["Service blueprints", "Stakeholder alignment", "Co-creation labs"],
    url: "https://miro.com",
    approvalStatus: "approved",
  },
  {
    name: "Cursor",
    category: "documentation",
    pricing: "free",
    description: "AI-native workspace for briefs, scripts, and playback-ready narratives.",
    useCases: ["Research plans", "Insight summaries", "Stakeholder readouts"],
    url: "https://cursor.so",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "ChatGPT",
    category: "analysis",
    pricing: "freemium",
    description: "Conversational AI assist for scripts, summaries, and debrief polish.",
    useCases: ["Interview guides", "Moderation scripts", "Insight clustering"],
    url: "https://chat.openai.com",
    approvalStatus: "approved",
  },
  {
    name: "Gemini",
    category: "analysis",
    pricing: "freemium",
    description: "Google AI workspace for quantitative storytelling and cohort narration.",
    useCases: ["Pivot narratives", "Insight digestion", "Executive summaries"],
    url: "https://gemini.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Notebook LLM",
    category: "analysis",
    pricing: "free",
    description: "Internal notebook optimized for transcript tagging and pattern spotting.",
    useCases: ["Qual coding", "Quote extraction", "Theme validation"],
    url: "https://workspace.google.com",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Google Forms",
    category: "surveys",
    pricing: "free",
    description: "Rapid survey builder for pulses, CSAT/CES, and diary prompts.",
    useCases: ["Transactional pulses", "Utility checks", "Diary missions"],
    url: "https://forms.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Meet",
    category: "video",
    pricing: "free",
    description: "Interview and focus group hosting with recording baked in.",
    useCases: ["Remote interviews", "Focus groups", "Executive listening sessions"],
    url: "https://meet.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Sheets",
    category: "analysis",
    pricing: "free",
    description: "Cohort tracking, budgeting, and signal dashboards for squads.",
    useCases: ["Participant CRM", "Cost tracking", "Survey pivot tables"],
    url: "https://sheets.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Docs",
    category: "documentation",
    pricing: "free",
    description: "Shared docs for scripts, learning plans, and usability logs.",
    useCases: ["Research briefs", "Usability notes", "Exec updates"],
    url: "https://docs.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Analytics",
    category: "analytics",
    pricing: "free",
    description: "Activation, retention, and funnel telemetry for pairing with qual.",
    useCases: ["Cohort analysis", "Behavior diagnostics", "Experiment readouts"],
    url: "https://analytics.google.com",
    approvalStatus: "approved",
  },
]

export function filterToolsByBudget(budget: string): Tool[] {
  switch (budget) {
    case "free":
      return toolsDatabase.filter((t) => t.pricing === "free")
    case "basic":
      return toolsDatabase.filter((t) => t.pricing === "free" || t.pricing === "freemium")
    case "moderate":
    case "full":
    case "enterprise":
      return toolsDatabase
    default:
      return toolsDatabase
  }
}

export function filterToolsByCategory(category: string | string[]): Tool[] {
  if (Array.isArray(category)) {
    return toolsDatabase.filter((t) => category.includes(t.category))
  }
  return toolsDatabase.filter((t) => t.category === category)
}

export function getApprovedTools(): Tool[] {
  return toolsDatabase.filter((t) => t.approvalStatus === "approved" || t.pricing === "free")
}
