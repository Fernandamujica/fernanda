import type { LucideIcon } from "lucide-react"
import {
  BarChart,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  FileText,
  Gauge,
  Globe,
  Heart,
  Laptop,
  Layers,
  Lightbulb,
  Map,
  Megaphone,
  Microscope,
  MinusCircle,
  MousePointerClick,
  Palette,
  PenSquare,
  PieChart,
  PlugZap,
  Presentation,
  Shuffle,
  Sparkles,
  Target,
  TrendingUp,
  User,
  Users,
  Wallet,
  WalletCards,
  WalletMinimal,
  Workflow,
  XCircle,
} from "lucide-react"

export type QuestionType = "single" | "multiple" | "scale"
export type QuestionGroup =
  | "research-objectives"
  | "product-context"
  | "resources-timeline"
  | "methodology-approach"

export interface QuestionOption {
  value: string
  label: string
  icon: LucideIcon
  description?: string
}

export interface Question {
  id: string
  text: string
  helper?: string
  group: QuestionGroup
  type: QuestionType
  options: QuestionOption[]
  impactScore?: Record<string, Record<string, number>>
}

const METHODS = {
  INTERVIEWS: "In-Depth User Interviews",
  FOCUS_GROUP: "Focus Group Sprint",
  BREAKFAST: "Breakfast with Customers",
  PANEL: "Community Research Panel",
  DIARY: "Diary Studies",
  JOURNEY: "Journey Mapping Workshop",
  PMF: "Sean Ellis Test (PMF Survey)",
  SEQ: "SEQ (Single Ease Question)",
  UTILITY: "Custom Utility Question",
  NPS: "NPS (Net Promoter Score)",
  CSAT: "CSAT (Customer Satisfaction Score)",
  CES: "CES (Customer Effort Score)",
  SUS: "SUS (System Usability Scale)",
  USABILITY_NOTE: "Custom Usability Note",
  MODERATED: "Moderated Usability Testing",
  MAZE: "Maze Validation Sprint",
  QUANT: "Quantitative Pulse Survey",
  ACTIVATION: "Activation & Retention Metrics Review",
} as const

export const questions: Question[] = [
  // Research Objectives (4)
  {
    id: "objective-focus",
    text: "What core outcome are you pursuing?",
    helper: "Pick the statement that best represents the decision you must unlock.",
    group: "research-objectives",
    type: "single",
    options: [
      { value: "discover", label: "Understand unmet needs & motivations", icon: Lightbulb },
      { value: "quantify", label: "Size the opportunity or risk", icon: BarChart },
      { value: "validate", label: "Pressure-test a solution or prototype", icon: Microscope },
      { value: "align", label: "Align stakeholders around a shared story", icon: Workflow },
    ],
    impactScore: {
      discover: {
        [METHODS.INTERVIEWS]: 4,
        [METHODS.FOCUS_GROUP]: 2,
        [METHODS.PANEL]: 2,
        [METHODS.DIARY]: 3,
      },
      quantify: {
        [METHODS.QUANT]: 4,
        [METHODS.PMF]: 3,
        [METHODS.NPS]: 2,
        [METHODS.CSAT]: 2,
      },
      validate: {
        [METHODS.MODERATED]: 4,
        [METHODS.MAZE]: 3,
        [METHODS.SUS]: 2,
        [METHODS.SEQ]: 2,
      },
      align: {
        [METHODS.JOURNEY]: 3,
        [METHODS.FOCUS_GROUP]: 2,
        [METHODS.BREAKFAST]: 2,
      },
    },
  },
  {
    id: "clarity-level",
    text: "How defined is the problem space?",
    helper: "Clarity helps us decide how qualitative or quantitative the path should be.",
    group: "research-objectives",
    type: "single",
    options: [
      { value: "ambiguous", label: "Ambiguous – need to explore", icon: Compass },
      { value: "directional", label: "Directional – need validation", icon: Target },
      { value: "specific", label: "Crystal clear – need proof points", icon: CheckCircle2 },
      { value: "multiple", label: "Multiple hypotheses in play", icon: Shuffle },
    ],
    impactScore: {
      ambiguous: {
        [METHODS.INTERVIEWS]: 3,
        [METHODS.DIARY]: 2,
        [METHODS.PANEL]: 2,
      },
      directional: {
        [METHODS.MODERATED]: 2,
        [METHODS.MAZE]: 2,
        [METHODS.QUANT]: 2,
      },
      specific: {
        [METHODS.SEQ]: 2,
        [METHODS.SUS]: 2,
        [METHODS.NPS]: 1,
      },
      multiple: {
        [METHODS.FOCUS_GROUP]: 2,
        [METHODS.JOURNEY]: 2,
        [METHODS.QUANT]: 2,
      },
    },
  },
  {
    id: "insight-balance",
    text: "What flavor of insight do you need?",
    helper: "Pick what you must show in the readout.",
    group: "research-objectives",
    type: "single",
    options: [
      { value: "qual", label: "Stories & mental models (qualitative)", icon: Users },
      { value: "quant", label: "Trends & significance (quantitative)", icon: PieChart },
      { value: "mixed", label: "A balanced mixed-methods story", icon: Layers },
      { value: "personas", label: "Personas or segment depth", icon: Map },
    ],
    impactScore: {
      qual: {
        [METHODS.INTERVIEWS]: 3,
        [METHODS.DIARY]: 3,
        [METHODS.BREAKFAST]: 2,
      },
      quant: {
        [METHODS.QUANT]: 4,
        [METHODS.PMF]: 3,
        [METHODS.SEQ]: 2,
      },
      mixed: {
        [METHODS.INTERVIEWS]: 2,
        [METHODS.MODERATED]: 2,
        [METHODS.QUANT]: 2,
        [METHODS.MAZE]: 2,
      },
      personas: {
        [METHODS.PANEL]: 3,
        [METHODS.INTERVIEWS]: 2,
        [METHODS.JOURNEY]: 2,
      },
    },
  },
  {
    id: "value-focus",
    text: "Where is your product on the value maturity curve?",
    helper: "PMF-heavy work boosts certain methods.",
    group: "research-objectives",
    type: "single",
    options: [
      { value: "pre-pmf", label: "Pre-PMF / validating value", icon: Target },
      { value: "finding", label: "Actively chasing PMF signals", icon: PlugZap },
      { value: "scaling", label: "Scaling post-PMF", icon: TrendingUp },
      { value: "optimize", label: "Mature product optimization", icon: PieChart },
    ],
    impactScore: {
      "pre-pmf": {
        [METHODS.PMF]: 4,
        [METHODS.SEQ]: 3,
        [METHODS.UTILITY]: 2,
      },
      finding: {
        [METHODS.PMF]: 3,
        [METHODS.SEQ]: 3,
        [METHODS.MAZE]: 2,
      },
      scaling: {
        [METHODS.NPS]: 3,
        [METHODS.CSAT]: 2,
        [METHODS.ACTIVATION]: 2,
      },
      optimize: {
        [METHODS.CES]: 2,
        [METHODS.SUS]: 2,
        [METHODS.USABILITY_NOTE]: 2,
      },
    },
  },

  // Product & Research Context (4)
  {
    id: "project-stage",
    text: "Where is your squad in the double diamond?",
    helper: "Stage influences discovery vs. validation.",
    group: "product-context",
    type: "single",
    options: [
      { value: "discover", label: "Discover", icon: Compass },
      { value: "define", label: "Define", icon: Map },
      { value: "develop", label: "Develop", icon: Palette },
      { value: "validate", label: "Validate", icon: Microscope },
    ],
    impactScore: {
      discover: {
        [METHODS.INTERVIEWS]: 3,
        [METHODS.DIARY]: 2,
        [METHODS.PANEL]: 2,
      },
      define: {
        [METHODS.JOURNEY]: 3,
        [METHODS.FOCUS_GROUP]: 2,
        [METHODS.QUANT]: 2,
      },
      develop: {
        [METHODS.MODERATED]: 3,
        [METHODS.SUS]: 2,
        [METHODS.MAZE]: 3,
      },
      validate: {
        [METHODS.MAZE]: 3,
        [METHODS.SEQ]: 2,
        [METHODS.CSAT]: 2,
      },
    },
  },
  {
    id: "audience-type",
    text: "Who do you need to hear from?",
    helper: "Choose the audience that represents your current risk.",
    group: "product-context",
    type: "single",
    options: [
      { value: "customers", label: "Existing customers / members", icon: Users },
      { value: "prospects", label: "Prospects or lapsed users", icon: Target },
      { value: "niche", label: "Specific niche or segment", icon: Map },
      { value: "broad", label: "General population", icon: Globe },
    ],
    impactScore: {
      customers: {
        [METHODS.NPS]: 2,
        [METHODS.CSAT]: 2,
        [METHODS.CES]: 2,
        [METHODS.BREAKFAST]: 2,
      },
      prospects: {
        [METHODS.INTERVIEWS]: 2,
        [METHODS.PMF]: 2,
        [METHODS.QUANT]: 3,
      },
      niche: {
        [METHODS.FOCUS_GROUP]: 2,
        [METHODS.DIARY]: 2,
        [METHODS.PANEL]: 2,
      },
      broad: {
        [METHODS.QUANT]: 3,
        [METHODS.PMF]: 2,
        [METHODS.MAZE]: 2,
      },
    },
  },
  {
    id: "product-maturity",
    text: "How mature is the experience you're studying?",
    helper: "Maturity guides whether we chase growth or polish.",
    group: "product-context",
    type: "single",
    options: [
      { value: "beta", label: "Beta / concept", icon: PlugZap },
      { value: "launching", label: "Launch-ready", icon: Target },
      { value: "scaling", label: "Scaling quickly", icon: TrendingUp },
      { value: "mature", label: "Mature & optimized", icon: BarChart },
    ],
    impactScore: {
      beta: {
        [METHODS.INTERVIEWS]: 2,
        [METHODS.MODERATED]: 2,
        [METHODS.DIARY]: 2,
      },
      launching: {
        [METHODS.MODERATED]: 3,
        [METHODS.MAZE]: 2,
        [METHODS.SEQ]: 2,
      },
      scaling: {
        [METHODS.NPS]: 3,
        [METHODS.CSAT]: 2,
        [METHODS.PMF]: 2,
      },
      mature: {
        [METHODS.CES]: 2,
        [METHODS.SUS]: 2,
        [METHODS.ACTIVATION]: 2,
      },
    },
  },
  {
    id: "research-cadence",
    text: "What's the cadence for this initiative?",
    helper: "Helps us recommend ongoing vs. project-based methods.",
    group: "product-context",
    type: "single",
    options: [
      { value: "once", label: "One-time project", icon: CalendarCheck },
      { value: "quarterly", label: "Quarterly pulse", icon: Clock },
      { value: "continuous", label: "Continuous discovery", icon: Workflow },
      { value: "adhoc", label: "As-needed / ad-hoc", icon: Shuffle },
    ],
    impactScore: {
      once: {
        [METHODS.MODERATED]: 1,
        [METHODS.QUANT]: 1,
      },
      quarterly: {
        [METHODS.NPS]: 2,
        [METHODS.CSAT]: 2,
        [METHODS.SEQ]: 2,
      },
      continuous: {
        [METHODS.PANEL]: 3,
        [METHODS.DIARY]: 2,
        [METHODS.ACTIVATION]: 2,
      },
      adhoc: {
        [METHODS.BREAKFAST]: 2,
        [METHODS.USABILITY_NOTE]: 2,
      },
    },
  },

  // Resources & Timeline (4)
  {
    id: "timeline",
    text: "How fast do you need answers?",
    helper: "We convert this into weeks for the plan.",
    group: "resources-timeline",
    type: "scale",
    options: [
      { value: "fast", label: "1-2 weeks (rapid pulse)", icon: Clock },
      { value: "moderate", label: "3-4 weeks", icon: CalendarCheck },
      { value: "deep", label: "5-8 weeks", icon: CalendarCheck },
      { value: "program", label: "Always-on / program", icon: Workflow },
    ],
    impactScore: {
      fast: {
        [METHODS.MAZE]: 2,
        [METHODS.SEQ]: 2,
        [METHODS.BREAKFAST]: 2,
        [METHODS.USABILITY_NOTE]: 2,
      },
      moderate: {
        [METHODS.MODERATED]: 2,
        [METHODS.QUANT]: 2,
        [METHODS.SUS]: 1,
      },
      deep: {
        [METHODS.DIARY]: 3,
        [METHODS.JOURNEY]: 2,
        [METHODS.PANEL]: 2,
      },
      program: {
        [METHODS.PANEL]: 3,
        [METHODS.ACTIVATION]: 3,
        [METHODS.NPS]: 2,
      },
    },
  },
  {
    id: "budget",
    text: "What's your external budget look like?",
    helper: "Internal-only stacks unlock $0 methods.",
    group: "resources-timeline",
    type: "single",
    options: [
      { value: "limited", label: "Limited • $0–1K", icon: WalletMinimal },
      { value: "moderate", label: "Moderate • $1–3K", icon: WalletCards },
      { value: "full", label: "Full • $5–100K", icon: Wallet },
      { value: "capacity", label: "Team capacity only", icon: Users },
    ],
    impactScore: {
      limited: {
        [METHODS.USABILITY_NOTE]: 2,
        [METHODS.SEQ]: 2,
        [METHODS.UTILITY]: 2,
      },
      moderate: {
        [METHODS.INTERVIEWS]: 1,
        [METHODS.NPS]: 1,
        [METHODS.CSAT]: 1,
      },
      full: {
        [METHODS.FOCUS_GROUP]: 2,
        [METHODS.PMF]: 2,
        [METHODS.QUANT]: 2,
      },
      capacity: {
        [METHODS.USABILITY_NOTE]: 3,
        [METHODS.ACTIVATION]: 2,
        [METHODS.BREAKFAST]: 2,
      },
    },
  },
  {
    id: "team-shape",
    text: "Who's available to execute?",
    helper: "More hands unlock moderated work.",
    group: "resources-timeline",
    type: "single",
    options: [
      { value: "solo", label: "Solo researcher", icon: User },
      { value: "squad", label: "Research + squad support", icon: Users },
      { value: "multi", label: "Multi-team collaboration", icon: Workflow },
      { value: "vendor", label: "Need vendor to run point", icon: Building2 },
    ],
    impactScore: {
      solo: {
        [METHODS.SEQ]: 1,
        [METHODS.USABILITY_NOTE]: 2,
        [METHODS.UTILITY]: 1,
      },
      squad: {
        [METHODS.MODERATED]: 2,
        [METHODS.INTERVIEWS]: 2,
        [METHODS.MAZE]: 1,
      },
      multi: {
        [METHODS.JOURNEY]: 2,
        [METHODS.FOCUS_GROUP]: 2,
        [METHODS.PANEL]: 1,
      },
      vendor: {
        [METHODS.PMF]: 2,
        [METHODS.QUANT]: 2,
        [METHODS.FOCUS_GROUP]: 2,
      },
    },
  },
  {
    id: "available-tools",
    text: "Which approved tools do you already have access to?",
    helper: "Select all that are ready to use today.",
    group: "resources-timeline",
    type: "multiple",
    options: [
      { value: "qualtrics", label: "Qualtrics", icon: BarChart },
      { value: "purple-hub", label: "Purple Hub", icon: PlugZap },
      { value: "maze", label: "Maze", icon: Target },
      { value: "figma", label: "Figma / FigJam", icon: Palette },
      { value: "miro", label: "Miro", icon: Workflow },
      { value: "cursor", label: "Cursor", icon: PenSquare },
      { value: "ai", label: "ChatGPT / Gemini / Notebook LLM", icon: Sparkles },
      { value: "google-suite", label: "Google Forms / Sheets / Docs / Analytics", icon: FileText },
    ],
    impactScore: {
      qualtrics: {
        [METHODS.PMF]: 2,
        [METHODS.NPS]: 2,
        [METHODS.QUANT]: 2,
      },
      "purple-hub": {
        [METHODS.INTERVIEWS]: 1,
        [METHODS.FOCUS_GROUP]: 1,
        [METHODS.PMF]: 1,
      },
      maze: {
        [METHODS.MAZE]: 4,
        [METHODS.SUS]: 2,
        [METHODS.SEQ]: 1,
      },
      figma: {
        [METHODS.MODERATED]: 1,
        [METHODS.SUS]: 1,
      },
      miro: {
        [METHODS.JOURNEY]: 2,
        [METHODS.FOCUS_GROUP]: 1,
      },
      cursor: {
        [METHODS.USABILITY_NOTE]: 2,
        [METHODS.BREAKFAST]: 1,
      },
      ai: {
        [METHODS.DIARY]: 1,
        [METHODS.INTERVIEWS]: 1,
        [METHODS.USABILITY_NOTE]: 1,
      },
      "google-suite": {
        [METHODS.QUANT]: 1,
        [METHODS.CSAT]: 1,
        [METHODS.CES]: 1,
        [METHODS.ACTIVATION]: 1,
      },
    },
  },

  // Methodology & Approach (4)
  {
    id: "method-format",
    text: "Do you have a preferred format?",
    helper: "Remote-first unlocks async accelerators.",
    group: "methodology-approach",
    type: "single",
    options: [
      { value: "remote", label: "Remote / online only", icon: Laptop },
      { value: "hybrid", label: "Hybrid approach", icon: Shuffle },
      { value: "in-person", label: "In-person preferred", icon: Users },
      { value: "no-preference", label: "No preference", icon: Compass },
    ],
    impactScore: {
      remote: {
        [METHODS.MAZE]: 2,
        [METHODS.SEQ]: 1,
        [METHODS.QUANT]: 1,
      },
      hybrid: {
        [METHODS.MODERATED]: 1,
        [METHODS.INTERVIEWS]: 1,
        [METHODS.FOCUS_GROUP]: 1,
      },
      "in-person": {
        [METHODS.BREAKFAST]: 2,
        [METHODS.FOCUS_GROUP]: 1,
      },
      "no-preference": {
        [METHODS.JOURNEY]: 1,
        [METHODS.PANEL]: 1,
      },
    },
  },
  {
    id: "stakeholder-presence",
    text: "How hands-on should stakeholders be?",
    helper: "Great buy-in often means inviting stakeholders in.",
    group: "methodology-approach",
    type: "single",
    options: [
      { value: "active", label: "Active participation required", icon: Users },
      { value: "observe", label: "Observe silently", icon: Eye },
      { value: "final", label: "Join only for final playback", icon: Presentation },
      { value: "none", label: "No stakeholder involvement", icon: XCircle },
    ],
    impactScore: {
      active: {
        [METHODS.FOCUS_GROUP]: 2,
        [METHODS.JOURNEY]: 2,
      },
      observe: {
        [METHODS.MODERATED]: 2,
        [METHODS.INTERVIEWS]: 2,
      },
      final: {
        [METHODS.QUANT]: 1,
        [METHODS.NPS]: 1,
      },
      none: {
        [METHODS.SEQ]: 1,
        [METHODS.USABILITY_NOTE]: 1,
      },
    },
  },
  {
    id: "prioritization-help",
    text: "Do you need help prioritizing insights?",
    helper: "We'll recommend frameworks that output prioritization stories.",
    group: "methodology-approach",
    type: "single",
    options: [
      { value: "yes", label: "Yes, need a prioritization framework", icon: Target },
      { value: "helpful", label: "Helpful but not critical", icon: Compass },
      { value: "have", label: "Already have one", icon: CheckCircle2 },
      { value: "no", label: "Not required", icon: MinusCircle },
    ],
    impactScore: {
      yes: {
        [METHODS.JOURNEY]: 2,
        [METHODS.QUANT]: 2,
        [METHODS.ACTIVATION]: 1,
      },
      helpful: {
        [METHODS.INTERVIEWS]: 1,
        [METHODS.MODERATED]: 1,
      },
      have: {},
      no: {},
    },
  },
  {
    id: "impact-signal",
    text: "Which signal matters most right now?",
    helper: "Choose what leadership is asking about.",
    group: "methodology-approach",
    type: "single",
    options: [
      { value: "loyalty", label: "Loyalty / satisfaction", icon: Heart },
      { value: "effort", label: "Ease / operational effort", icon: Gauge },
      { value: "usability", label: "Usability depth", icon: MousePointerClick },
      { value: "go-to-market", label: "Go-to-market validation", icon: Megaphone },
    ],
    impactScore: {
      loyalty: {
        [METHODS.NPS]: 3,
        [METHODS.CSAT]: 2,
        [METHODS.UTILITY]: 1,
      },
      effort: {
        [METHODS.CES]: 3,
        [METHODS.SEQ]: 2,
      },
      usability: {
        [METHODS.MODERATED]: 3,
        [METHODS.SUS]: 2,
        [METHODS.USABILITY_NOTE]: 2,
      },
      "go-to-market": {
        [METHODS.QUANT]: 2,
        [METHODS.PMF]: 2,
        [METHODS.BREAKFAST]: 1,
      },
    },
  },
]
