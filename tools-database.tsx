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
  // Internal Nubank Tools
  {
    name: "Maze",
    category: "usability",
    pricing: "free",
    description: "Unmoderated usability testing and AI interviews (Internal)",
    useCases: ["Prototype testing", "User flows", "Concept validation", "AI-powered interviews"],
    url: "https://maze.co",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Figma",
    category: "design",
    pricing: "free",
    description: "Collaborative design and prototyping tool (Internal)",
    useCases: ["Prototyping", "Design systems", "Wireframing", "Specification"],
    url: "https://figma.com",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "FigJam",
    category: "collaboration",
    pricing: "free",
    description: "Collaborative whiteboard for brainstorming (Internal)",
    useCases: ["Workshops", "Brainstorming", "Team collaboration"],
    url: "https://figma.com/figjam",
    approvalStatus: "approved",
    isInternal: true,
  },
  {
    name: "Mural",
    category: "collaboration",
    pricing: "free",
    description: "Collaborative canvas for presentations and workshops (Internal)",
    useCases: ["Presenting research findings", "Workshops", "Journey mapping", "Stakeholder collaboration"],
    url: "https://mural.co",
    approvalStatus: "approved",
    isInternal: true,
  },

  // Google Tools (Free)
  {
    name: "Google Forms",
    category: "surveys",
    pricing: "free",
    description: "Basic survey and form builder",
    useCases: ["Quick surveys", "Simple feedback", "Data collection"],
    url: "https://forms.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Meet",
    category: "video",
    pricing: "free",
    description: "Video conferencing",
    useCases: ["Remote interviews", "Team meetings", "Screen sharing"],
    url: "https://meet.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Sheets",
    category: "collaboration",
    pricing: "free",
    description: "Spreadsheet tool",
    useCases: ["Data tracking", "Analysis", "Participant management"],
    url: "https://sheets.google.com",
    approvalStatus: "approved",
  },
  {
    name: "Google Docs",
    category: "documentation",
    pricing: "free",
    description: "Document creation and collaboration",
    useCases: ["Research plans", "Notes", "Collaboration"],
    url: "https://docs.google.com",
    approvalStatus: "approved",
  },

  // External Vendor Tools (for reference only - not shown in tools list)
  {
    name: "Purple Hub - Recruitment",
    category: "recruitment",
    pricing: "paid",
    description: "Participant recruitment for qualitative studies",
    useCases: ["Qualitative participant recruitment", "Panel access", "Scheduling"],
    url: "https://purplehub.com",
    approvalStatus: "approved",
  },
  {
    name: "Purple Hub - Survey Distribution",
    category: "communication",
    pricing: "paid",
    description: "Email surveys to customers",
    useCases: ["Survey distribution", "Email campaigns to customers", "NPS/CSAT/Metrics collection"],
    url: "https://purplehub.com",
    approvalStatus: "approved",
  },
  {
    name: "Qualtrics",
    category: "surveys",
    pricing: "paid",
    description: "Enterprise survey platform for quantitative research",
    useCases: ["Quantitative surveys", "NPS", "CSAT", "CES", "SUS", "Sean Ellis", "CEQ"],
    url: "https://qualtrics.com",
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
