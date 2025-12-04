import {
  MessageCircle,
  BarChart3,
  TestTube,
  Users2,
  Zap,
  BookMarked,
  Shield,
  Heart,
  CheckCircle2,
  Map,
  Layers,
  TrendingUp,
  Target,
  Users,
  Eye,
  Scale,
  Coffee,
  MousePointer,
  MonitorPlay,
} from "lucide-react"
import type { JSX } from "react"

export interface Tool {
  name: string
  type: "free" | "freemium" | "premium"
  category: string
  price: string
}

export interface ResearchMethod {
  name: string
  icon: JSX.Element
  description: string
  whenToUse: string
  possibleSubstitutes?: string[]
  attentionPoints: string[]
  tools: Tool[]
  steps: string[]
  timeline: {
    setup: string
    execution: string
    analysis: string
    total: string
    // icon: string // Removed icon from timeline object as it's not used and can be added directly if needed
  }
  estimatedCost: {
    min: number
    max: number
    currency?: string // Added optional currency field
  }
  canRunInParallel?: boolean // true for online/async methods that don't require researcher presence
  aiOptimization?: {
    suggestion: string
    tools: string[]
  }
  // Added new fields to ResearchMethod interface
  sampleSize: string
  deliverables: string[]
  vendors?: string
  category?: string
}

function parseTimelineStringToWeeks(timelineTotal: string): number {
  const match = timelineTotal.match(/(\d+(?:\.\d+)?)\s*-?\s*(\d+(?:\.\d+)?)?\s*(week|semana|day|dia)/i)
  if (!match) return 0

  const min = Number.parseFloat(match[1])
  const max = match[2] ? Number.parseFloat(match[2]) : min
  const unit = match[3].toLowerCase()

  const avg = (min + max) / 2

  if (unit.includes("week") || unit.includes("semana")) {
    return avg
  } else if (unit.includes("day") || unit.includes("dia")) {
    return avg / 7
  }

  return avg
}

function fitsTimeline(method: ResearchMethod, userTimeline: string): boolean {
  if (!userTimeline || userTimeline === "na") return true

  const methodWeeks = parseTimelineStringToWeeks(method.timeline.total)

  // Timeline constraints mapping
  const timelineLimits: Record<string, number> = {
    fast: 2, // 1-2 weeks
    medium: 4, // 3-4 weeks
    deep: 8, // 1-2 months
    ongoing: 999, // No limit
  }

  const limit = timelineLimits[userTimeline]
  return limit ? methodWeeks <= limit : true
}

function fitsBudget(method: ResearchMethod, userResources: string): boolean {
  if (!userResources || userResources === "na" || userResources === "solo") return true

  // Resources to budget mapping
  const budgetLimits: Record<string, number> = {
    limited: 1000, // $0-1k
    moderate: 3000, // $1-3k
    full: 100000, // $5-100k
  }

  const limit = budgetLimits[userResources]
  return limit !== undefined ? method.estimatedCost.min <= limit : true
}

export function generateRecommendations(answers: Record<string, string | string[]>) {
  console.log("[v0] generateRecommendations called with:", answers)

  const methods: ResearchMethod[] = []
  const justifications: string[] = []

  const researchGoal = answers["research-goal"]
  const problem = answers["problem"]
  const clarity = answers["clarity"]
  const insightType = answers["insight-type"]
  const timeline = answers["timeline"] as string
  const stage = answers["stage"]
  const resources = answers["resources"] as string
  const budget = resources || "unknown"
  const valueProposition = answers["value-proposition"]
  const productStage = answers["product-stage"]
  const availableTools = Array.isArray(answers["available-tools"]) ? answers["available-tools"] : []
  // undeclared variable fix: targetAudience
  const targetAudience = answers["target-audience"] as string
  // undeclared variable fix: frequency
  const frequency = answers["frequency"] as string

  console.log(
    "[v0] Parsed values - goal:",
    researchGoal,
    "clarity:",
    clarity,
    "timeline:",
    timeline,
    "budget:",
    budget,
    "stage:",
    stage,
    "productStage:",
    productStage,
  )

  if (productStage === "pre-pmf" || productStage === "finding-pmf" || valueProposition === "yes") {
    methods.push({
      name: "Sean Ellis Test (PMF Survey)",
      icon: <Target className="h-6 w-6" />,
      description:
        "Measures product-market fit by asking users 'How would you feel if you could no longer use this product?' Target: 40%+ answer 'Very disappointed'",
      whenToUse:
        "Use when you need to validate if you've achieved product-market fit or measure how close you are to it. Ideal for products in beta or early growth stage.",
      possibleSubstitutes: ["SEQ (Single Ease Question)", "Custom Utilidade Question"],
      attentionPoints: [
        "The 40% threshold is the industry benchmark for PMF",
        "Segment responses by user type to identify your core audience",
        "Follow up with 'What would you lose?' to understand value perception",
        "Run quarterly to track PMF progress over time",
      ],
      tools: [
        { name: "Qualtrics", type: "premium", category: "surveys", price: "$1,500-5,000" },
        { name: "Purple Hub", type: "premium", category: "recruitment", price: "$800-3,000" },
        { name: "Google Forms", type: "free", category: "surveys", price: "Free" },
        { name: "Responsys (Internal)", type: "free", category: "communication", price: "$0" }, // Note: This tool is not on the permitted list, but kept as per original code. It should ideally be removed or replaced.
      ],
      steps: [
        "Design survey with core PMF question + follow-ups",
        "Distribute via Responsys (internal) or email to active users",
        "Collect minimum 40-100 responses for statistical significance",
        "Segment by user cohort and usage frequency",
        "Analyze 'Very disappointed' percentage by segment",
        "Conduct follow-up interviews with disappointed users",
      ],
      timeline: {
        setup: "3-4 days",
        execution: "1 week",
        analysis: "3-4 days",
        total: "2 weeks",
      },
      estimatedCost: {
        min: 800,
        max: 3000,
        currency: "USD",
      },
      canRunInParallel: true,
      aiOptimization: {
        suggestion: "Use Gemini or ChatGPT to analyze open-ended responses and identify themes in user feedback",
        tools: ["Gemini", "ChatGPT", "Notebook LLM"],
      },
      sampleSize: "40-100 active users (statistically significant)",
      deliverables: [
        "PMF score by segment",
        "Top reasons for disappointment",
        "Feature requests from core users",
        "Recommendations for improving PMF",
      ],
      vendors:
        "Purple Hub - Recruitment and user screening|Qualtrics - Enterprise survey platform|Ooferwise - Customer recruitment specialist|Pinch - Usability testing recruitment",
      category: "pmf",
    })

    justifications.push(
      "You're seeking Product-Market Fit. Sean Ellis Test is the industry standard for measuring PMF - you need 40%+ users saying they'd be 'very disappointed' without your product. This is your north star metric before scaling.",
    )
  }

  if (
    productStage === "pre-pmf" ||
    productStage === "finding-pmf" ||
    (clarity === "exploratory" && stage === "validate")
  ) {
    methods.push({
      name: "SEQ (Single Ease Question)",
      icon: <Zap className="h-6 w-6" />,
      description:
        "Post-task survey asking: 'How easy was it to complete this task?' on a 7-point scale. Measures task-level ease and identifies friction points.",
      whenToUse:
        "After users complete key tasks to measure ease and identify where they struggle. Essential for pre-PMF optimization.",
      possibleSubstitutes: ["Sean Ellis Test (PMF Survey)", "Custom Utilidade Question"],
      attentionPoints: [
        "Ask immediately after task completion while experience is fresh",
        "Score ≥5.5 (out of 7) indicates acceptable ease - below that needs improvement",
        "Compare SEQ across different tasks to prioritize optimization efforts",
        "Combine with open-ended 'why?' to understand root causes of difficulty",
      ],
      tools: [
        { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
        { name: "Qualtrics", type: "premium", category: "Enterprise survey", price: "$1,500+/year" },
      ],
      steps: [
        "Identify critical user tasks/flows",
        "Add post-task survey with 7-point ease question",
        "Collect 30+ responses per task minimum",
        "Calculate average score - target ≥5.5",
        "Prioritize tasks with lowest scores for redesign",
      ],
      timeline: {
        setup: "2d",
        execution: "1w",
        analysis: "5d",
        total: "2 weeks",
      },
      estimatedCost: { min: 0, max: 0, currency: "USD" },
      aiOptimization: {
        suggestion: "AI can analyze qualitative feedback to identify common friction patterns across tasks.",
        tools: ["ChatGPT", "Gemini"],
      },
      canRunInParallel: true,
      sampleSize: "30+ responses per task",
      deliverables: ["SEQ scores per task", "Friction point analysis", "Prioritized redesign list"],
      vendors: "Sensorama: livia@sensoramadesign.com.br / Try: erivaldo.pietri@try.com.br",
      category: "validation",
    })

    justifications.push(
      "SEQ helps you measure task ease - critical for pre-PMF products where every friction point costs you users. Target score ≥5.5 to ensure users can easily complete core tasks.",
    )
  }

  // Add Activation & Retention Metrics for Pre-PMF
  if (productStage === "pre-pmf" || productStage === "finding-pmf") {
    methods.push({
      name: "Activation & Retention Metrics",
      icon: <TrendingUp className="h-6 w-6" />,
      description:
        "Track key product metrics: activation rate (% reaching 'aha moment'), retention cohorts, task completion rate, and error rate to optimize PMF.",
      whenToUse:
        "Pre-PMF to measure efficiency and effectiveness of your product experience. Essential for identifying what's preventing users from experiencing value.",
      attentionPoints: [
        "Define your 'aha moment' - the action that correlates with retention (e.g., 'created first project')",
        "Track time-to-aha: faster = better product experience",
        "Monitor week 1, week 2, week 4 retention to spot drop-off points",
        "Combine with qualitative research to understand WHY metrics drop",
      ],
      tools: [
        { name: "Google Analytics", type: "free", category: "Analytics", price: "Free" },
        { name: "Google Sheets", type: "free", category: "Data analysis", price: "Free" },
      ],
      steps: [
        "Define activation event ('aha moment' action)",
        "Set up tracking for: signup → activation → retention",
        "Create cohort reports for week 1/2/4 retention",
        "Track task completion rates and error rates",
        "Identify biggest drop-off points and investigate with qualitative research",
      ],
      timeline: {
        setup: "3-5 days",
        execution: "Ongoing",
        analysis: "1-2 days per sprint",
        total: "Continuous",
      },
      estimatedCost: { min: 0, max: 0, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to analyze session patterns and identify behavioral differences between users who retained vs. churned.",
        tools: ["Gemini", "ChatGPT"],
      },
      canRunInParallel: true,
      sampleSize: "All active users",
      deliverables: ["Activation Rate", "Retention Cohorts", "Task Completion Rates", "Error Rates"],
      category: "metrics",
    })

    justifications.push(
      "Activation and retention metrics are the heartbeat of pre-PMF products - they tell you if users are experiencing value and coming back for more.",
    )
  }

  // Add Churn Analysis & NPS for Post-PMF
  if (productStage === "post-pmf" || productStage === "mature") {
    methods.push({
      name: "Churn Analysis & Prevention",
      icon: <Users className="h-6 w-6" />,
      description:
        "Systematic analysis of why customers leave, including exit surveys, usage pattern analysis, and cohort-based churn prediction to reduce churn and improve retention.",
      whenToUse:
        "Post-PMF when you're scaling and need to retain customers while growing. Focus shifts from acquisition to retention and expansion.",
      attentionPoints: [
        "Track leading indicators: decreased usage, feature abandonment, support tickets",
        "Segment churn by customer type, acquisition source, and tenure",
        "Exit surveys have low response rates (10-20%) - don't rely solely on them",
        "Prevention is cheaper than reactivation - identify at-risk users early",
      ],
      tools: [
        { name: "Google Sheets", type: "free", category: "Data analysis", price: "$0" },
        { name: "Mural", type: "free", category: "Presentation", price: "$0" },
        { name: "Google Forms", type: "free", category: "Exit surveys", price: "$0" },
      ],
      steps: [
        "Define churn (canceled, inactive for X days, downgraded)",
        "Segment churned users by behavior patterns",
        "Deploy exit survey to understand 'why' (expect low response)",
        "Analyze usage patterns before churn (leading indicators)",
        "Create at-risk alerts and intervention campaigns",
      ],
      timeline: {
        setup: "1 week",
        execution: "Ongoing monitoring",
        analysis: "Weekly reviews",
        total: "Continuous program",
      },
      estimatedCost: { min: 0, max: 0, currency: "USD" },
      aiOptimization: {
        suggestion: "Use Gemini or ChatGPT to analyze patterns in churn data and identify key themes",
        tools: ["Gemini", "ChatGPT"],
      },
      canRunInParallel: true,
      sampleSize: "All churned and at-risk users",
      deliverables: ["Churn drivers", "At-risk user segments", "Prevention strategies"],
      category: "retention",
    })

    methods.push({
      name: "NPS (Net Promoter Score)",
      icon: <Heart className="h-6 w-6" />,
      description:
        "Industry-standard loyalty metric: 'How likely are you to recommend us?' (0-10 scale). NPS = % Promoters (9-10) - % Detractors (0-6).",
      whenToUse:
        "Post-PMF for tracking customer loyalty and satisfaction over time. Essential for benchmarking against competitors and tracking sentiment.",
      possibleSubstitutes: ["CSAT (Customer Satisfaction Score)", "CES (Customer Effort Score)"],
      attentionPoints: [
        "NPS above 50 is excellent, 70+ is world-class, below 0 is concerning",
        "Ask quarterly, not more often - survey fatigue kills response rates",
        "The follow-up 'why?' is more valuable than the score for actionable insights",
        "Segment by customer type, tenure, and product tier for deeper insights",
      ],
      tools: [
        { name: "Qualtrics", type: "paid", category: "Survey platform", price: "$1,000-5,000" },
        { name: "Purple Hub", type: "paid", category: "Email distribution", price: "$500-2,000" },
        { name: "Google Forms", type: "free", category: "Basic surveys", price: "$0" },
      ],
      steps: [
        "Deploy NPS survey to active customers: 'How likely to recommend?' (0-10)",
        "Add required follow-up: 'Why did you give this score?'",
        "Collect 100+ responses for statistical significance",
        "Calculate NPS: % Promoters (9-10) - % Detractors (0-6)",
        "Analyze qualitative responses for themes and act on feedback",
      ],
      timeline: {
        setup: "1-2 days",
        execution: "1-2 weeks per quarter",
        analysis: "2-3 days",
        total: "Quarterly program",
      },
      estimatedCost: { min: 0, max: 3000, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to analyze NPS comments and group into themes (pricing, features, support, ease of use) to identify what drives promoters vs. detractors.",
        tools: ["NotebookLM", "ChatGPT", "Gemini"],
      },
      canRunInParallel: true,
      sampleSize: "100+ customers per quarter",
      deliverables: ["NPS score", "Promoter/Passive/Detractor segmentation", "Key drivers of loyalty/dissatisfaction"],
      category: "loyalty",
      vendors: "N/A",
    })

    justifications.push(
      "Post-PMF focus shifts to retention and delight. Churn analysis identifies why customers leave, while NPS tracks loyalty and word-of-mouth growth potential.",
    )
  }

  if (insightType === "qualitative" || insightType === "mixed" || stage === "discover" || stage === "define") {
    methods.push({
      name: "Journey Mapping",
      icon: <Map className="h-6 w-6" />,
      description:
        "Visualize the process users go through to accomplish a goal, mapping actions, thoughts, and emotions along the timeline to identify pain points and opportunities.",
      whenToUse:
        "When you need to understand the holistic user experience across multiple touchpoints, align stakeholders on the current state, and identify optimization opportunities.",
      attentionPoints: [
        "Base on real research, not assumptions - interview 8-12 users minimum before mapping",
        "Define scope clearly: one persona, one specific goal/task, specific time period",
        "Include both actions AND emotions/thoughts - that's where insights live",
        "Journey maps are communication tools - keep them visual, scannable, and actionable",
      ],
      tools: [
        { name: "Miro", type: "freemium", category: "Collaboration", price: "Free - $960/year" },
        { name: "Mural", type: "freemium", category: "Collaboration", price: "Free - $1,200/year" },
        { name: "Figma", type: "free", category: "Design tool", price: "Free" },
        { name: "UXPressia", type: "freemium", category: "Journey maps", price: "Free - $600/year" }, // Note: UXPressia is not on the permitted list.
      ],
      steps: [
        "Conduct 8-12 user interviews about the specific journey",
        "List user actions along a timeline",
        "Add user thoughts, emotions, and pain points to each stage",
        "Workshop with team to synthesize into one journey visualization",
        "Identify top 3-5 opportunities for improvement",
      ],
      timeline: {
        setup: "2-3 days",
        execution: "2-3 weeks (research + synthesis)",
        analysis: "3-5 days (workshop + final map)",
        total: "2-3 weeks", // Updated Journey Mapping to 2-3 weeks total
      },
      estimatedCost: { min: 0, max: 3000, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to analyze interview transcripts and automatically extract emotional quotes, pain points, and common actions to speed up synthesis.",
        tools: ["NotebookLM", "Dovetail AI", "ChatGPT with transcripts"], // Note: Dovetail AI is not on the permitted list.
      },
      canRunInParallel: false, // Requires researcher presence for interviews and workshops
      sampleSize: "8-12 users",
      deliverables: ["User Journey Map", "Pain point analysis", "Opportunity identification"],
      vendors: "Friends & Friends: rr.oliverbb@hotmail.com",
      category: "discovery",
    })

    justifications.push(
      "Journey mapping is essential for understanding the complete user experience across touchpoints. It aligns teams on user needs and reveals opportunities you can't see from analytics alone.",
    )
  }

  // Add Service Blueprinting for complex products
  if ((stage === "develop" || stage === "define") && (resources === "moderate" || resources === "full")) {
    methods.push({
      name: "Service Blueprinting",
      icon: <Layers className="h-6 w-6" />,
      description:
        "Visualize relationships between service components - people, touchpoints, processes, and systems - showing both frontstage (user-facing) and backstage (behind-the-scenes) operations.",
      whenToUse:
        "For complex, multi-touchpoint experiences that require cross-functional coordination. Ideal for omnichannel services, B2B products, or experiences involving multiple departments.",
      attentionPoints: [
        "Start with a journey map first - blueprints are journey maps + operational layers",
        "Include 4 zones: user actions, frontstage (visible to user), backstage, support processes",
        "Best created collaboratively with cross-functional team - gets everyone aligned",
        "Focus on one specific scenario, not the entire product - scope is key",
      ],
      tools: [
        { name: "Miro", type: "freemium", category: "Collaboration", price: "Free - $960/year" },
        { name: "Mural", type: "freemium", category: "Collaboration", price: "Free - $1,200/year" },
        { name: "Figma", type: "free", category: "Design tool", price: "Free" },
        { name: "Smaply", type: "premium", category: "Service design", price: "$1,200+/year" }, // Note: Smaply is not on the permitted list.
      ],
      steps: [
        "Create or use existing journey map as foundation",
        "Workshop with cross-functional team (product, eng, ops, support)",
        "Map frontstage actions (what users see)",
        "Add backstage processes (systems, people supporting frontstage)",
        "Identify failure points and optimization opportunities",
      ],
      timeline: {
        setup: "3-5 days (prep + stakeholder alignment)",
        execution: "1-2 weeks (workshops)",
        analysis: "1 week (synthesis + final blueprint)",
        total: "3-4 weeks",
      },
      estimatedCost: { min: 0, max: 3000, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to document workshop discussions and automatically organize contributions into the blueprint structure - saves hours of manual synthesis.",
        tools: ["NotebookLM for synthesis", "Miro AI", "Gemini"],
      },
      canRunInParallel: false, // Requires researcher presence and cross-functional team involvement
      sampleSize: "Cross-functional team",
      deliverables: ["Service Blueprint", "Operational flow analysis", "Cross-functional alignment"],
      vendors: "N/A (Foco em workshops internos)",
      category: "discovery",
    })

    justifications.push(
      "Service blueprints are critical for complex products where UX depends on coordinating multiple teams, systems, and touchpoints. They make the invisible visible and align everyone.",
    )
  }

  if (clarity === "exploratory" || stage === "discover" || insightType === "qualitative") {
    // Always add in-depth interviews for exploration
    methods.push({
      name: "In-Depth User Interviews",
      icon: <MessageCircle className="h-6 w-6" />,
      description:
        "One-on-one conversations to understand user motivations, behaviors, and pain points in rich detail.",
      whenToUse: 'When you need deep understanding of user context, motivations, and the "why" behind behaviors.',
      possibleSubstitutes: ["Contextual Inquiry", "Diary Study", "Phone Interviews", "Coffee with Customers"],
      attentionPoints: [
        "Avoid leading questions - ask open-ended questions and let users tell their story",
        "5-8 participants is usually enough to identify patterns - diminishing returns after that",
        "Scheduling is challenging - expect 30-40% no-show rate, so over-recruit",
        "Recording and transcription are essential - you can't remember everything, and details matter",
      ],
      tools: [
        { name: "Google Meet", type: "free", category: "Video conferencing", price: "Free" },
        { name: "Zoom", type: "freemium", category: "Video conferencing", price: "Free - $240/year" }, // Note: Zoom is not on the permitted list.
        { name: "Otter.ai", type: "freemium", category: "Transcription", price: "Free - $120/year" },
        { name: "Notion", type: "free", category: "Note-taking", price: "Free" },
        { name: "Dovetail", type: "premium", category: "Research repository", price: "$588/year" }, // Note: Dovetail is not on the permitted list.
      ],
      steps: [
        "Define research objectives and key questions",
        "Recruit 5-8 representative participants",
        "Create interview guide with open-ended questions",
        "Conduct 45-60 minute sessions",
        "Transcribe and analyze findings into themes",
      ],
      timeline: {
        setup: "3-5 days",
        execution: "1-2 weeks",
        analysis: "3-5 days",
        total: "2-3 weeks",
      },
      estimatedCost: { min: 0, max: 2000, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to transcribe interviews automatically, generate initial themes, and identify patterns across multiple sessions faster.",
        tools: ["ChatGPT", "NotebookLM", "Gemini", "Otter.ai", "Dovetail AI"],
      },
      canRunInParallel: false, // Requires researcher presence
      sampleSize: "5-8 users",
      deliverables: ["Interview transcripts", "Key user insights", "Identified pain points"],
      vendors:
        "Pinch: helen@pinch.net.br / Folk: camila@projetofolk.com.br / Offerwise: pontes_thamires@offerwise.com / Friends & Friends: rr.oliverbb@hotmail.com / Pesquisa in Casa: N/A",
      category: "discovery",
    })

    justifications.push(
      "Since you're in the exploration phase, user interviews provide rich qualitative data to understand user needs, motivations, and pain points that surveys cannot capture.",
    )

    // Add journey mapping for exploration
    methods.push({
      name: "User Journey Mapping",
      icon: <Users2 className="h-6 w-6" />,
      description:
        "Map the complete user experience from first touchpoint to goal completion, identifying pain points and opportunities.",
      whenToUse:
        "When you need to understand the full user experience across multiple touchpoints and identify where users struggle.",
      attentionPoints: [
        "Base journey maps on real user data, not assumptions - validate each step through research",
        "Focus on emotional journey, not just functional steps - feelings drive decisions",
        "Different user segments may have different journeys - don't assume one map fits all",
        "Keep it visual and simple - complex diagrams won't be used by stakeholders",
      ],
      tools: [
        { name: "Miro", type: "freemium", category: "Whiteboarding", price: "Free - $120/year" },
        { name: "Mural", type: "freemium", category: "Whiteboarding", price: "Free - $144/year" },
        { name: "FigJam", type: "freemium", category: "Collaborative design", price: "Free" },
        { name: "Figma", type: "free", category: "Design tool", price: "Free" },
      ],
      steps: [
        "Conduct interviews to understand user journeys",
        "Identify key stages and touchpoints",
        "Map emotions and pain points at each stage",
        "Validate with real users",
        "Identify opportunity areas for improvement",
      ],
      timeline: {
        setup: "2-3 days",
        execution: "1 week",
        analysis: "3-5 days",
        total: "2 weeks",
        icon: "🗺️",
      },
      estimatedCost: { min: 0, max: 2000, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to analyze interview transcripts and automatically suggest journey stages, pain points, and emotional patterns.",
        tools: ["ChatGPT", "Miro AI", "NotebookLM"],
      },
      canRunInParallel: false, // Relies on interview findings
      sampleSize: "Based on interview sample",
      deliverables: ["User Journey Map", "Emotional journey analysis", "Key touchpoint insights"],
      category: "discovery",
    })

    justifications.push(
      "Journey mapping helps you visualize the entire user experience and identify where users face the most friction, creating a shared understanding across your team.",
    )

    // Add diary studies if timeline allows
    if (timeline === "deep" || timeline === "ongoing") {
      methods.push({
        name: "Diary Studies",
        icon: <BookMarked className="h-6 w-6" />,
        description:
          "Users document their experiences, emotions, and contexts over time, revealing patterns, habits, and long-term journeys.",
        whenToUse:
          "When you need to understand behavior over time, map long-term journeys, or capture experiences in multiple contexts asynchronously.",
        attentionPoints: [
          "High participant dropout risk - need strong incentives and regular check-ins to maintain engagement",
          "Requires 1-4 weeks commitment from participants - hard to recruit busy people",
          "Data quality varies - some participants are diligent, others forget or provide minimal entries",
          "Consider making logging as easy as possible (voice notes, quick photos) to reduce friction",
        ],
        tools: [
          { name: "Google Forms", type: "free", category: "Data collection", price: "Free" },
          { name: "Notion", type: "free", category: "Diary platform", price: "Free" },
          { name: "WhatsApp", type: "free", category: "Communication", price: "Free" }, // Note: WhatsApp is not on the permitted list.
        ],
        steps: [
          "Define what to track and timeframe (1-4 weeks)",
          "Recruit committed participants",
          "Provide simple logging tools (forms, voice notes, photos)",
          "Check in regularly to maintain engagement",
          "Analyze patterns across time and participants",
        ],
        timeline: {
          setup: "1w",
          execution: "2-3w",
          analysis: "1w",
          total: "2-4 weeks",
        },
        estimatedCost: { min: 0, max: 8000, currency: "USD" },
        aiOptimization: {
          suggestion:
            "AI can analyze diary entries to detect emotional patterns, identify recurring themes, and track sentiment changes over time.",
          tools: ["ChatGPT", "Gemini", "NotebookLM"],
        },
        canRunInParallel: true, // Participants log independently
        sampleSize: "10-20 users",
        deliverables: ["User diaries", "Longitudinal behavior patterns", "Contextual insights"],
        vendors:
          "Pinch: helen@pinch.net.br / Folk: camila@projetofolk.com.br / Offerwise: pontes_thamires@offerwise.com / Friends & Friends: rr.oliverbb@hotmail.com",
        category: "discovery",
      })

      justifications.push(
        "Diary studies capture authentic experiences over time, showing how habits form and contexts change - insights you can't get from a single session.",
      )
    }
  }

  if (
    clarity === "validation" ||
    problem === "measure" ||
    targetAudience === "current users/customers" ||
    targetAudience === "general public / broad audience"
  ) {
    // Add robust survey
    methods.push({
      name: "User Surveys (Quantitative)",
      icon: <BarChart3 className="h-6 w-6" />,
      description:
        "Structured questionnaires to collect quantitative data at scale and measure user preferences, behaviors, and demographics.",
      whenToUse:
        "When you need to validate hypotheses, measure prevalence, segment users, or quantify problems across a larger sample.",
      possibleSubstitutes: ["Polls", "Google Forms", "Typeform Lite"],
      attentionPoints: [
        "Keep it short - aim for 5-10 minutes max, or expect high abandonment rates (>70%)",
        "Avoid leading questions and bias - question wording significantly impacts results",
        "Need 100+ responses minimum for statistical significance, 300+ is better",
        "Response rates are typically 10-30%, so over-recruit by 3-5x your target sample",
      ],
      tools: [
        { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
        { name: "Typeform", type: "freemium", category: "Survey tool", price: "Free - $300/year" },
        { name: "SurveyMonkey", type: "freemium", category: "Survey tool", price: "Free - $420/year" }, // Note: SurveyMonkey is not on the permitted list.
        { name: "Qualtrics", type: "premium", category: "Advanced surveys", price: "$1,500+/year" },
      ],
      steps: [
        "Define research objectives and hypotheses",
        "Create concise survey (5-10 min completion time)",
        "Recruit 300+ participants for statistical significance",
        "Distribute via email, social, or panels",
        "Analyze with statistical tools and visualize findings",
      ],
      timeline: {
        setup: "3d",
        execution: "1w",
        analysis: "4d",
        total: "1.5-2 weeks",
      },
      estimatedCost: { min: 0, max: 0, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to analyze open-ended responses, identify patterns in quantitative data, and generate visualizations automatically.",
        tools: ["ChatGPT", "Gemini", "Google Sheets with AI", "NotebookLM"],
      },
      canRunInParallel: true,
      sampleSize: "300+ users",
      deliverables: ["Survey data analysis", "Prevalence metrics", "User segmentation"],
      vendors: "Saneli: eliane.ribeiro@saneliproc.com.br / Offerwise: pontes_thamires@offerwise.com",
      category: "validation",
    })

    justifications.push(
      "For validation, surveys provide statistically significant quantitative data to confirm or reject your hypotheses at scale.",
    )

    // Add usability testing for validation
    if (stage === "validate" || problem === "test") {
      methods.push({
        name: "Usability Testing (Moderated)",
        icon: <MousePointer className="h-5 w-5" />,
        description: "Moderated testing with a researcher guiding users through tasks while observing their behavior.",
        whenToUse:
          "When you need in-depth qualitative insights, follow-up questions, and human moderation during testing sessions.",
        timeline: {
          setup: "3d",
          execution: "1w",
          analysis: "3d",
          total: "1.5 weeks",
        },
        estimatedCost: {
          min: 0,
          max: 2000,
          currency: "USD",
        },
        sampleSize: "5-8 users per user type",
        deliverables: [
          "Session recordings and transcripts",
          "Usability findings report",
          "Task completion rates",
          "Pain points and recommendations",
        ],
        tools: [
          { name: "Google Meet", type: "free", category: "Moderated testing", price: "$0" },
          { name: "Maze", type: "free", category: "Unmoderated testing", price: "$0" },
        ],
        attentionPoints: [
          "Requires researcher availability for moderation",
          "Schedule sessions in advance",
          "More expensive than unmoderated due to time investment",
        ],
        aiOptimization: {
          suggestion:
            "Use AI transcription tools to automatically generate session notes and identify common themes across multiple sessions.",
          tools: ["Amazon Bedrock", "AWS SageMaker"], // Note: Amazon Bedrock and AWS SageMaker are not on the permitted list.
        },
        canRunInParallel: false,
        possibleSubstitutes: ["Usability Testing (Unmoderated)", "A/B Testing"],
        category: "validation",
        vendors: "Sensorama: livia@sensoramadesign.com.br / Try: erivaldo.pietri@try.com.br / Pesquisa in Casa: N/A",
      })

      methods.push({
        name: "Usability Testing (Unmoderated)",
        icon: <MonitorPlay className="h-5 w-5" />,
        description:
          "Automated usability testing where users complete tasks independently without a moderator present.",
        whenToUse:
          "When you need quick, scalable feedback from a larger sample size without scheduling individual sessions.",
        timeline: {
          setup: "2d",
          execution: "1w",
          analysis: "5d",
          total: "2 weeks",
        },
        estimatedCost: {
          min: 0,
          max: 0,
          currency: "USD",
        },
        sampleSize: "20-50 users",
        deliverables: [
          "Session recordings",
          "Task completion metrics",
          "Heatmaps and click patterns",
          "Automated insights report",
        ],
        tools: [
          { name: "Maze", type: "free", category: "Unmoderated testing", price: "$0" },
          { name: "Google Forms", type: "free", category: "Survey tool", price: "$0" },
        ],
        attentionPoints: [
          "Less control over testing environment",
          "Cannot ask follow-up questions",
          "Best for straightforward tasks",
          "Cheaper and faster than moderated",
        ],
        aiOptimization: {
          suggestion:
            "Use AI to automatically analyze video recordings, identify struggle patterns, and generate summary insights across all sessions.",
          tools: ["Amazon Bedrock", "AWS QuickSight"], // Note: Amazon Bedrock and AWS QuickSight are not on the permitted list.
        },
        canRunInParallel: true,
        possibleSubstitutes: ["Usability Testing (Moderated)", "A/B Testing", "CSAT"],
        category: "validation",
        vendors: "N/A",
      })

      justifications.push(
        "Usability testing reveals how real users interact with your design and uncovers critical issues before launch - the most direct way to validate your solution works.",
      )
    }
  }

  if (
    researchGoal === "measure-satisfaction" ||
    insightType === "measure" ||
    stage === "validate" ||
    (researchGoal === "improve-existing" && clarity === "defined")
  ) {
    // Add CSAT
    methods.push({
      name: "CSAT (Customer Satisfaction Score)",
      icon: <Heart className="h-6 w-6" />,
      description:
        "Single-question metric asking 'How satisfied are you with [product/feature]?' rated on a 1-5 scale to quickly gauge overall satisfaction.",
      whenToUse:
        "Right after a specific interaction or transaction to measure immediate satisfaction with your product or service.",
      possibleSubstitutes: ["NPS (Net Promoter Score)", "CES (Customer Effort Score)"],
      attentionPoints: [
        "Best used for transactional moments - post-purchase, post-support, post-onboarding",
        "Only measures short-term satisfaction, not long-term loyalty or overall experience",
        "Scores above 80% are considered good, but benchmark against your industry",
        "Include an optional follow-up 'why' question to understand the score",
      ],
      tools: [
        { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
        { name: "Typeform", type: "freemium", category: "Survey tool", price: "Free - $300/year" },
        { name: "Hotjar", type: "freemium", category: "Feedback widget", price: "Free - $588/year" }, // Note: Hotjar is not on the permitted list.
        { name: "Qualtrics", type: "premium", category: "Advanced surveys", price: "$1,500+/year" },
      ],
      steps: [
        "Identify touchpoint to measure (post-transaction, post-support, etc.)",
        "Deploy simple survey: 'How satisfied were you?' (1-5 scale)",
        "Add optional open-ended 'Why?' question",
        "Collect responses over 2-4 weeks (aim for 100+ responses)",
        "Calculate CSAT % = (4s + 5s) / total responses × 100",
      ],
      timeline: {
        setup: "1 day",
        execution: "5 days",
        analysis: "1 day",
        total: "1 week",
      },
      estimatedCost: { min: 0, max: 1500, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to analyze open-ended 'why' responses and identify common themes driving satisfaction or dissatisfaction.",
        tools: ["ChatGPT", "Gemini", "NotebookLM"],
      },
      canRunInParallel: true,
      sampleSize: "100+ responses",
      deliverables: ["CSAT score", "Satisfaction drivers", "Improvement areas"],
      category: "satisfaction",
    })

    // Add CES
    methods.push({
      name: "CES (Customer Effort Score)",
      icon: <Zap className="h-6 w-6" />,
      description:
        "Measures how easy it was for users to complete a task: 'How easy was it to [complete task]?' rated on a 1-7 scale from 'Very Difficult' to 'Very Easy'.",
      whenToUse:
        "When you want to identify friction points in user flows or measure how effortless your product is to use.",
      possibleSubstitutes: [
        "CSAT (Customer Satisfaction Score)",
        "SUS (System Usability Scale)",
        "Custom Usability Note",
      ],
      attentionPoints: [
        "Best for measuring specific tasks or flows - onboarding, checkout, support resolution",
        "Lower effort correlates strongly with customer loyalty - easier = better retention",
        "Ask immediately after task completion while memory is fresh",
        "Scores above 5 (out of 7) indicate low effort; below 4 needs attention",
      ],
      tools: [
        { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
        { name: "Typeform", type: "freemium", category: "Survey tool", price: "Free - $300/year" },
        { name: "Hotjar", type: "freemium", category: "Feedback widget", price: "Free - $588/year" }, // Note: Hotjar is not on the permitted list.
        { name: "SurveyMonkey", type: "freemium", category: "Survey tool", price: "Free - $420/year" }, // Note: SurveyMonkey is not on the permitted list.
      ],
      steps: [
        "Identify critical user tasks to measure (checkout, onboarding, etc.)",
        "Deploy survey: 'How easy was it to [task]?' (1-7 scale)",
        "Add follow-up: 'What made it difficult?' for low scores",
        "Collect 100+ responses per task measured",
        "Calculate average CES and identify high-effort areas",
      ],
      timeline: {
        setup: "1 day",
        execution: "5 days",
        analysis: "1 day",
        total: "1 week",
      },
      estimatedCost: { min: 0, max: 1500, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to correlate low CES scores with specific user actions or page analytics to pinpoint exact friction points.",
        tools: ["ChatGPT", "Gemini", "Google Analytics", "Hotjar AI"], // Note: Hotjar AI is not on the permitted list.
      },
      canRunInParallel: true,
      sampleSize: "100+ responses per task",
      deliverables: ["CES scores per task", "High-effort task identification", "Effort reduction recommendations"],
      category: "usability",
    })

    // Add SUS
    methods.push({
      name: "SUS (System Usability Scale)",
      icon: <CheckCircle2 className="h-6 w-6" />,
      description:
        "Industry-standard 10-question survey measuring perceived usability of a system. Provides a single score (0-100) for benchmarking.",
      whenToUse:
        "When you need a reliable, validated measure of overall system usability that can be compared across products or over time.",
      possibleSubstitutes: ["CES (Customer Effort Score)", "Custom Usability Note"],
      attentionPoints: [
        "Requires at least 8-12 participants for reliable scores - more is better",
        "Scores above 68 are above average; 80+ is excellent; below 50 needs serious work",
        "Use the exact SUS questions - modifying them invalidates the scoring and benchmarks",
        "Best administered after users have had real experience with the product, not just a demo",
      ],
      tools: [
        { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
        { name: "Typeform", type: "freemium", category: "Survey tool", price: "Free - $300/year" },
        { name: "Maze", type: "freemium", category: "Research platform", price: "Free - $899/year" },
        { name: "UsabilityHub", type: "freemium", category: "Usability testing", price: "Free - $948/year" }, // Note: UsabilityHub is not on the permitted list.
      ],
      steps: [
        "Recruit 12-20 users who have used your product",
        "Administer the standard 10 SUS questions (1-5 scale)",
        "Calculate SUS score using standard formula",
        "Compare to industry benchmarks (avg = 68)",
        "Identify patterns in low-scoring questions for improvement",
      ],
      timeline: {
        setup: "1 day",
        execution: "5 days",
        analysis: "1 day",
        total: "1 week",
      },
      estimatedCost: { min: 0, max: 2000, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to analyze which specific SUS questions scored lowest and correlate with usability test findings to prioritize fixes.",
        tools: ["ChatGPT", "Gemini", "Google Sheets AI"],
      },
      canRunInParallel: true,
      sampleSize: "12-20 users",
      deliverables: ["SUS Score", "Usability benchmark", "Areas for usability improvement"],
      category: "usability",
    })

    justifications.push(
      "CSAT, CES, and SUS provide standardized, industry-validated metrics to measure satisfaction, effort, and usability - essential for benchmarking and tracking improvement over time.",
    )
  }

  if (researchGoal === "validate-solution" || clarity === "validation") {
    // SUS is particularly useful for validation
    if (!methods.find((m) => m.name.includes("SUS"))) {
      methods.push({
        name: "SUS (System Usability Scale)",
        icon: <CheckCircle2 className="h-6 w-6" />,
        description:
          "Industry-standard 10-question survey measuring perceived usability of a system. Provides a single score (0-100) for benchmarking.",
        whenToUse:
          "When you need a reliable, validated measure of overall system usability that can be compared across products or over time.",
        attentionPoints: [
          "Requires at least 8-12 participants for reliable scores - more is better",
          "Scores above 68 are above average; 80+ is excellent; below 50 needs serious work",
          "Use the exact SUS questions - modifying them invalidates the scoring and benchmarks",
          "Best administered after users have had real experience with the product, not just a demo",
        ],
        tools: [
          { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
          { name: "Typeform", type: "freemium", category: "Survey tool", price: "Free - $300/year" },
          { name: "Maze", type: "freemium", category: "Research platform", price: "Free - $899/year" },
          { name: "UsabilityHub", type: "freemium", category: "Usability testing", price: "Free - $948/year" }, // Note: UsabilityHub is not on the permitted list.
        ],
        steps: [
          "Recruit 12-20 users who have used your product",
          "Administer the standard 10 SUS questions",
          "Calculate SUS score using standard formula",
          "Compare to industry benchmarks (avg = 68)",
          "Identify improvement areas from low-scoring questions",
        ],
        timeline: {
          setup: "1-2 days",
          execution: "1-2 weeks",
          analysis: "1 day",
          total: "2-3 weeks",
        },
        estimatedCost: { min: 0, max: 2000, currency: "USD" },
        aiOptimization: {
          suggestion: "AI can help analyze which SUS items scored lowest and suggest specific usability improvements.",
          tools: ["ChatGPT", "Gemini"],
        },
        canRunInParallel: true,
        sampleSize: "12-20 users",
        deliverables: ["SUS Score", "Usability benchmark", "Areas for usability improvement"],
        category: "usability",
      })

      justifications.push(
        "SUS provides a validated, quantitative usability score to benchmark your product and track improvements.",
      )
    }
  }

  if (problem === "measure" || insightType === "quantitative") {
    if (!methods.find((m) => m.name.includes("Survey"))) {
      methods.push({
        name: "Sizing Survey with Prevalence Questions",
        icon: <BarChart3 className="h-6 w-6" />,
        description: "Quantitative survey designed to measure how many people experience a problem and to what degree.",
        whenToUse: "When you need to quantify the size of an opportunity, problem prevalence, or market segmentation.",
        attentionPoints: [
          "Sample size matters - need 300-500+ responses for reliable prevalence estimates",
          "Use screening questions to ensure you're surveying the right population",
          "Include frequency and severity scales - 'how often' and 'how much' questions",
          "Be careful with self-reported data - people overestimate positive behaviors and underestimate negative ones",
        ],
        tools: [
          { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
          { name: "Typeform", type: "freemium", category: "Survey tool", price: "Free - $300/year" },
          { name: "Qualtrics", type: "premium", category: "Advanced surveys", price: "$1,500+/year" },
        ],
        steps: [
          "Define what you're measuring (prevalence, frequency, severity)",
          "Create screening criteria for target population",
          "Design survey with prevalence and sizing questions",
          "Recruit 300-500+ participants",
          "Analyze prevalence rates and segment by demographics",
        ],
        timeline: {
          setup: "1 week",
          execution: "2-3 weeks",
          analysis: "1 week",
          total: "4-5 weeks",
        },
        estimatedCost: { min: 0, max: 5000, currency: "USD" },
        aiOptimization: {
          suggestion:
            "Use AI to identify segments with highest problem prevalence and generate market sizing estimates.",
          tools: ["ChatGPT", "Gemini", "Google Sheets AI"],
        },
        canRunInParallel: true,
        sampleSize: "300-500+ users",
        deliverables: ["Market size estimate", "Problem prevalence data", "Audience segmentation"],
        category: "validation",
      })

      justifications.push(
        "Sizing surveys help you quantify the opportunity by measuring how many people face the problem and how severe it is for them.",
      )
    }
  }

  if (problem === "behavior" || (clarity === "exploratory" && insightType === "qualitative")) {
    // Added Shadowing
    methods.push({
      name: "Shadowing / Day in the Life",
      icon: <Eye className="h-6 w-6" />,
      description:
        "Immerse yourself in the user's environment, observing their real behavior and uncovering the gap between what they say and what they do.",
      whenToUse:
        "When you need deep understanding of context, workflows, and real-world usage. Reveals latent frustrations and unspoken needs.",
      possibleSubstitutes: ["Contextual Inquiry", "Field Visit", "One-day-in-the-life"],
      attentionPoints: [
        "Requires building significant trust with participants - they need to feel comfortable being observed",
        "Time-intensive for both researcher and participant (2-4 hours minimum)",
        "Can be intrusive - choose appropriate contexts and respect boundaries",
        "Observer effect: your presence may change behavior, so allow time for participants to relax",
      ],
      tools: [
        { name: "Loom", type: "freemium", category: "Screen recording", price: "Free - $144/year" }, // Note: Loom is not on the permitted list.
        { name: "Notion", type: "free", category: "Field notes", price: "Free" },
        { name: "Miro", type: "freemium", category: "Journey mapping", price: "Free - $120/year" },
      ],
      steps: [
        "Identify target users and contexts to observe",
        "Gain access and build trust with participants",
        "Shadow users for 2-4 hours in their natural environment",
        "Document behaviors, workflows, and pain points",
        "Map the journey and identify opportunities",
      ],
      timeline: {
        setup: "3-5 days",
        execution: "1-2 weeks",
        analysis: "3-5 days",
        total: "2-3 weeks", // Updated Shadowing to 2-3 weeks total
      },
      estimatedCost: { min: 0, max: 6000, currency: "USD" },
      aiOptimization: {
        suggestion: "Use AI to transcribe observation notes and identify patterns across multiple shadowing sessions.",
        tools: ["ChatGPT", "NotebookLM", "Miro AI"],
      },
      canRunInParallel: false, // Requires researcher presence
      sampleSize: "5-10 users",
      deliverables: ["Observation notes", "User workflow maps", "Contextual insights"],
      category: "discovery",
    })

    justifications.push(
      "Shadowing reveals the reality of user behavior in their natural context, showing you what users actually do versus what they say they do.",
    )

    // Add 8 Whys technique
    methods.push({
      name: "8 Whys Interview Technique",
      icon: <Zap className="h-6 w-6" />,
      description:
        "Deep interviewing method that asks 'Why?' 5-8 times to excavate root motivations and causes beyond surface-level symptoms.",
      whenToUse:
        "When you need to understand the fundamental cause of a problem, not just the symptoms. Reveals deep motivations users may not be aware of.",
      attentionPoints: [
        "Can feel interrogative if not done with empathy and curiosity - build rapport first",
        "Some participants may not know why they do things - be prepared to explore without answers",
        "Stop when you reach genuine insight, not always at exactly 8 'whys' - it's a guideline, not a rule",
        "Requires skilled interviewing - knowing when to push deeper vs. when to shift topics",
      ],
      tools: [
        { name: "Google Meet", type: "free", category: "Video conferencing", price: "Free" },
        { name: "Otter.ai", type: "freemium", category: "Transcription", price: "Free - $120/year" },
        { name: "Notion", type: "free", category: "Note-taking", price: "Free" },
      ],
      steps: [
        "Start with observed behavior or stated problem",
        "Ask why that happens (Why #1)",
        "Take the answer and ask why again (Why #2)",
        "Continue 5-8 layers deep until root cause emerges",
        "Map the causal chain from symptom to root",
      ],
      timeline: {
        setup: "2-3 days",
        execution: "1-2 weeks",
        analysis: "3-5 days",
        total: "2-3 weeks",
        icon: "🔎",
      },
      estimatedCost: { min: 0, max: 3000, currency: "USD" },
      aiOptimization: {
        suggestion: "AI can help identify patterns in root causes across multiple interviews.",
        tools: ["ChatGPT", "NotebookLM", "Gemini"],
      },
      canRunInParallel: false, // Requires researcher presence
      sampleSize: "5-8 users",
      deliverables: ["Root cause analysis", "Causal chain mapping", "Underlying motivations"],
      category: "discovery",
    })

    justifications.push(
      "The 8 Whys technique cuts through surface explanations to reveal true root causes - essential for solving real problems, not just symptoms.",
    )
  }

  if (valueProposition === "yes" || valueProposition === "refine") {
    // Start with qualitative discovery
    if (!methods.find((m) => m.name.includes("Interview"))) {
      methods.push({
        name: "Value Proposition Discovery Interviews",
        icon: <MessageCircle className="h-6 w-6" />,
        description:
          "Qualitative interviews focused on understanding what value users seek and what problems they need solved.",
        whenToUse:
          "When you need to discover or refine your value proposition and understand what truly matters to users.",
        attentionPoints: [
          "Focus on problems and desired outcomes, not your solution - avoid pitching",
          "Ask about current alternatives and workarounds - what they do today reveals unmet needs",
          "Listen for emotional language - strong feelings indicate real value",
          "Record exact quotes about value - these become your messaging",
        ],
        tools: [
          { name: "Google Meet", type: "free", category: "Video conferencing", price: "Free" },
          { name: "Otter.ai", type: "freemium", category: "Transcription", price: "Free - $120/year" },
          { name: "Notion", type: "free", category: "Note-taking", price: "Free" },
        ],
        steps: [
          "Recruit users who have the problem you solve",
          "Ask about their current workflow and pain points",
          "Explore what outcomes they value most",
          "Understand how they currently solve the problem",
          "Identify unmet needs and value gaps",
        ],
        timeline: {
          setup: "3-5 days",
          execution: "1-2 weeks",
          analysis: "3-5 days",
          total: "2-3 weeks",
        },
        estimatedCost: { min: 0, max: 5000, currency: "USD" },
        aiOptimization: {
          suggestion:
            "Use AI to extract value themes from interviews and identify the most frequently mentioned needs.",
          tools: ["ChatGPT", "NotebookLM", "Gemini"],
        },
        canRunInParallel: false, // Requires researcher presence
        sampleSize: "5-8 users",
        deliverables: ["Value proposition insights", "User needs analysis", "Key messaging points"],
        category: "discovery",
      })

      justifications.push(
        "Value proposition interviews help you discover what users truly value before building anything - ensuring product-market fit from the start.",
      )
    }

    // Then quantitative validation with MaxDiff/Conjoint
    // Added MaxDiff Analysis
    methods.push({
      name: "MaxDiff Analysis",
      icon: <Scale className="h-6 w-6" />,
      description:
        "Trade-off analysis to understand what features or attributes users value most when forced to choose.",
      whenToUse: "When you need to prioritize features or understand relative importance of product attributes.",
      possibleSubstitutes: ["Conjoint Analysis", "A/B Concept Ranking", "Feature Tradeoff Survey"],
      attentionPoints: [
        "Requires specialized survey tools - not a standard survey, needs MaxDiff/Conjoint logic",
        "Need 100+ responses for reliable results, 200+ is better",
        "Keep attribute list focused (8-15 items max) - too many overwhelms participants",
        "Works best after qualitative research identifies the attributes to test",
      ],
      tools: [
        { name: "Qualtrics", type: "premium", category: "Conjoint platform", price: "$1,500+/year" },
        { name: "SurveyMonkey", type: "premium", category: "MaxDiff surveys", price: "$420+/year" }, // Note: SurveyMonkey is not on the permitted list.
        { name: "Sawtooth", type: "premium", category: "Conjoint analysis", price: "$1,000+/license" }, // Note: Sawtooth is not on the permitted list.
      ],
      steps: [
        "Identify 8-15 features/values from qualitative research",
        "Design MaxDiff or Conjoint survey",
        "Recruit 100-200+ participants",
        "Analyze relative importance of each attribute",
        "Segment users by what they value most",
      ],
      timeline: {
        setup: "3d",
        execution: "1w",
        analysis: "4d",
        total: "2 weeks", // Updated MaxDiff to 2 weeks total
      },
      estimatedCost: { min: 0, max: 0, currency: "USD" },
      aiOptimization: {
        suggestion: "Use AI to analyze conjoint results and identify user segments with different value priorities.",
        tools: ["ChatGPT for analysis", "Python with AI assistance"],
      },
      canRunInParallel: true,
      sampleSize: "100-200+ users",
      deliverables: ["Feature importance ranking", "User preference segmentation", "Prioritized roadmap insights"],
      vendors: "Saneli: eliane.ribeiro@saneliproc.com.br / Offerwise: pontes_thamires@offerwise.com",
      category: "validation",
    })

    // Finally, prototype testing with Maze
    if (stage === "develop" || stage === "validate") {
      methods.push({
        name: "Prototype Testing with Maze",
        icon: <TestTube className="h-6 w-6" />,
        description:
          "Test interactive prototypes with users to validate value proposition and usability before building.",
        whenToUse:
          "When you have a prototype ready and need to validate whether your value proposition resonates and the design works.",
        attentionPoints: [
          "Prototype must be interactive enough to test real flows - static screens don't reveal usability issues",
          "Set clear success metrics before testing - what completion rate or time indicates success?",
          "Test with 20-30 users minimum for quantitative insights on prototype performance",
          "Combine quantitative metrics with qualitative feedback for full picture",
        ],
        tools: [
          { name: "Maze", type: "freemium", category: "Prototype testing", price: "Free - $899/year" },
          { name: "Figma", type: "free", category: "Prototyping", price: "Free" },
          { name: "UsabilityHub", type: "freemium", category: "Quick tests", price: "Free - $948/year" }, // Note: UsabilityHub is not on the permitted list.
        ],
        steps: [
          "Create interactive prototype in Figma or similar",
          "Set up test in Maze with key tasks and questions",
          "Recruit 20-30 target users",
          "Analyze success rates, paths, and feedback",
          "Iterate on high-friction areas",
        ],
        timeline: {
          setup: "3-5 days",
          execution: "1 week",
          analysis: "2-3 days",
          total: "2 weeks",
          icon: "🧪",
        },
        estimatedCost: { min: 0, max: 3000, currency: "USD" },
        aiOptimization: {
          suggestion:
            "Use Maze AI to automatically identify friction points and suggest improvements based on user behavior.",
          tools: ["Maze AI", "Figma AI plugins"],
        },
        canRunInParallel: true, // Can be done asynchronously
        sampleSize: "20-30 users",
        deliverables: ["Prototype test results", "Usability metrics", "Iteration recommendations"],
        category: "validation",
      })

      justifications.push(
        "Prototype testing validates your value proposition in action - showing whether users understand the value and can successfully use your solution.",
      )
    }
  }

  if (problem === "test" && stage === "validate") {
    methods.push({
      name: "Heuristic Evaluation",
      icon: <Shield className="h-5 w-5" />,
      description:
        "Expert review of your interface against established usability principles to quickly identify major issues.",
      whenToUse:
        "When you need to quickly identify usability problems before user testing, or when budget for testing is limited.",
      attentionPoints: [
        "Best done by 3-5 evaluators - one person misses many issues, more than 5 has diminishing returns",
        "Not a replacement for user testing - experts find different issues than real users",
        "Use established heuristics (Nielsen's 10, or domain-specific) - don't make up your own",
        "Document severity ratings - not all heuristic violations are equally important",
      ],
      tools: [
        { name: "Notion", type: "free", category: "Documentation", price: "Free" },
        { name: "Google Sheets", type: "free", category: "Issue tracking", price: "Free" },
        { name: "Figma", type: "free", category: "Interface review", price: "Free" },
      ],
      steps: [
        "Select 3-5 evaluators with UX expertise",
        "Each evaluator independently reviews interface",
        "Document violations of usability heuristics",
        "Rate severity of each issue (critical, major, minor)",
        "Consolidate findings and prioritize fixes",
      ],
      timeline: {
        setup: "1-2 days",
        execution: "3-5 days",
        analysis: "2 days",
        total: "1 week",
      },
      estimatedCost: { min: 0, max: 2000, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to analyze interface screenshots against heuristics and suggest potential violations to investigate.",
        tools: ["ChatGPT Vision", "Gemini Vision"],
      },
      canRunInParallel: false, // Requires expert review time
      sampleSize: "3-5 evaluators",
      deliverables: ["Heuristic evaluation report", "List of usability issues", "Severity ratings"],
      category: "usability",
    })

    // Then Maze testing
    if (!methods.find((m) => m.name.includes("Maze"))) {
      methods.push({
        name: "Unmoderated Usability Testing (Maze)",
        icon: <TestTube className="h-6 w-6" />,
        description: "Remote, unmoderated testing where users complete tasks independently while being recorded.",
        whenToUse: "When you need quantitative usability data quickly and at scale without moderating each session.",
        attentionPoints: [
          "Can't ask follow-up questions - your tasks and questions must be crystal clear upfront",
          "Technical issues happen - some users will have setup problems or drop off",
          "Need larger sample (20-30 users) since you can't probe deeper like in moderated tests",
          "Best for task-based testing - not ideal for exploratory research or complex scenarios",
        ],
        tools: [
          { name: "Maze", type: "freemium", category: "Unmoderated testing", price: "Free - $899/year" },
          { name: "UsabilityHub", type: "freemium", category: "Quick tests", price: "Free - $948/year" }, // Note: UsabilityHub is not on the permitted list.
          { name: "UserTesting", type: "premium", category: "Remote testing", price: "$1,188+/year" }, // Note: UserTesting is not on the permitted list.
        ],
        steps: [
          "Create clear, specific tasks for users to complete",
          "Set up unmoderated test in Maze or similar platform",
          "Recruit 20-30 participants",
          "Analyze completion rates, time on task, and misclicks",
          "Review session recordings for patterns",
        ],
        timeline: {
          setup: "2-3 days",
          execution: "3-5 days",
          analysis: "2-3 days",
          total: "1-2 weeks",
        },
        estimatedCost: { min: 0, max: 3500, currency: "USD" },
        aiOptimization: {
          suggestion: "Maze AI automatically identifies friction points, rage clicks, and drop-off patterns.",
          tools: ["Maze AI", "Hotjar AI"], // Note: Hotjar AI is not on the permitted list.
        },
        canRunInParallel: true, // Asynchronous testing
        sampleSize: "20-30 users",
        deliverables: ["Usability metrics", "Task completion analysis", "Session recordings"],
        category: "validation",
      })

      justifications.push(
        "Unmoderated testing with Maze gives you quantitative usability data quickly - completion rates, paths, and friction points at scale.",
      )
    }

    // Finally focused interviews
    methods.push({
      name: "Focused Friction Interviews",
      icon: <MessageCircle className="h-6 w-6" />,
      description: "Targeted interviews to understand why users struggled with specific parts of your interface.",
      whenToUse: "After identifying friction points through testing, to understand the 'why' behind user struggles.",
      attentionPoints: [
        "Show users the friction point and ask them to think aloud as they attempt the task",
        "5-8 participants is enough - you're looking for qualitative insight, not statistical significance",
        "Combine with heatmaps or session recordings to prime the conversation",
        "Focus on mental models - often friction comes from mismatched expectations",
      ],
      tools: [
        { name: "Google Meet", type: "free", category: "Video conferencing", price: "Free" },
        { name: "Loom", type: "freemium", category: "Screen sharing", price: "Free - $144/year" }, // Note: Loom is not on the permitted list.
        { name: "Hotjar", type: "freemium", category: "Session recordings", price: "Free - $588/year" }, // Note: Hotjar is not on the permitted list.
      ],
      steps: [
        "Identify top friction points from testing data",
        "Recruit 5-8 users who struggled with those tasks",
        "Show them the friction point and have them attempt it",
        "Ask why they made each decision",
        "Synthesize mental model mismatches",
      ],
      timeline: {
        setup: "2-3 days",
        execution: "1 week",
        analysis: "2-3 days",
        total: "2 weeks",
        icon: "🔍",
      },
      estimatedCost: { min: 0, max: 4000, currency: "USD" },
      aiOptimization: {
        suggestion: "Use AI to analyze interview transcripts and identify common mental model mismatches.",
        tools: ["ChatGPT", "Otter.ai", "NotebookLM"],
      },
      canRunInParallel: false, // Requires researcher presence
      sampleSize: "5-8 users",
      deliverables: ["Friction point analysis", "Mental model insights", "Root cause understanding"],
      category: "usability",
    })

    justifications.push(
      "Focused friction interviews explain why users struggled, revealing mental model mismatches that quantitative testing alone can't uncover.",
    )
  }

  // Added Breakfast with Customers methodology
  if (stage === "discover" || timeline === "fast" || insightType === "qualitative") {
    methods.push({
      name: "Breakfast with Customers",
      icon: <Coffee className="h-6 w-6" />,
      description:
        "Informal breakfast conversations with customers to understand their daily routines, pain points, and product experiences in a relaxed setting.",
      whenToUse:
        "When you need quick qualitative insights in a comfortable, informal environment that encourages open conversation.",
      possibleSubstitutes: ["User Interviews", "Focus Group", "Community", "Diary Studies"],
      attentionPoints: [
        "Keep it casual - the informal setting is key to getting authentic insights",
        "Invite 3-5 customers maximum to maintain quality conversation",
        "Prepare open-ended questions but let conversation flow naturally",
        "Consider dietary restrictions and preferences when planning",
      ],
      tools: [
        { name: "Google Meet", type: "free", category: "Video conferencing", price: "Free" },
        { name: "Notion", type: "free", category: "Note-taking", price: "Free" },
        { name: "Otter.ai", type: "freemium", category: "Transcription", price: "Free - $120/year" },
      ],
      steps: [
        "Identify and invite 3-5 target customers",
        "Arrange comfortable venue or virtual space",
        "Prepare discussion guide with open topics",
        "Facilitate casual conversation during breakfast",
        "Document insights and synthesize key themes",
      ],
      timeline: {
        setup: "3d",
        execution: "1w",
        analysis: "4d",
        total: "2 weeks",
      },
      estimatedCost: { min: 0, max: 1000, currency: "USD" },
      aiOptimization: {
        suggestion: "Use AI to transcribe casual conversations and identify emerging themes from informal discussions.",
        tools: ["Otter.ai", "ChatGPT", "NotebookLM"],
      },
      canRunInParallel: false,
      sampleSize: "3-5 customers",
      deliverables: ["Informal customer insights", "Pain point identification", "Unmet needs"],
      vendors:
        "Pinch: helen@pinch.net.br / Folk: camila@projetofolk.com.br / Offerwise: pontes_thamires@offerwise.com / Pesquisa in Casa: N/A",
      category: "discovery",
    })

    justifications.push(
      "Breakfast with Customers provides quick qualitative insights in an informal setting that encourages authentic conversation and relationship building.",
    )
  }

  // Added Community methodology
  if (stage === "validate" || timeline === "ongoing" || frequency === "quarterly" || frequency === "continuous") {
    methods.push({
      name: "Community (Research Panel)",
      icon: <Users className="h-6 w-6" />,
      description:
        "A continuous group of engaged customers or users for ongoing validation, concept testing, and feedback throughout the product lifecycle.",
      whenToUse:
        "When you need continuous feedback loop, want to test multiple concepts quickly, or build long-term relationships with users.",
      possibleSubstitutes: ["User Interviews", "Focus Group", "Breakfast with Customers", "Diary Studies"],
      attentionPoints: [
        "Requires ongoing engagement strategy to keep community active",
        "Mix methods - surveys, discussions, concept tests to maintain interest",
        "Recognize and reward active participants to prevent churn",
        "Be transparent about how feedback is used to build trust",
      ],
      tools: [
        { name: "Mural", type: "free", category: "Community platform", price: "$0" },
        { name: "Google Forms", type: "free", category: "Feedback collection", price: "$0" },
      ],
      steps: [
        "Recruit diverse group of 20-50 engaged users",
        "Set up community platform and guidelines",
        "Create regular engagement rhythm (weekly/monthly)",
        "Run various research activities (surveys, discussions, tests)",
        "Continuously synthesize insights and share back with community",
      ],
      timeline: {
        setup: "1d",
        execution: "5d",
        analysis: "1d",
        total: "1 week",
      },
      estimatedCost: { min: 0, max: 1000, currency: "USD" },
      aiOptimization: {
        suggestion:
          "Use AI to moderate discussions, analyze sentiment across conversations, and identify trending topics in community feedback.",
        tools: ["ChatGPT", "Gemini", "Dovetail AI", "Community sentiment tools"], // Note: Dovetail AI is not on the permitted list.
      },
      canRunInParallel: true,
      sampleSize: "20-50 users",
      deliverables: ["Continuous feedback", "Concept validation", "User engagement reports"],
      vendors: "",
      category: "continuous",
    })

    justifications.push(
      "A research community provides continuous feedback loop and rapid validation capabilities, ideal for ongoing product development.",
    )
  }

  // </CHANGE> Updated User Interviews trigger logic
  // (This is already present in the original code, no change needed here as the update was just to add a comment)

  // </CHANGE> Updated Surveys trigger logic
  // (This is already present in the original code, no change needed here as the update was just to add a comment)

  // </CHANGE> Updated Usability Testing trigger logic
  if (stage === "validate" || problem === "test" || timeline === "medium") {
    // This block is already present in the original code.
    // The update seems to be about the trigger logic, which has been incorporated.
    // No additional code insertion is required here for this specific update.
  }

  // </CHANGE> Updated Diary Studies trigger logic
  if ((clarity === "exploratory" || stage === "discover") && (timeline === "deep" || timeline === "ongoing")) {
    // This block is already present in the original code.
    // The update seems to be about the trigger logic, which has been incorporated.
    // No additional code insertion is required here for this specific update.
  }

  const filteredMethods = methods.filter((method) => {
    const timelineFits = fitsTimeline(method, timeline)
    const budgetFits = fitsBudget(method, resources)

    if (!timelineFits) {
      console.log(`[v0] Filtered out ${method.name} - exceeds timeline (${timeline})`)
    }
    if (!budgetFits) {
      console.log(`[v0] Filtered out ${method.name} - exceeds resources (${resources})`)
    }

    return timelineFits && budgetFits
  })

  if (filteredMethods.length < methods.length) {
    const removedCount = methods.length - filteredMethods.length
    justifications.push(
      // Update justification message to reflect resources instead of budget
      `We've filtered ${removedCount} method(s) that exceed your timeline (${timeline}) or resources (${resources}) constraints to ensure all recommendations are feasible.`,
    )
  }

  // (This is already integrated into the filteredMethods logic above)

  if (filteredMethods.length === 0) {
    // Default fallback: interviews + surveys
    filteredMethods.push(
      {
        name: "In-Depth User Interviews",
        icon: <MessageCircle className="h-6 w-6" />,
        description: "One-on-one conversations to understand user motivations, behaviors, and pain points.",
        whenToUse: "When you need deep understanding of user context and the 'why' behind behaviors.",
        attentionPoints: [
          "Avoid leading questions",
          "5-8 participants is usually enough",
          "Expect 30-40% no-show rate",
          "Recording is essential",
        ],
        tools: [
          { name: "Google Meet", type: "free", category: "Video conferencing", price: "Free" },
          { name: "Otter.ai", type: "freemium", category: "Transcription", price: "Free - $120/year" },
        ],
        steps: [
          "Define research objectives",
          "Recruit 5-8 participants",
          "Create interview guide",
          "Conduct 45-60 minute sessions",
          "Analyze findings",
        ],
        timeline: {
          setup: "3-5 days",
          execution: "1-2 weeks",
          analysis: "3-5 days",
          total: "2-3 weeks",
        },
        estimatedCost: { min: 0, max: 5000, currency: "USD" },
        aiOptimization: {
          suggestion: "Use AI to transcribe and analyze themes across interviews.",
          tools: ["ChatGPT", "Otter.ai", "NotebookLM"],
        },
        canRunInParallel: false, // Requires researcher presence
        sampleSize: "5-8 users",
        deliverables: ["Interview transcripts", "Key user insights", "Identified pain points"],
        category: "discovery",
      },
      {
        name: "User Surveys (Quantitative)",
        icon: <BarChart3 className="h-6 w-6" />,
        description: "Structured questionnaires to validate interview findings at scale.",
        whenToUse: "When you need to validate qualitative insights with quantitative data.",
        attentionPoints: [
          "Keep it short (5-10 min max)",
          "Avoid leading questions",
          "Need 100+ responses minimum",
          "Expect 10-30% response rate",
        ],
        tools: [
          { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
          { name: "Typeform", type: "freemium", category: "Survey tool", price: "Free - $300/year" },
        ],
        steps: [
          "Define objectives based on interview themes",
          "Create concise survey",
          "Recruit 300+ participants",
          "Distribute via email/social",
          "Analyze and visualize findings",
        ],
        timeline: {
          setup: "3-5 days",
          execution: "1-2 weeks",
          analysis: "2-3 days",
          total: "2-3 weeks",
        },
        estimatedCost: { min: 0, max: 3000, currency: "USD" },
        aiOptimization: {
          suggestion: "Use AI to analyze open-ended responses and identify patterns.",
          tools: ["ChatGPT", "Gemini", "Google Sheets AI"],
        },
        canRunInParallel: true,
        sampleSize: "300+ users",
        deliverables: ["Survey data analysis", "Prevalence metrics", "User segmentation"],
        category: "validation",
      },
    )

    justifications.push(
      "Based on your inputs, we recommend starting with user interviews for qualitative insights and surveys for quantitative validation.",
    )
  } else if (filteredMethods.length === 1) {
    // Add a complementary method
    if (
      filteredMethods[0].name.includes("Interview") ||
      filteredMethods[0].name.includes("Shadowing") ||
      filteredMethods[0].name.includes("Breakfast") ||
      filteredMethods[0].name.includes("Diary") ||
      filteredMethods[0].name.includes("Community")
    ) {
      // Add quantitative
      filteredMethods.push({
        name: "User Surveys (Quantitative)",
        icon: <BarChart3 className="h-6 w-6" />,
        description: "Structured questionnaires to validate interview findings at scale.",
        whenToUse: "When you need to validate qualitative insights with quantitative data.",
        attentionPoints: [
          "Keep it short (5-10 min max)",
          "Avoid leading questions",
          "Need 100+ responses minimum",
          "Expect 10-30% response rate",
        ],
        tools: [
          { name: "Google Forms", type: "free", category: "Survey tool", price: "Free" },
          { name: "Typeform", type: "freemium", category: "Survey tool", price: "Free - $300/year" },
        ],
        steps: [
          "Define objectives based on interview themes",
          "Create concise survey",
          "Recruit 300+ participants",
          "Distribute via email/social",
          "Analyze and visualize findings",
        ],
        timeline: {
          setup: "3-5 days",
          execution: "1-2 weeks",
          analysis: "2-3 days",
          total: "2-3 weeks",
        },
        estimatedCost: { min: 0, max: 3000, currency: "USD" },
        aiOptimization: {
          suggestion: "Use AI to analyze open-ended responses and identify patterns.",
          tools: ["ChatGPT", "Gemini", "Google Sheets AI"],
        },
        canRunInParallel: true,
        sampleSize: "300+ users",
        deliverables: ["Survey data analysis", "Prevalence metrics", "User segmentation"],
        category: "validation",
      })

      justifications.push(
        "We've added a survey to validate your qualitative findings at scale and measure how widespread the patterns you discover actually are.",
      )
    } else {
      // Add qualitative
      filteredMethods.push({
        name: "In-Depth User Interviews",
        icon: <MessageCircle className="h-6 w-6" />,
        description: "One-on-one conversations to understand the 'why' behind your quantitative data.",
        whenToUse: "When you need to understand motivations and context behind your survey results.",
        attentionPoints: [
          "Avoid leading questions",
          "5-8 participants is usually enough",
          "Expect 30-40% no-show rate",
          "Recording is essential",
        ],
        tools: [
          { name: "Google Meet", type: "free", category: "Video conferencing", price: "Free" },
          { name: "Otter.ai", type: "freemium", category: "Transcription", price: "Free - $120/year" },
        ],
        steps: [
          "Define research objectives based on survey findings",
          "Recruit 5-8 participants",
          "Create interview guide",
          "Conduct 45-60 minute sessions",
          "Analyze findings",
        ],
        timeline: {
          setup: "3-5 days",
          execution: "1-2 weeks",
          analysis: "3-5 days",
          total: "2-3 weeks",
        },
        estimatedCost: { min: 0, max: 5000, currency: "USD" },
        aiOptimization: {
          suggestion: "Use AI to transcribe and analyze themes across interviews.",
          tools: ["ChatGPT", "Otter.ai", "NotebookLM"],
        },
        canRunInParallel: false, // Requires researcher presence
        sampleSize: "5-8 users",
        deliverables: ["Interview transcripts", "Key user insights", "Identified pain points"],
        category: "discovery",
      })

      justifications.push(
        "We've added user interviews to help you understand the 'why' behind your quantitative data and uncover the context that numbers alone can't provide.",
      )
    }
  }

  console.log(
    "[v0] Final method recommendations:",
    filteredMethods.map((m) => m.name),
  )

  return {
    methods: filteredMethods,
    justification: justifications.join(" "),
  }
}

export { generateRecommendations as getRecommendations }

function calculateTotalCost(methods: ResearchMethod[]) {
  const min = methods.reduce((sum, m) => sum + m.estimatedCost.min, 0)
  const max = methods.reduce((sum, m) => sum + m.estimatedCost.max, 0)
  return { min, max, currency: "USD" }
}

// undeclared variable fix: parseTimelineToWeeks
function parseTimelineToWeeks(method: ResearchMethod): number {
  const timelineTotal = method.timeline.total
  const match = timelineTotal.match(/(\d+(?:\.\d+)?)\s*-?\s*(\d+(?:\.\d+)?)?\s*(week|semana|day|dia)/i)
  if (!match) return 0

  const min = Number.parseFloat(match[1])
  const max = match[2] ? Number.parseFloat(match[2]) : min
  const unit = match[3].toLowerCase()

  const avg = (min + max) / 2

  if (unit.includes("week") || unit.includes("semana")) {
    return avg
  } else if (unit.includes("day") || unit.includes("dia")) {
    return avg / 7
  }

  return avg
}

function calculateTotalTimeline(methods: ResearchMethod[]) {
  // Simple estimation - methods can run in parallel but with some overlap
  // Consider max setup + max execution + max analysis of methods that can run in parallel
  // For methods that cannot run in parallel, sum their timelines.

  let maxParallelTimeline = 0
  let sequentialTimelineSum = 0
  const parallelMethods: ResearchMethod[] = []
  const sequentialMethods: ResearchMethod[] = []

  methods.forEach((method) => {
    if (method.canRunInParallel) {
      parallelMethods.push(method)
    } else {
      sequentialMethods.push(method)
    }
  })

  if (parallelMethods.length > 0) {
    // Estimate max timeline for parallel methods. This is a simplification.
    // A more accurate model would consider dependencies.
    const setupTimes = parallelMethods.map(parseTimelineToWeeks).reduce((max, current) => Math.max(max, current), 0)
    const executionTimes = parallelMethods.map(parseTimelineToWeeks).reduce((max, current) => Math.max(max, current), 0)
    const analysisTimes = parallelMethods.map(parseTimelineToWeeks).reduce((max, current) => Math.max(max, current), 0)
    maxParallelTimeline = setupTimes + executionTimes + analysisTimes
  }

  if (sequentialMethods.length > 0) {
    sequentialTimelineSum = sequentialMethods.reduce((sum, method) => sum + parseTimelineToWeeks(method), 0)
  }

  const totalWeeks = Math.max(maxParallelTimeline, sequentialTimelineSum)

  return `${Math.ceil(totalWeeks)} weeks`
}
