import {
  Activity,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Coffee,
  Heart,
  Map,
  MessageCircle,
  MonitorPlay,
  MousePointerClick,
  NotebookPen,
  Share2,
  Smile,
  Target,
  TrendingUp,
  Users,
  Users2,
  Zap,
} from "lucide-react"
import type { JSX } from "react"

import { getSubstitutesForMethod } from "@/lib/method-categories"

type MethodCategoryKey =
  | "qualitative"
  | "pmf"
  | "usability"
  | "satisfaction"
  | "quantitative"
  | "strategy"
  | "operations"

type ToolTier = "free" | "paid" | "internal"

interface MethodTool {
  name: string
  tier: ToolTier
  category: string
  price: string
  isInternal?: boolean
}

export interface ResearchMethod {
  name: string
  icon: JSX.Element
  category: MethodCategoryKey
  description: string
  whenToUse: string
  attentionPoints: string[]
  tools: MethodTool[]
  steps: string[]
  timeline: {
    setup: string
    execution: string
    analysis: string
    total: string
  }
  estimatedCost: {
    min: number
    max: number
    currency: "USD"
  }
  canRunInParallel: boolean
  aiOptimization: {
    suggestion: string
    tools: string[]
  }
  vendors?: string
  possibleSubstitutes?: string[]
  isInternal?: boolean
}

const METHOD_LIBRARY: ResearchMethod[] = [
  {
    name: "In-Depth User Interviews",
    icon: <MessageCircle className="h-6 w-6" />,
    category: "qualitative",
    description: "One-on-one conversations to reveal motivations, pain points, and mental models.",
    whenToUse: "Use when you're framing the problem or need to understand the story behind quantitative signals.",
    attentionPoints: [
      "Recruit 30% more than needed to offset no-shows and keep pace.",
      "Record (with consent) so stakeholders hear verbatims, not paraphrases.",
      "Document discussion guides but stay flexible when users surface surprises.",
      "Timebox rapid debriefs after every session—memory is a terrible database.",
    ],
    tools: [
      { name: "Google Meet", tier: "free", category: "Live sessions", price: "$0" },
      { name: "Purple Hub", tier: "paid", category: "Recruitment & incentives", price: "$600-2,000" },
      { name: "Google Docs", tier: "free", category: "Interview notes", price: "$0" },
      { name: "Notebook LLM", tier: "internal", category: "Qualitative synthesis", price: "Included", isInternal: true },
    ],
    steps: [
      "Align on the decision you must unlock and define your learning goals.",
      "Draft a screener and flexible discussion guide.",
      "Recruit 5-8 qualified participants (plus backups) through Purple Hub or existing lists.",
      "Facilitate 45-60 minute sessions, probing for context and emotion.",
      "Synthesize in Google Docs and highlight quotes to share in Cursor.",
    ],
    timeline: { setup: "3 days", execution: "1-2 weeks", analysis: "4 days", total: "2-3 weeks" },
    estimatedCost: { min: 0, max: 1000, currency: "USD" },
    canRunInParallel: false,
    aiOptimization: {
      suggestion: "Use Notebook LLM or ChatGPT to tag transcripts, summarize sentiment, and draft topline narratives.",
      tools: ["Notebook LLM", "ChatGPT", "Cursor"],
    },
    vendors: "Pinch|Folk|Friends & Friends",
  },
  {
    name: "Focus Group Sprint",
    icon: <Users2 className="h-6 w-6" />,
    category: "qualitative",
    description: "Small group conversations (4-6 people) for rapid signal plus stakeholder exposure.",
    whenToUse:
      "Use when executives want to listen live, when you’re pressure-testing messaging, or when you need to hear multiple segments in one block.",
    attentionPoints: [
      "Cap sessions at 90 minutes—energy drops fast online.",
      "Facilitate with two researchers so one can manage chat and energy.",
      "Invite stakeholders as silent observers to build empathy without derailing sessions.",
      "Never replace usability tests with focus groups—they answer different questions.",
    ],
    tools: [
      { name: "Google Meet", tier: "free", category: "Live facilitation", price: "$0" },
      { name: "Mural", tier: "internal", category: "Collaborative activities", price: "Included", isInternal: true },
      { name: "Purple Hub", tier: "paid", category: "Recruitment", price: "$800-2,400" },
    ],
    steps: [
      "Co-create the agenda and warm-ups with stakeholders.",
      "Design interactive boards in Mural to keep conversation tangible.",
      "Recruit participants plus backups to handle last-minute conflicts.",
      "Facilitate and capture verbatims + quotes.",
      "Publish a highlight reel in Cursor the same week.",
    ],
    timeline: { setup: "1 week", execution: "2 days", analysis: "3 days", total: "1.5 weeks" },
    estimatedCost: { min: 1500, max: 4000, currency: "USD" },
    canRunInParallel: false,
    aiOptimization: {
      suggestion: "Use ChatGPT to cluster sticky-note exports into themes and auto-draft playback boards inside Cursor.",
      tools: ["ChatGPT", "Cursor", "Gemini"],
    },
    vendors: "Pinch|Folk|Friends & Friends",
  },
  {
    name: "Breakfast with Customers",
    icon: <Coffee className="h-6 w-6" />,
    category: "qualitative",
    description: "Casual 45-minute conversations that prioritize rapport over decks.",
    whenToUse: "Use when you need fast context, leadership wants to hear voices, or you're on the road with squads.",
    attentionPoints: [
      "Share 2-3 prompts beforehand so the chat stays focused without feeling scripted.",
      "Limit to five participants; anything more turns into a webinar.",
      "Capture notes immediately—these sessions rely on memory more than recordings.",
      "Close the loop quickly with what you heard and what will change.",
    ],
    tools: [
      { name: "Google Meet", tier: "free", category: "Lightweight sessions", price: "$0" },
      { name: "Google Docs", tier: "free", category: "Rapid note-taking", price: "$0" },
      { name: "Purple Hub", tier: "paid", category: "Recruitment & incentives", price: "$500-900" },
    ],
    steps: [
      "Align on the mystery you’re trying to solve in the next sprint.",
      "Invite 3-5 customers that match the scenario.",
      "Facilitate an informal conversation while capturing verbatims.",
      "Summarize quotes and clear asks in Google Docs.",
      "Share a one-page recap with leadership the same day.",
    ],
    timeline: { setup: "2 days", execution: "1 week", analysis: "2 days", total: "1.5 weeks" },
    estimatedCost: { min: 0, max: 900, currency: "USD" },
    canRunInParallel: false,
    aiOptimization: {
      suggestion: "Drop raw notes into ChatGPT to generate executive-ready summaries and highlight quotable moments.",
      tools: ["ChatGPT", "Notebook LLM", "Cursor"],
    },
    vendors: "Pinch|Folk",
  },
  {
    name: "Community Research Panel",
    icon: <Share2 className="h-6 w-6" />,
    category: "qualitative",
    description: "An always-on community you can activate weekly for surveys, concept tests, or co-creation.",
    whenToUse:
      "Use when you run continuous discovery or want to retire one-off recruiting costs for recurring work.",
    attentionPoints: [
      "Treat the panel like a community—share back findings and offer clear value.",
      "Rotate activities (polls, missions, async diaries) to maintain engagement.",
      "Sunset inactive members quarterly to keep the panel healthy.",
      "Centralize consent, incentives, and opt-outs in one tracker.",
    ],
    tools: [
      { name: "Purple Hub", tier: "paid", category: "Panel management", price: "$800-1,500" },
      { name: "Google Sheets", tier: "free", category: "Participant CRM", price: "$0" },
      { name: "Maze", tier: "internal", category: "Async studies", price: "Included", isInternal: true },
    ],
    steps: [
      "Define the core segments you need on demand.",
      "Recruit an initial cohort (20-40) with clear expectations on cadence and incentives.",
      "Plan recurring pulses (monthly check-ins, quick polls, pilot programs).",
      "Track engagement, participation, and incentives inside Google Sheets.",
      "Share a quarterly impact note to keep members active.",
    ],
    timeline: { setup: "1 week", execution: "Continuous", analysis: "Weekly pulse", total: "Continuous program" },
    estimatedCost: { min: 0, max: 1500, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Use Gemini to instantly tag panel responses and route themes to the right squads.",
      tools: ["Gemini", "Notebook LLM", "ChatGPT"],
    },
    vendors: "Offerwise|Saneli",
  },
  {
    name: "Diary Studies",
    icon: <BookOpen className="h-6 w-6" />,
    category: "qualitative",
    description: "Longitudinal entries that reveal routines, emotions, and pain points over time.",
    whenToUse:
      "Use when behaviors span multiple days/channels (budgeting, onboarding, service recovery) or when context shifts quickly.",
    attentionPoints: [
      "Design prompts that take <2 minutes; otherwise participants drop out.",
      "Offer multiple formats (voice note, text, photo) to reduce friction.",
      "Send reminders and midpoint nudges—attrition is normal.",
      "Pair diaries with follow-up interviews to clarify contradictions.",
    ],
    tools: [
      { name: "Google Forms", tier: "free", category: "Daily prompts", price: "$0" },
      { name: "Google Sheets", tier: "free", category: "Entry tracking", price: "$0" },
      { name: "Notebook LLM", tier: "internal", category: "Qualitative synthesis", price: "Included", isInternal: true },
    ],
    steps: [
      "Define the behaviors you must observe and craft concise prompts.",
      "Recruit 10-15 participants and over-recruit by 30% to offset drop-off.",
      "Monitor entries daily and tag interesting moments for follow-up.",
      "Host a wrap-up interview to connect dots and confirm insights.",
      "Cluster findings in Notebook LLM and share highlight reels.",
    ],
    timeline: { setup: "5 days", execution: "2-3 weeks", analysis: "1 week", total: "3-4 weeks" },
    estimatedCost: { min: 0, max: 6000, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Use Notebook LLM to cluster diary entries per day and flag anomalies for researchers to double-click.",
      tools: ["Notebook LLM", "Gemini", "ChatGPT"],
    },
    vendors: "Pinch|Folk|Friends & Friends",
  },
  {
    name: "Journey Mapping Workshop",
    icon: <Map className="h-6 w-6" />,
    category: "strategy",
    description: "Collaborative mapping of every touchpoint, emotion, and backstage dependency.",
    whenToUse:
      "Use when you need cross-functional alignment on a current journey or when prioritizing roadmap bets across teams.",
    attentionPoints: [
      "Ground the map in actual research—clips, metrics, and quotes prevent fictional journeys.",
      "Limit scope to one persona + scenario for actionability.",
      "Invite ops, tech, and support so backstage realities surface early.",
      "Translate findings into backlog-ready briefs quickly; maps age fast.",
    ],
    tools: [
      { name: "Mural", tier: "internal", category: "Workshop canvas", price: "Included", isInternal: true },
      { name: "Figma", tier: "internal", category: "Visual storytelling", price: "Included", isInternal: true },
      { name: "Cursor", tier: "internal", category: "Documentation & enablement", price: "Included", isInternal: true },
    ],
    steps: [
      "Synthesize existing research into stages, pain points, and wow moments.",
      "Run a 2-hour workshop to map frontstage, backstage, and emotional layers.",
      "Vote on the top friction points/opportunities per stage.",
      "Document owner + next steps in Cursor.",
      "Share a short playback linking insights to roadmap bets.",
    ],
    timeline: { setup: "4 days", execution: "1 week", analysis: "4 days", total: "2 weeks" },
    estimatedCost: { min: 0, max: 2500, currency: "USD" },
    canRunInParallel: false,
    aiOptimization: {
      suggestion: "Use Cursor to convert raw workshop boards into stakeholder-ready narratives with calls to action.",
      tools: ["Cursor", "ChatGPT", "Gemini"],
    },
    vendors: "Friends & Friends|Sensorama",
  },
  {
    name: "Sean Ellis Test (PMF Survey)",
    icon: <Target className="h-6 w-6" />,
    category: "pmf",
    description: "The industry-standard PMF benchmark asking how customers would feel if they lost access.",
    whenToUse:
      "Use for betas, early growth squads, or any time you need a confident PMF read for leadership and investors.",
    attentionPoints: [
      "Segment by tenure/behavior—overall scores hide PMF pockets.",
      "Always pair the core question with open text to understand why people chose an answer.",
      "Target ≥40% 'very disappointed'; <30% signals PMF risk.",
      "Repeat quarterly to show momentum, not just a snapshot.",
    ],
    tools: [
      { name: "Qualtrics", tier: "paid", category: "Survey logic", price: "$1,500+" },
      { name: "Google Sheets", tier: "free", category: "Analysis & cohorting", price: "$0" },
      { name: "Purple Hub", tier: "paid", category: "Email distribution", price: "$800-1,800" },
    ],
    steps: [
      "Select the active audience (e.g., last 30-day usage).",
      "Deploy the survey via Purple Hub with the SE question + value prompts.",
      "Collect ≥100 responses for stable data.",
      "Slice by cohort to see where PMF is strongest.",
      "Share trends and the qualitative narrative for each cohort.",
    ],
    timeline: { setup: "4 days", execution: "1 week", analysis: "4 days", total: "2 weeks" },
    estimatedCost: { min: 800, max: 3000, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Use Gemini to cluster verbal responses and auto-tag promoters vs. detractors by persona.",
      tools: ["Gemini", "ChatGPT", "Notebook LLM"],
    },
    vendors: "Saneli|Offerwise",
  },
  {
    name: "SEQ (Single Ease Question)",
    icon: <Zap className="h-6 w-6" />,
    category: "pmf",
    description: "A quick 7-point ease question triggered immediately after a task.",
    whenToUse:
      "Use when you need a directional read on usability during PMF hunts or between moderated studies.",
    attentionPoints: [
      "Ask SEQ right after the task—delay kills recall.",
      "Pair the score with an open field to collect actionable reasons.",
      "Aim for ≥5.5 out of 7; anything lower indicates usability work.",
      "Track per task so you can prioritize improvements objectively.",
    ],
    tools: [
      { name: "Google Forms", tier: "free", category: "Micro-surveys", price: "$0" },
      { name: "Qualtrics", tier: "paid", category: "In-product triggers", price: "$1,500+" },
      { name: "Google Sheets", tier: "free", category: "Trend tracking", price: "$0" },
    ],
    steps: [
      "List critical flows (onboarding, disputes, payments).",
      "Deploy SEQ immediately post-flow via intercept or follow-up email.",
      "Collect ≥30 responses per task to stabilize averages.",
      "Analyze dips and tie to qualitative observations.",
      "Share a simple leaderboard to focus squads.",
    ],
    timeline: { setup: "2 days", execution: "1 week", analysis: "3 days", total: "2 weeks" },
    estimatedCost: { min: 0, max: 900, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Let ChatGPT summarize open-ended SEQ responses and auto-categorize pain points.",
      tools: ["ChatGPT", "Gemini", "Notebook LLM"],
    },
    vendors: "Sensorama|Try",
  },
  {
    name: "Custom Utility Question",
    icon: <CheckCircle2 className="h-6 w-6" />,
    category: "pmf",
    description: "A lightweight value pulse ('How valuable was this today?') tracked between larger surveys.",
    whenToUse:
      "Use between major releases, after experiments, or when budgets don't allow for full PMF studies.",
    attentionPoints: [
      "Anchor the scale (e.g., not valuable → game changing) for consistency.",
      "Ask for the reason right after the rating to capture actionable quotes.",
      "Publish the metric alongside adoption data so teams connect value to behavior.",
      "Rotate audiences (new vs. power users) to spot shifting perception.",
    ],
    tools: [
      { name: "Google Forms", tier: "free", category: "Micro-surveys", price: "$0" },
      { name: "ChatGPT", tier: "internal", category: "Response summarization", price: "Included", isInternal: true },
      { name: "Gemini", tier: "internal", category: "Theme detection", price: "Included", isInternal: true },
    ],
    steps: [
      "Embed the question after key flows or in weekly newsletters.",
      "Collect responses continuously and log them in Google Sheets.",
      "Tag quotes by persona, plan, and lifecycle stage.",
      "Share a rolling 4-week average in squad reviews.",
      "Highlight verbatims that explain spikes or dips.",
    ],
    timeline: { setup: "2 days", execution: "1 week", analysis: "2 days", total: "1 week" },
    estimatedCost: { min: 0, max: 800, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Use Gemini or ChatGPT to turn hundreds of comments into dashboards and alert the right squads.",
      tools: ["Gemini", "ChatGPT", "Cursor"],
    },
    vendors: "Saneli|Offerwise",
  },
  {
    name: "NPS (Net Promoter Score)",
    icon: <Heart className="h-6 w-6" />,
    category: "satisfaction",
    description: "The loyalty benchmark asking how likely customers are to recommend you.",
    whenToUse: "Use quarterly once you have a stable base or when leadership wants a directional loyalty read.",
    attentionPoints: [
      "Segment by tenure/plan; overall scores hide unhappy cohorts.",
      "Detractor comments are gold—prioritize them.",
      "Avoid blasting monthly—quarterly/biannual prevents fatigue.",
      "Pair NPS with adoption or retention data to explain shifts.",
    ],
    tools: [
      { name: "Qualtrics", tier: "paid", category: "Survey automation", price: "$1,500+" },
      { name: "Google Forms", tier: "free", category: "Lightweight deployment", price: "$0" },
      { name: "Purple Hub", tier: "paid", category: "Email distribution", price: "$600-1,500" },
    ],
    steps: [
      "Define sampling rules (active customers, churned cohorts, prospects).",
      "Send the NPS question + 'Why?' prompt.",
      "Calculate NPS (Promoters minus Detractors) and slice by cohort.",
      "Highlight top drivers behind promoters/detractors.",
      "Share recommended plays (retain, upsell, educate).",
    ],
    timeline: { setup: "3 days", execution: "1 week", analysis: "3 days", total: "2 weeks" },
    estimatedCost: { min: 0, max: 2000, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Use Gemini to classify NPS comments automatically and push summaries into Google Sheets dashboards.",
      tools: ["Gemini", "ChatGPT", "Notebook LLM"],
    },
    vendors: "Saneli|Offerwise",
  },
  {
    name: "CSAT (Customer Satisfaction Score)",
    icon: <Smile className="h-6 w-6" />,
    category: "satisfaction",
    description: "A quick satisfaction pulse after a specific interaction or transaction.",
    whenToUse: "Use around support, onboarding, fulfillment, or any high-impact touchpoint.",
    attentionPoints: [
      "Keep it short (one rating plus optional 'Why?').",
      "Trigger right after the experience to keep context fresh.",
      "Aim for ≥80% satisfied; below that requires root-cause analysis.",
      "Share daily trends with operations for quick fixes.",
    ],
    tools: [
      { name: "Google Forms", tier: "free", category: "Transactional pulse", price: "$0" },
      { name: "Qualtrics", tier: "paid", category: "Workflow automation", price: "$1,500+" },
      { name: "Google Sheets", tier: "free", category: "Trend tracking", price: "$0" },
    ],
    steps: [
      "Configure automatic triggers post-support or task completion.",
      "Collect ratings + comments continuously.",
      "Flag low scores for follow-up and categorize root causes.",
      "Publish a weekly pulse per squad.",
      "Close the loop with customers when you act on feedback.",
    ],
    timeline: { setup: "2 days", execution: "1 week", analysis: "2 days", total: "1 week" },
    estimatedCost: { min: 0, max: 900, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Use ChatGPT to summarize CSAT verbatims and auto-route them to the owning squad.",
      tools: ["ChatGPT", "Gemini", "Notebook LLM"],
    },
    vendors: "Saneli|Offerwise",
  },
  {
    name: "CES (Customer Effort Score)",
    icon: <Activity className="h-6 w-6" />,
    category: "satisfaction",
    description: "Measures how easy it was for customers to resolve an issue or complete a task.",
    whenToUse: "Use around support resolution, onboarding, or operational hand-offs impacting retention.",
    attentionPoints: [
      "Deploy immediately after the experience; effort fades over time.",
      "Pair the score with a 'What made this hard?' prompt.",
      "Track per journey stage to see where effort spikes.",
      "Correlate with repeat contact and resolution time.",
    ],
    tools: [
      { name: "Google Forms", tier: "free", category: "Transactional surveys", price: "$0" },
      { name: "Qualtrics", tier: "paid", category: "Workflow automation", price: "$1,500+" },
      { name: "Google Sheets", tier: "free", category: "Trend tracking", price: "$0" },
    ],
    steps: [
      "Identify journeys impacting retention (support tickets, disputes, onboarding).",
      "Deploy CES immediately and collect responses continuously.",
      "Analyze drivers of high effort plus operational metrics.",
      "Share weekly with operations/product for process fixes.",
      "Highlight improvements so front-line teams see impact.",
    ],
    timeline: { setup: "2 days", execution: "1 week", analysis: "2 days", total: "1 week" },
    estimatedCost: { min: 0, max: 900, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Let Gemini categorize effort drivers and push summaries into Sheets or Slides automatically.",
      tools: ["Gemini", "ChatGPT", "Cursor"],
    },
    vendors: "Sensorama|Try",
  },
  {
    name: "SUS (System Usability Scale)",
    icon: <ClipboardCheck className="h-6 w-6" />,
    category: "usability",
    description: "The 10-question usability benchmark that yields a comparable score.",
    whenToUse: "Use after usability tests, before go-live, or when teams need a KPI for design quality.",
    attentionPoints: [
      "Use official wording—editing breaks the scale.",
      "Recruit 12-20 participants per test to stabilize the score.",
      "Pair SUS with qualitative clips so teams know what to fix.",
      "Translate scores into plain language (68 = average).",
    ],
    tools: [
      { name: "Google Forms", tier: "free", category: "Questionnaire delivery", price: "$0" },
      { name: "Maze", tier: "internal", category: "Participant flow & recording", price: "Included", isInternal: true },
      { name: "Google Sheets", tier: "free", category: "Score calculation", price: "$0" },
    ],
    steps: [
      "Decide which flows/prototypes need a SUS benchmark.",
      "Add the SUS survey at the end of usability sessions or Maze missions.",
      "Calculate scores in Sheets and compare with earlier releases.",
      "Highlight the lowest scoring statements as focus areas.",
      "Share the score + qualitative clips in the playback.",
    ],
    timeline: { setup: "2 days", execution: "1 week", analysis: "2 days", total: "1.5 weeks" },
    estimatedCost: { min: 0, max: 800, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Use ChatGPT to explain SUS trends to stakeholders and propose next experiments.",
      tools: ["ChatGPT", "Gemini", "Cursor"],
    },
    vendors: "Sensorama|Try",
  },
  {
    name: "Custom Usability Note",
    icon: <NotebookPen className="h-6 w-6" />,
    category: "usability",
    description: "An internal-only checklist of usability issues captured after design and QA reviews.",
    whenToUse: "Use between big studies to keep a usability drumbeat alive with minimal cost.",
    attentionPoints: [
      "Standardize the note (context, issue, severity, screenshot).",
      "Review notes weekly so squads swarm the highest impact items.",
      "Track 'issues closed per sprint' to show value.",
      "Use it to document heuristics debt, not just polish.",
    ],
    tools: [
      { name: "Google Docs", tier: "free", category: "Template & storage", price: "$0" },
      { name: "ChatGPT", tier: "internal", category: "Issue summarization", price: "Included", isInternal: true },
      { name: "Gemini", tier: "internal", category: "Theme detection", price: "Included", isInternal: true },
    ],
    steps: [
      "Create a shared template for logging issues.",
      "Schedule weekly 'UX note' reviews with design/research/PM.",
      "Log issues found during design reviews or QA walkthroughs.",
      "Prioritize fixes with PM/eng and track completion in the doc.",
      "Share a monthly digest with leadership to highlight improvements.",
    ],
    timeline: { setup: "1 day", execution: "Ongoing", analysis: "2 hours/week", total: "Continuous program" },
    estimatedCost: { min: 0, max: 0, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Ask ChatGPT to rewrite usability notes into Jira-ready tickets with reproduction steps.",
      tools: ["ChatGPT", "Cursor", "Gemini"],
    },
    vendors: "N/A",
    isInternal: true,
  },
  {
    name: "Moderated Usability Testing",
    icon: <MousePointerClick className="h-6 w-6" />,
    category: "usability",
    description: "Live sessions where researchers guide participants through tasks while observing behavior.",
    whenToUse:
      "Use for complex flows, fragile prototypes, or when you need to dig into mental models mid-session.",
    attentionPoints: [
      "Align on success metrics before you test.",
      "Dry-run prototypes to ensure links and handoffs behave.",
      "Record prototype + face when possible; playback builds empathy.",
      "Reserve 30 minutes post-session for note review and tagging.",
    ],
    tools: [
      { name: "Google Meet", tier: "free", category: "Live facilitation", price: "$0" },
      { name: "Maze", tier: "internal", category: "Task tracking & recording", price: "Included", isInternal: true },
      { name: "Figma Make", tier: "internal", category: "Prototype automation", price: "Included", isInternal: true },
    ],
    steps: [
      "Document objectives, tasks, and success criteria in a short brief.",
      "Stress-test prototypes in Figma/Figma Make.",
      "Recruit 5-8 participants through Purple Hub or panels.",
      "Moderate sessions, probing for expectations and workarounds.",
      "Synthesize severity-ranked issues and align on fixes within 48 hours.",
    ],
    timeline: { setup: "4 days", execution: "1 week", analysis: "4 days", total: "2 weeks" },
    estimatedCost: { min: 0, max: 2500, currency: "USD" },
    canRunInParallel: false,
    aiOptimization: {
      suggestion: "Use Figma Make and ChatGPT to spin prototype variants and prep scripts directly from findings.",
      tools: ["Figma Make", "ChatGPT", "Notebook LLM"],
    },
    vendors: "Sensorama|Try",
  },
  {
    name: "Maze Validation Sprint",
    icon: <MonitorPlay className="h-6 w-6" />,
    category: "usability",
    description: "Unmoderated Maze missions that capture task success, misclicks, and sentiment at scale.",
    whenToUse: "Use when timelines are tight, when prototypes are Maze-ready, or when you need directional metrics.",
    attentionPoints: [
      "Write crystal-clear tasks; no moderator is present to clarify.",
      "Pilot internally to validate logic, timers, and branching.",
      "Recruit 20-30 participants for stable directional data.",
      "Pair Maze data with follow-up interviews to understand why.",
    ],
    tools: [
      { name: "Maze", tier: "internal", category: "Unmoderated testing", price: "Included", isInternal: true },
      { name: "Figma", tier: "internal", category: "Prototype handoff", price: "Included", isInternal: true },
      { name: "Figma Make", tier: "internal", category: "Prototype automation", price: "Included", isInternal: true },
      { name: "Google Sheets", tier: "free", category: "Scorecards", price: "$0" },
    ],
    steps: [
      "Translate key tasks into Maze missions with clear success criteria.",
      "Pilot the mission with the squad to catch bugs early.",
      "Recruit participants through Purple Hub, customer lists, or panels.",
      "Monitor completion, misclicks, and time on task.",
      "Share a metrics table + highlight reel and log issues in the backlog.",
    ],
    timeline: { setup: "3 days", execution: "1 week", analysis: "3 days", total: "2 weeks" },
    estimatedCost: { min: 0, max: 900, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Leverage Maze AI plus ChatGPT to auto-generate playback decks for the squad.",
      tools: ["Maze", "ChatGPT", "Figma Make"],
    },
    vendors: "Sensorama|Try",
  },
  {
    name: "Quantitative Pulse Survey",
    icon: <BarChart3 className="h-6 w-6" />,
    category: "quantitative",
    description: "Fast, statistically directional surveys to size problems, demand, or preferences.",
    whenToUse: "Use when stakeholders ask “how many customers feel this?” or when validating qualitative hypotheses.",
    attentionPoints: [
      "Keep it under 10 questions—long surveys kill completion.",
      "Screen carefully so you’re measuring the right population.",
      "Plan incentives early so you can reach outside owned channels if needed.",
      "Visualize results with confidence intervals, not just percentages.",
    ],
    tools: [
      { name: "Qualtrics", tier: "paid", category: "Survey logic & targeting", price: "$1,500+" },
      { name: "Google Forms", tier: "free", category: "Lightweight collection", price: "$0" },
      { name: "Purple Hub", tier: "paid", category: "Recruitment & distribution", price: "$800-1,500" },
    ],
    steps: [
      "Document the decision you need to inform and outline hypotheses.",
      "Draft concise questions (screeners, core items, demographics) and pilot internally.",
      "Launch via Purple Hub or in-product placements and monitor completion.",
      "Analyze in Google Sheets, highlighting statistically significant differences.",
      "Share a narrative that pairs percentages with recommended actions.",
    ],
    timeline: { setup: "4 days", execution: "1 week", analysis: "4 days", total: "2 weeks" },
    estimatedCost: { min: 0, max: 3000, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Use Gemini to auto-build pivot tables and pull notable stats or quotes for your deck.",
      tools: ["Gemini", "ChatGPT", "Cursor"],
    },
    vendors: "Saneli|Offerwise",
  },
  {
    name: "Activation & Retention Metrics Review",
    icon: <TrendingUp className="h-6 w-6" />,
    category: "operations",
    description: "A recurring check of activation, engagement, and retention curves to guide research priorities.",
    whenToUse: "Use monthly or quarterly to see where customers drop off, then pair with qualitative research.",
    attentionPoints: [
      "Define the activation moment (e.g., first transaction) and track time-to-value.",
      "Segment cohorts by acquisition source, tenure, or behavior.",
      "Always pair a metric with a hypothesis—numbers alone rarely tell you what to fix.",
      "Share both momentum (improving cohorts) and risks so teams stay motivated.",
    ],
    tools: [
      { name: "Google Analytics", tier: "free", category: "Behavioral data", price: "$0" },
      { name: "Google Sheets", tier: "free", category: "Cohort tracking", price: "$0" },
      { name: "Gemini", tier: "internal", category: "Automated insights", price: "Included", isInternal: true },
    ],
    steps: [
      "Pull cohort data (signup date vs. retention) and visualize in Sheets.",
      "Highlight where activation drops or retention flattens.",
      "Combine metrics with qualitative signals (tickets, interviews) to explain the 'why'.",
      "Publish commentary plus recommended experiments for each squad.",
      "Update monthly so progress (or regressions) stay visible.",
    ],
    timeline: { setup: "3 days", execution: "Continuous", analysis: "2 days per cycle", total: "Continuous program" },
    estimatedCost: { min: 0, max: 0, currency: "USD" },
    canRunInParallel: true,
    aiOptimization: {
      suggestion: "Ask Gemini to describe cohort trends in plain language and flag anomalies for deeper research.",
      tools: ["Gemini", "ChatGPT", "Cursor"],
    },
    vendors: "N/A",
    isInternal: true,
  },
]

const methodMap = new Map(METHOD_LIBRARY.map((method) => [method.name, method]))

const CATEGORY_ORDER: MethodCategoryKey[] = [
  "qualitative",
  "pmf",
  "usability",
  "satisfaction",
  "quantitative",
  "strategy",
  "operations",
]

const TIMELINE_LIMITS: Record<string, number> = {
  fast: 14,
  medium: 30,
  deep: 60,
  ongoing: 365,
}

const BUDGET_LIMITS: Record<string, number> = {
  limited: 1000,
  moderate: 3000,
  full: 100000,
}

function parseTimelineLabel(label: string): number {
  const normalized = label.toLowerCase().trim()

  if (normalized.includes("continuous") || normalized.includes("ongoing")) {
    return 365
  }

  const rangeMatch = normalized.match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s*(week|weeks|day|days)/)
  if (rangeMatch) {
    const min = Number.parseFloat(rangeMatch[1])
    const max = Number.parseFloat(rangeMatch[2])
    const unit = rangeMatch[3]
    const avg = (min + max) / 2
    return unit.startsWith("week") ? avg * 7 : avg
  }

  const plusMatch = normalized.match(/(\d+(?:\.\d+)?)\s*\+\s*(week|weeks|day|days)/)
  if (plusMatch) {
    const value = Number.parseFloat(plusMatch[1])
    const unit = plusMatch[2]
    return unit.startsWith("week") ? value * 7 : value
  }

  const singleMatch = normalized.match(/(\d+(?:\.\d+)?)\s*(week|weeks|day|days)/)
  if (singleMatch) {
    const value = Number.parseFloat(singleMatch[1])
    const unit = singleMatch[2]
    return unit.startsWith("week") ? value * 7 : value
  }

  return 21
}

function methodTotalDays(method: ResearchMethod): number {
  return parseTimelineLabel(method.timeline.total)
}

function fitsTimeline(method: ResearchMethod, preference?: string): boolean {
  if (!preference || preference === "na" || preference === "ongoing") {
    return true
  }

  const limit = TIMELINE_LIMITS[preference]
  if (!limit) {
    return true
  }

  return methodTotalDays(method) <= limit
}

function fitsBudget(method: ResearchMethod, resources?: string): boolean {
  if (!resources || resources === "na") {
    return true
  }

  if (resources === "internal") {
    return Boolean(method.isInternal)
  }

  if (method.isInternal) {
    return true
  }

  const limit = BUDGET_LIMITS[resources]
  if (!limit) {
    return true
  }

  return method.estimatedCost.max <= limit
}

function prepareMethods(selected: ResearchMethod[], timelinePreference?: string, resources?: string) {
  return selected
    .filter((method) => fitsTimeline(method, timelinePreference) && fitsBudget(method, resources))
    .map((method) => ({
      ...method,
      possibleSubstitutes:
        method.possibleSubstitutes && method.possibleSubstitutes.length > 0
          ? method.possibleSubstitutes
          : getSubstitutesForMethod(method.name),
    }))
    .sort((a, b) => {
      const categoryDiff = CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category)
      if (categoryDiff !== 0) {
        return categoryDiff
      }
      return a.name.localeCompare(b.name)
    })
}

function getSingleAnswer(answers: Record<string, string | string[]>, key: string) {
  const value = answers[key]
  return typeof value === "string" && value !== "na" ? value : undefined
}

function getMultiAnswer(answers: Record<string, string | string[]>, key: string) {
  const value = answers[key]
  return Array.isArray(value) ? value.filter((item) => item !== "na") : []
}

export function generateRecommendations(answers: Record<string, string | string[]>) {
  const selectedTemplates: ResearchMethod[] = []
  const selectedNames = new Set<string>()
  const justifications: string[] = []

  const problemFocus = getSingleAnswer(answers, "problem")
  const clarity = getSingleAnswer(answers, "clarity")
  const insightType = getSingleAnswer(answers, "insight-type")
  const stage = getSingleAnswer(answers, "stage")
  const timelinePreference = getSingleAnswer(answers, "timeline")
  const valueProposition = getSingleAnswer(answers, "value-proposition")
  const productStage = getSingleAnswer(answers, "product-stage")
  const frequency = getSingleAnswer(answers, "frequency")
  const audience = getSingleAnswer(answers, "audience")
  const methodologyPreference = getSingleAnswer(answers, "methodology-pref")
  const stakeholderNeed = getSingleAnswer(answers, "stakeholders")
  const customerImpact = getSingleAnswer(answers, "customer-impact")
  const resourcesAnswer = answers["resources"]
  const resources = typeof resourcesAnswer === "string" ? resourcesAnswer : "na"
  const availableTools = new Set(getMultiAnswer(answers, "available-tools"))

  const addMethod = (name: string, reason?: string) => {
    if (selectedNames.has(name)) {
      return
    }

    const template = methodMap.get(name)
    if (!template) {
      return
    }

    selectedNames.add(name)
    selectedTemplates.push(template)
    if (reason) {
      justifications.push(reason)
    }
  }

  const needsDiscovery =
    problemFocus === "discover" ||
    insightType === "qualitative" ||
    clarity === "exploratory" ||
    stage === "discover"

  if (needsDiscovery) {
    addMethod("In-Depth User Interviews", "Exploratory questions are best answered by interviews first.")
    addMethod("Focus Group Sprint", "Stakeholders can hear multiple voices in one session.")
  }

  if (timelinePreference === "fast" || timelinePreference === "medium") {
    addMethod("Breakfast with Customers", "Fast, informal chats fit the timeline you requested.")
    addMethod("Maze Validation Sprint", "Maze runs asynchronously while teams keep shipping.")
    addMethod("Custom Usability Note", "A lightweight usability pulse keeps feedback flowing between big tests.")
  }

  if (timelinePreference === "deep" || timelinePreference === "ongoing") {
    addMethod("Diary Studies", "Longitudinal diaries match deeper timelines.")
    addMethod("Community Research Panel", "An always-on panel supports continuous discovery.")
  }

  if (stakeholderNeed === "active" || stakeholderNeed === "observe" || audience === "niche") {
    addMethod("Focus Group Sprint", "Stakeholders asked to participate, so we included a live format.")
    addMethod("Journey Mapping Workshop", "Journey workshops align multiple squads on the same narrative.")
  }

  if (stage === "define" || stage === "develop") {
    addMethod("Journey Mapping Workshop", "Journey mapping exposes friction before you lock roadmaps.")
  }

  const pmfFocus =
    valueProposition === "yes" ||
    valueProposition === "refine" ||
    productStage === "pre-pmf" ||
    productStage === "finding-pmf"

  if (pmfFocus) {
    addMethod("Sean Ellis Test (PMF Survey)", "PMF validation is your north star right now.")
    addMethod("SEQ (Single Ease Question)", "SEQ quantifies friction across pivotal tasks.")
    addMethod("Custom Utility Question", "A scrappy utility question keeps the signal fresh between big surveys.")
  }

  const needsMeasurement = problemFocus === "measure" || insightType === "quantitative" || insightType === "mixed"

  if (needsMeasurement) {
    addMethod("Quantitative Pulse Survey", "You asked for sizing, so we're pairing discovery with quant validation.")
    addMethod("CSAT (Customer Satisfaction Score)", "Transactional satisfaction shows whether interventions work.")
    addMethod("CES (Customer Effort Score)", "Effort is a leading indicator for churn and operational debt.")
  }

  const needsUsability =
    problemFocus === "test" ||
    stage === "develop" ||
    stage === "validate" ||
    insightType === "mixed" ||
    methodologyPreference === "online" ||
    methodologyPreference === "hybrid"

  if (needsUsability) {
    addMethod("Moderated Usability Testing", "Hands-on sessions reveal why people struggle.")
    addMethod("Maze Validation Sprint", "Maze gives you fast, directional usability data in parallel.")
    addMethod("SUS (System Usability Scale)", "SUS provides a benchmarkable score for leadership.")
    addMethod("Custom Usability Note", "A lightweight note keeps usability fixes flowing between studies.")
  }

  const retentionFocus = productStage === "post-pmf" || productStage === "mature" || customerImpact === "critical"

  if (retentionFocus) {
    addMethod("NPS (Net Promoter Score)", "Scaling teams rely on a loyalty metric to show momentum.")
    addMethod(
      "Activation & Retention Metrics Review",
      "Recurring retention reviews link voice-of-customer to adoption metrics.",
    )
  }

  if (audience === "prospects" || audience === "broad") {
    addMethod("Quantitative Pulse Survey", "Broader segments benefit from a representative quant read.")
  }

  if (customerImpact === "critical" || customerImpact === "important") {
    addMethod("CSAT (Customer Satisfaction Score)", "High-impact journeys deserve a transactional satisfaction pulse.")
    addMethod("CES (Customer Effort Score)", "Effort plus impact identifies the riskiest journeys.")
  }

  if (availableTools.has("panels")) {
    addMethod("Community Research Panel", "You already have panel tooling, so let's formalize cadence.")
  }

  if (availableTools.has("analytics")) {
    addMethod("Activation & Retention Metrics Review", "Analytics access means we can run this internally at zero cost.")
  }

  let prepared = prepareMethods(selectedTemplates, timelinePreference, resources)

  if (prepared.length === 0) {
    addMethod("In-Depth User Interviews", "When inputs are ambiguous, interviews unblock direction.")
    addMethod(
      "Quantitative Pulse Survey",
      "Pairing qualitative insight with a quick survey gives both depth and breadth.",
    )
    prepared = prepareMethods(selectedTemplates, timelinePreference, resources)
  }

  if (prepared.length === 1) {
    const [only] = prepared
    if (only.category === "qualitative") {
      addMethod("Quantitative Pulse Survey", "Qualitative learnings are stronger when sized quickly.")
    } else {
      addMethod("In-Depth User Interviews", "Numbers resonate more when paired with the reasons behind them.")
    }
    prepared = prepareMethods(selectedTemplates, timelinePreference, resources)
  }

  return {
    methods: prepared,
    justification: justifications.join(" "),
  }
}

export { generateRecommendations as getRecommendations }
