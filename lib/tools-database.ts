export type PricingTier = "free" | "freemium" | "paid"

export interface Tool {
  name: string
  category: string
  pricing: PricingTier
  description: string
  useCases: string[]
  url: string
  approvalStatus: "approved" | "temporary" | "consumption"
  isInternal?: boolean
}

export const toolsDatabase: Tool[] = [
  {
    name: "Maze",
    category: "usability",
    pricing: "free",
    description: "Unmoderated usability testing and AI summaries (internal license)",
    useCases: ["Prototype validation", "Task completion metrics", "Heatmaps"],
    url: "https://maze.co",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Figma",
    category: "design",
    pricing: "free",
    description: "Design and prototyping hub for high-fidelity flows",
    useCases: ["UI design", "Interactive prototypes", "Design systems"],
    url: "https://figma.com",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Figma Make",
    category: "design",
    pricing: "free",
    description: "AI-assisted prototyping and variant generation",
    useCases: ["Prototype automation", "Variant exploration", "UI experiments"],
    url: "https://figma.com/make",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Mural",
    category: "collaboration",
    pricing: "free",
    description: "Workshop and mapping canvas for squads",
    useCases: ["Journey mapping", "Service blueprints", "Co-creation workshops"],
    url: "https://mural.co",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Cursor",
    category: "documentation",
    pricing: "free",
    description: "AI-native editor for briefs, syntheses, and stakeholder updates",
    useCases: ["Research plans", "Insight summaries", "Stakeholder playbooks"],
    url: "https://cursor.so",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Notebook LLM",
    category: "analysis",
    pricing: "free",
    description: "Internal AI notebook for qualitative tagging and synthesis",
    useCases: ["Transcript tagging", "Theme detection", "Quote extraction"],
    url: "https://workspace.google.com",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Google Forms",
    category: "surveys",
    pricing: "free",
    description: "Lightweight form builder for quick pulses",
    useCases: ["CSAT/CES", "Utility pulses", "Recruitment screeners"],
    url: "https://forms.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Meet",
    category: "video",
    pricing: "free",
    description: "Video conferencing for interviews and focus groups",
    useCases: ["Remote interviews", "Focus groups", "Design reviews"],
    url: "https://meet.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Sheets",
    category: "analysis",
    pricing: "free",
    description: "Spreadsheet hub for tracking participants and metrics",
    useCases:
      ["Participant CRM", "Cohort tracking", "Survey pivot tables"],
    url: "https://sheets.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Docs",
    category: "documentation",
    pricing: "free",
    description: "Shared docs for briefs, learnings, and playbacks",
    useCases: ["Research briefs", "Usability notes", "Stakeholder updates"],
    url: "https://docs.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Analytics",
    category: "analytics",
    pricing: "free",
    description: "Behavioral analytics for activation and retention tracking",
    useCases: ["Cohort analysis", "Activation metrics", "Funnel diagnostics"],
    url: "https://analytics.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Purple Hub",
    category: "recruitment",
    pricing: "paid",
    description: "Recruitment and customer email orchestration",
    useCases: ["Interview recruiting", "Survey distribution", "Panel management"],
    url: "https://purplehub.com",
    approvalStatus: "approved",
  },
  {
    name: "Qualtrics",
    category: "surveys",
    pricing: "paid",
    description: "Enterprise survey platform with advanced targeting and logic",
    useCases: ["PMF studies", "NPS/CSAT/CES", "Experimental surveys"],
    url: "https://qualtrics.com",
    approvalStatus: "approved",
  },
  {
    name: "ChatGPT",
    category: "analysis",
    pricing: "freemium",
    description: "AI assistant for drafting scripts, summaries, and survey polish",
    useCases: ["Interview guides", "Insight summaries", "Survey reviews"],
    url: "https://chat.openai.com",
    approvalStatus: "approved",
  },
  {
    name: "Gemini",
    category: "analysis",
    pricing: "freemium",
    description: "Google AI workspace for quantitative and qualitative augmentation",
    useCases: ["Cohort narration", "Theme clustering", "Dashboard copy"],
    url: "https://gemini.google.com",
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
