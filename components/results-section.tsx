"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  RefreshCw,
  Lightbulb,
  Clock,
  DollarSign,
  AlertCircle,
  Info,
  Sparkles,
  Zap,
  Building2,
  BookOpen,
  Globe,
  Download,
} from "lucide-react"
import type { ResearchMethod } from "@/lib/recommendation-engine"
import { getRecommendations } from "@/lib/recommendation-engine"
import { MethodCombination } from "@/components/method-combination"
import { aiOptimizations } from "@/lib/ai-optimization"
import { questions } from "@/lib/questions-data"
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
} from "docx"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface ResultsSectionProps {
  answers: Record<string, string | string[]>
  onRestart: () => void
}

const convertCurrency = (usd: number) => {
  // Exchange rates as of today (approximate)
  const rates = {
    BRL: 5.85, // Brazilian Real
    COP: 4250, // Colombian Peso
    MXN: 17.5, // Mexican Peso
  }

  return {
    BRL: (usd * rates.BRL).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    COP: (usd * rates.COP).toLocaleString("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
    MXN: (usd * rates.MXN).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  }
}

export default function ResultsSection({ answers, onRestart }: ResultsSectionProps) {
  const recommendations = getRecommendations(answers)
  const [showCostModal, setShowCostModal] = useState(false)
  const [selectedMethods, setSelectedMethods] = useState<Set<number>>(
    new Set(recommendations.methods.map((_, index) => index)),
  )

  console.log("[v0] ResultsSection rendered with", recommendations.methods.length, "methods")

  const calculateSelectedTotals = () => {
    const selected = recommendations.methods.filter((_, index) => selectedMethods.has(index))

    const totalCost = selected.reduce(
      (acc, method) => {
        if (method.isInternal) {
          return acc
        }
        return {
          min: acc.min + method.estimatedCost.min,
          max: acc.max + method.estimatedCost.max,
        }
      },
      { min: 0, max: 0 },
    )

    // Helper function to parse timeline strings to days
    const parseToDays = (timeStr: string): number => {
      const cleaned = timeStr.toLowerCase().trim()

      // Handle ranges like "1-2 weeks" by taking the average
      if (cleaned.includes("-")) {
        const parts = cleaned.split("-")
        const first = Number.parseFloat(parts[0])
        const secondPart = parts[1].trim()
        const second = Number.parseFloat(secondPart)

        if (cleaned.includes("week")) {
          return ((first + second) / 2) * 7 // Convert weeks to days
        } else if (cleaned.includes("day")) {
          return (first + second) / 2
        }
      }

      // Handle single values
      const num = Number.parseFloat(cleaned)
      if (cleaned.includes("week")) {
        return num * 7 // Convert weeks to days
      } else if (cleaned.includes("day")) {
        return num
      }

      return 0
    }

    const totalTimeline = selected.reduce(
      (acc, method) => {
        const setup = parseToDays(method.timeline.setup)
        const execution = parseToDays(method.timeline.execution)
        const analysis = parseToDays(method.timeline.analysis)

        return {
          setup: acc.setup + setup,
          execution: acc.execution + execution,
          analysis: acc.analysis + analysis,
        }
      },
      { setup: 0, execution: 0, analysis: 0 },
    )

    const totalDays = Math.round(totalTimeline.setup + totalTimeline.execution + totalTimeline.analysis)

    return {
      cost: totalCost,
      timeline: {
        setup: Math.round(totalTimeline.setup),
        execution: Math.round(totalTimeline.execution),
        analysis: Math.round(totalTimeline.analysis),
      },
      totalDays,
      methodCount: selected.length,
    }
  }

  const totals = useMemo(() => {
    const selected = recommendations.methods.filter((_, index) => selectedMethods.has(index))

    // Calculate total cost excluding internal tools
    const totalCost = selected.reduce(
      (acc, method) => {
        if (method.isInternal) {
          return acc
        }

        const hasExternalCosts = method.estimatedCost.min > 0 || method.estimatedCost.max > 0
        return {
          min: acc.min + (hasExternalCosts ? method.estimatedCost.min : 0),
          max: acc.max + (hasExternalCosts ? method.estimatedCost.max : 0),
        }
      },
      { min: 0, max: 0 },
    )

    // Helper function to parse timeline strings to days
    const parseToDays = (timeStr: string): number => {
      const cleaned = timeStr.toLowerCase().trim()
      if (cleaned.includes("-")) {
        const parts = cleaned.split("-")
        const first = Number.parseFloat(parts[0])
        const secondPart = parts[1].trim()
        const second = Number.parseFloat(secondPart)

        if (cleaned.includes("week")) {
          return ((first + second) / 2) * 7
        } else if (cleaned.includes("day")) {
          return (first + second) / 2
        }
      }
      const num = Number.parseFloat(cleaned)
      if (cleaned.includes("week")) {
        return num * 7
      } else if (cleaned.includes("day")) {
        return num
      }
      return 0
    }

    const totalTimeline = selected.reduce(
      (acc, method) => {
        const setup = parseToDays(method.timeline.setup)
        const execution = parseToDays(method.timeline.execution)
        const analysis = parseToDays(method.timeline.analysis)
        return {
          setup: acc.setup + setup,
          execution: acc.execution + execution,
          analysis: acc.analysis + analysis,
        }
      },
      { setup: 0, execution: 0, analysis: 0 },
    )

    const totalDays = Math.round(totalTimeline.setup + totalTimeline.execution + totalTimeline.analysis)
    const totalSetup = Math.round(totalTimeline.setup)
    const totalExecution = Math.round(totalTimeline.execution)
    const totalAnalysis = Math.round(totalTimeline.analysis)

    return {
      cost: totalCost,
      totalDays,
      timeline: { setup: totalSetup, execution: totalExecution, analysis: totalAnalysis },
      methodCount: selected.length,
    }
  }, [recommendations.methods, selectedMethods])

  const toggleMethod = (index: number) => {
    setSelectedMethods((prevSelected) => {
      const newSelected = new Set(prevSelected)
      if (newSelected.has(index)) {
        // Don't allow deselecting all methods
        if (newSelected.size > 1) {
          newSelected.delete(index)
        }
      } else {
        newSelected.add(index)
      }
      return newSelected
    })
  }

  const sources = [
    { name: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/which-ux-research-methods/" },
    { name: "Maze Blog", url: "https://maze.co/blog/" },
    { name: "Qualtrics XM Institute", url: "https://www.qualtrics.com/experience-management/" },
    { name: "Google Design", url: "https://design.google/library/" },
    { name: "UX Collective", url: "https://uxdesign.cc/" },
  ]

  const combinationResources = [
    {
      title: "Run UX Research in Parallel",
      source: "Maze",
      url: "https://maze.co/blog/run-ux-research-in-parallel/",
    },
    {
      title: "UX Research Methods & Best Practices",
      source: "Qualtrics XM Institute",
      url: "https://www.qualtrics.com/experience-management/research/methods/",
    },
    {
      title: "When to Use Which Research Methods",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/which-ux-research-methods/",
    },
    {
      title: "How Google Runs Research Sprints",
      source: "Google Design",
      url: "https://design.google/library/research-sprints/",
    },
  ]

  const downloadResearchPlan = async () => {
    const selectedMethodsList = recommendations.methods.filter((_, index) => selectedMethods.has(index))
    const totals = calculateSelectedTotals()

    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            // Header with Research Code
            new Paragraph({
              text: "RESEARCH CODE: UX_BR_MMYY_CODE LETTERS [BU/BA] [SQUAD]",
              spacing: { after: 100 },
              style: {
                font: { name: "Arial", size: 20 },
              },
            }),
            new Paragraph({
              text: "Research Study Name - Research Plan",
              heading: HeadingLevel.HEADING_1,
              spacing: { after: 400 },
              style: {
                font: { name: "Arial" },
              },
            }),

            // Metadata Table (4 columns)
            new Table({
              rows: [
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ text: "Authors", bold: true })],
                      width: { size: 25, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Kickoff", bold: true })],
                      width: { size: 25, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Results (Estimated)", bold: true })],
                      width: { size: 25, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Status", bold: true })],
                      width: { size: 25, type: WidthType.PERCENTAGE },
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph("@slack.alias")],
                    }),
                    new TableCell({
                      children: [new Paragraph(new Date().toLocaleDateString())],
                    }),
                    new TableCell({
                      children: [
                        new Paragraph(
                          new Date(Date.now() + totals.totalDays * 24 * 60 * 60 * 1000).toLocaleDateString(),
                        ),
                      ],
                    }),
                    new TableCell({
                      children: [new Paragraph("Draft")],
                    }),
                  ],
                }),
              ],
              width: { size: 100, type: WidthType.PERCENTAGE },
              margins: {
                top: 100,
                bottom: 100,
                left: 100,
                right: 100,
              },
            }),

            new Paragraph({ text: "", spacing: { after: 400 } }),

            // Context Section
            new Paragraph({
              text: "Context",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              text: "Background context about the initiative",
              spacing: { after: 200 },
            }),

            // KPIs Section
            new Paragraph({
              text: "KPIs",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              text: "OKR (BU, Alliance, Pack)",
              spacing: { after: 200 },
            }),

            // Supporting Documents Section
            new Paragraph({
              text: "Supporting Documents",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              text: "Ex: Debrief Miro Board\nPrototype\nReport\nUXRR Briefing\nCalendar link of fieldwork sessions",
              spacing: { after: 200 },
            }),

            // Past Research Initiatives
            new Paragraph({
              text: "Past Research Initiatives",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              text: "Here, add initiatives from both your BU and others. Don't forget to reach out to the UXR team",
              spacing: { after: 200 },
            }),

            // Results Section
            new Paragraph({
              text: "Results",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              text: "Links to any artifacts produced as an output (Report, Miro, Workshop, etc)",
              spacing: { after: 400 },
            }),

            // Main Objectives
            new Paragraph({
              text: "Main Objectives",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 200 },
            }),
            new Paragraph({
              text: `• ${answers.goal || "Define your research objective here"}`,
              bullet: { level: 0 },
            }),
            ...selectedMethodsList.slice(0, 2).map(
              (method) =>
                new Paragraph({
                  text: `• ${method.whenToUse}`,
                  bullet: { level: 0 },
                }),
            ),

            new Paragraph({ text: "", spacing: { after: 200 } }),

            // Secondary Objectives
            new Paragraph({
              text: "Secondary Objectives",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              text: "Identify potential quick wins that can be acted upon to mitigate current perception.",
              spacing: { after: 200 },
            }),

            // Deprioritized Objectives
            new Paragraph({
              text: "Deprioritized Objectives",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              text: "Reinforce what topics related to the subject are not going to be explored in this exercise.",
              spacing: { after: 400 },
            }),

            // Questions to be Answered (Table format)
            new Paragraph({
              text: "Questions to be Answered",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 200 },
            }),
            new Table({
              rows: [
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ text: "Theme", bold: true })],
                      width: { size: 30, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Questions to be answered", bold: true })],
                      width: { size: 70, type: WidthType.PERCENTAGE },
                    }),
                  ],
                }),
                ...selectedMethodsList.map(
                  (method) =>
                    new TableRow({
                      children: [
                        new TableCell({
                          children: [new Paragraph(method.name)],
                        }),
                        new TableCell({
                          children: [
                            new Paragraph(`1. ${method.whenToUse}`),
                            new Paragraph("2. [Add specific research question]"),
                          ],
                        }),
                      ],
                    }),
                ),
              ],
              width: { size: 100, type: WidthType.PERCENTAGE },
            }),

            new Paragraph({ text: "", spacing: { after: 400 } }),

            // Methodology Section
            new Paragraph({
              text: "Methodology",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 200 },
            }),

            ...selectedMethodsList.flatMap((method) => [
              new Paragraph({
                text: method.name,
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 200, after: 100 },
              }),
              new Paragraph({
                text: `When to Use: ${method.whenToUse}`,
                spacing: { after: 100 },
              }),
              new Paragraph({
                text: `Tools: ${method.tools.map((t) => t.name).join(", ")}`,
                spacing: { after: 100 },
              }),
              new Paragraph({
                text: `Timeline: ${method.timeline.setup} (Setup) + ${method.timeline.execution} (Execution) + ${method.timeline.analysis} (Analysis) = Total ${Number.parseInt(method.timeline.setup) + Number.parseInt(method.timeline.execution) + Number.parseInt(method.timeline.analysis)} days`,
                spacing: { after: 200 },
              }),
            ]),

            new Paragraph({ text: "", spacing: { after: 200 } }),

            // Timeline Section with Table
            new Paragraph({
              text: "Timeline",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 100 },
            }),
            new Paragraph({
              text: "What are the key stages, proposed dates, activities and expected outputs?",
              spacing: { after: 200 },
            }),

            new Table({
              rows: [
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ text: "Phases", bold: true })],
                      width: { size: 25, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Dates", bold: true })],
                      width: { size: 25, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Activities & Outputs", bold: true })],
                      width: { size: 50, type: WidthType.PERCENTAGE },
                    }),
                  ],
                }),
                ...selectedMethodsList.flatMap((method, idx) => {
                  const startDate = new Date(Date.now() + idx * 7 * 24 * 60 * 60 * 1000)
                  return [
                    new TableRow({
                      children: [
                        new TableCell({
                          children: [
                            new Paragraph({ text: `Phase ${idx + 1}`, bold: true }),
                            new Paragraph(method.name),
                            new Paragraph(""),
                            new Paragraph({ text: "Preparation", bold: true }),
                          ],
                          rowSpan: 3,
                        }),
                        new TableCell({
                          children: [new Paragraph(`${startDate.toLocaleDateString()} - [DD/MM]`)],
                        }),
                        new TableCell({
                          children: [
                            new Paragraph("- Research Plan"),
                            new Paragraph(
                              `- ${method.tools
                                .map((t) => t.name)
                                .slice(0, 2)
                                .join(", ")} Setup`,
                            ),
                            new Paragraph("- Sample Definition"),
                          ],
                        }),
                      ],
                    }),
                    new TableRow({
                      children: [
                        new TableCell({
                          children: [new Paragraph(`[DD/MM] - [DD/MM]`)],
                        }),
                        new TableCell({
                          children: [new Paragraph(`- ${method.name} Sessions`), new Paragraph("- Data Collection")],
                        }),
                      ],
                    }),
                    new TableRow({
                      children: [
                        new TableCell({
                          children: [
                            new Paragraph("- Results Analysis"),
                            new Paragraph("- Insights Synthesis"),
                            new Paragraph("- Report Creation"),
                          ],
                        }),
                      ],
                    }),
                  ]
                }),
              ],
              width: { size: 100, type: WidthType.PERCENTAGE },
            }),

            new Paragraph({ text: "", spacing: { after: 400 } }),

            // Phase Description
            ...selectedMethodsList.map(
              (method, idx) =>
                new Paragraph({
                  text: `Phase ${idx + 1} Description`,
                  heading: HeadingLevel.HEADING_3,
                  spacing: { before: 300, after: 100 },
                }),
            ),
            new Paragraph({
              text: "Deliver more context for this phase, including activities description & deliverables / outputs.",
              spacing: { after: 400 },
            }),

            // Sample Specs Table
            new Paragraph({
              text: "Sample Specs",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 200 },
            }),
            new Table({
              rows: [
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ text: "Group", bold: true })],
                      width: { size: 15, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Characteristics / Filters", bold: true })],
                      width: { size: 70, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "# of participants +bkp", bold: true })],
                      width: { size: 15, type: WidthType.PERCENTAGE },
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph("Group 1")],
                    }),
                    new TableCell({
                      children: [new Paragraph("Characteristics / Filters")],
                    }),
                    new TableCell({
                      children: [new Paragraph("X +Y")],
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph("Group 2")],
                    }),
                    new TableCell({
                      children: [new Paragraph("Characteristics / Filters")],
                    }),
                    new TableCell({
                      children: [new Paragraph("X +Y")],
                    }),
                  ],
                }),
              ],
              width: { size: 100, type: WidthType.PERCENTAGE },
            }),

            new Paragraph({ text: "", spacing: { after: 400 } }),

            // Session & Tech Specs
            new Paragraph({
              text: "Session & Tech Specs",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 200 },
            }),
            new Paragraph({
              children: [new TextRun({ text: "Branded or unbranded study: ", bold: true }), new TextRun("?")],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Preferably handled by the internal recruitment team? ", bold: true }),
                new TextRun("yes or no; why"),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Responsible Recruiter: ", bold: true }),
                new TextRun("Name (use @ to tag them) + handle on slack"),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Interviewers: ", bold: true }),
                new TextRun("Name (use @ to tag them) + handle on slack"),
              ],
            }),
            new Paragraph({
              children: [new TextRun({ text: "Session duration: ", bold: true }), new TextRun("XhXXmin")],
            }),
            new Paragraph({
              children: [new TextRun({ text: "Incentive: ", bold: true }), new TextRun("R$XXX,XX")],
            }),
            new Paragraph({
              children: [new TextRun({ text: "Max sessions/day: ", bold: true }), new TextRun("3")],
            }),
            new Paragraph({
              children: [new TextRun({ text: "Break between interviews: ", bold: true }), new TextRun("XX min")],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Debrief: ", bold: true }),
                new TextRun("Ex: right after interview for 30min"),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Models: ", bold: true }),
                new TextRun("Android, feature phone, iphone, etc"),
              ],
            }),
            new Paragraph({
              children: [new TextRun({ text: "Devices: ", bold: true }), new TextRun("Computer, mobile, tablet")],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Apps to Download: ", bold: true }),
                new TextRun(selectedMethodsList.flatMap((m) => m.tools.map((t) => t.name)).join(", ")),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Additional Criteria: ", bold: true }),
                new TextRun(
                  "Write here additional criteria for your recruitment such as: Connection Speed, Ignored Devices, Employment, Disabled Person, etc.",
                ),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Pre Tasks: ", bold: true }),
                new TextRun("Are there activities that need to happen prior to the sessions?"),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Best Time for Interviews: ", bold: true }),
                new TextRun("Ex: Mon - 1pm, 4pm, 5pm / Tue - 3pm, 5pm / ..."),
              ],
              spacing: { after: 400 },
            }),

            // Customer Base Specs
            new Paragraph({
              text: "Customer Base Specs",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 200 },
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Responsible BA: ", bold: true }),
                new TextRun("BA's Name (use @ to tag them) + handle on slack"),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Status: ", bold: true }),
                new TextRun("Not Requested / Requested / Delivered"),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Research Tag: ", bold: true }),
                new TextRun(
                  "Customers in the selected base must be tagged with {QUARTER-YYYY} / USER_RESEARCH / COUNTRY / SURVEY / BU / {SQUAD} / {PROJECT}",
                ),
              ],
              spacing: { after: 200 },
            }),

            new Paragraph({
              text: "Fields to be included in the user base:",
              bold: true,
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              text: "Include all information needed when the base is extracted.\n\nExample:\n- Customer_id\n- Name\n- Age\n- Gender\n- State\n- Phone\n- Email",
              spacing: { after: 400 },
            }),

            // Moderation Guide / Survey
            new Paragraph({
              text: "Moderation Guide / Survey",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 200 },
            }),
            new Paragraph({
              text: "Insert your moderation guide/link or survey structure here",
              spacing: { after: 400 },
            }),

            // Project Budget/Cost Table
            new Paragraph({
              text: "Project Budget/Cost",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 400, after: 100 },
            }),
            new Paragraph({
              text: "Description of all costs with vendors, recruiting, incentives, etc.",
              spacing: { after: 200 },
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Project Cost Center: ", bold: true }),
                new TextRun("Insert here the BU cost center"),
              ],
              spacing: { after: 200 },
            }),

            new Table({
              rows: [
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ text: "Item", bold: true })],
                      width: { size: 20, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Description", bold: true })],
                      width: { size: 60, type: WidthType.PERCENTAGE },
                    }),
                    new TableCell({
                      children: [new Paragraph({ text: "Cost", bold: true })],
                      width: { size: 20, type: WidthType.PERCENTAGE },
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph("Recruitment")],
                    }),
                    new TableCell({
                      children: [new Paragraph("Partner name, contract date, agreed on dates, etc.")],
                    }),
                    new TableCell({
                      children: [new Paragraph("R$X.XXX,XX")],
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph("Incentives")],
                    }),
                    new TableCell({
                      children: [new Paragraph("Partner name, contract date, agreed on dates, etc.")],
                    }),
                    new TableCell({
                      children: [new Paragraph("R$X.XXX,XX")],
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ text: "TOTAL", bold: true })],
                    }),
                    new TableCell({
                      children: [new Paragraph("")],
                    }),
                    new TableCell({
                      children: [
                        new Paragraph({
                          text: `$${totals.cost.min.toLocaleString()} - $${totals.cost.max.toLocaleString()}`,
                          bold: true,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
              width: { size: 100, type: WidthType.PERCENTAGE },
            }),

            new Paragraph({ text: "", spacing: { after: 600 } }),

            // Footer
            new Paragraph({
              children: [
                new TextRun({
                  text: "Generated by UX Research Co-pilot • Nubank",
                  italics: true,
                  size: 18,
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { before: 600 },
            }),
          ],
        },
      ],
    })

    // Generate and download the Word document
    const blob = await Packer.toBlob(doc)
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `Research_Plan_Nubank_${new Date().toISOString().split("T")[0]}.docx`
    link.click()
    URL.revokeObjectURL(url)
  }

  const calculateOptimizedTimeline = (methods: ResearchMethod[]) => {
    const parallelMethods = methods.filter((m) => m.canRunInParallel)
    const sequentialMethods = methods.filter((m) => !m.canRunInParallel)

    // Helper function to parse timeline strings to days, ensuring it handles cases where methods might not have timeline data
    const parseToDays = (timeStr: string): number => {
      if (!timeStr) return 0 // Handle cases where timeStr might be null or undefined
      const cleaned = timeStr.toLowerCase().trim()

      // Handle ranges like "1-2 weeks" by taking the average
      if (cleaned.includes("-")) {
        const parts = cleaned.split("-")
        const first = Number.parseFloat(parts[0])
        const secondPart = parts[1].trim()
        const second = Number.parseFloat(secondPart)

        if (!isNaN(first) && !isNaN(second)) {
          // Ensure parsing was successful
          if (cleaned.includes("week")) {
            return ((first + second) / 2) * 7 // Convert weeks to days
          } else if (cleaned.includes("day")) {
            return (first + second) / 2
          }
        }
      }

      // Handle single values
      const num = Number.parseFloat(cleaned)
      if (!isNaN(num)) {
        // Ensure parsing was successful
        if (cleaned.includes("week")) {
          return num * 7 // Convert weeks to days
        } else if (cleaned.includes("day")) {
          return num
        }
      }
      return 0 // Return 0 if parsing fails for any reason
    }

    // Sequential methods add up
    const sequentialTime = sequentialMethods.reduce((total, method) => {
      const setup = parseToDays(method.timeline.setup)
      const execution = parseToDays(method.timeline.execution)
      const analysis = parseToDays(method.timeline.analysis)
      return total + setup + execution + analysis
    }, 0)

    // Parallel methods only count the longest one
    const parallelTime = parallelMethods.length
      ? Math.max(
          ...parallelMethods.map((method) => {
            const setup = parseToDays(method.timeline.setup)
            const execution = parseToDays(method.timeline.execution)
            const analysis = parseToDays(method.timeline.analysis)
            return setup + execution + analysis
          }),
        )
      : 0

    return {
      optimized: sequentialTime + parallelTime,
      sequential: totals.totalDays,
      savings: totals.totalDays - (sequentialTime + parallelTime),
      parallelMethods: parallelMethods.map((m) => m.name),
      sequentialMethods: sequentialMethods.map((m) => m.name),
    }
  }

  // Filter selected methods for the optimized timeline calculation
  const selectedMethodsForOptimization = recommendations.methods.filter((_, index) => selectedMethods.has(index))
  const optimizedTimeline = calculateOptimizedTimeline(selectedMethodsForOptimization)

  const showTimelineOptimization = totals.totalDays > 30

  // Filter methods into parallel and sequential groups for display
  const parallelMethods = recommendations.methods.filter((m) => m.canRunInParallel)
  const sequentialMethods = recommendations.methods.filter((m) => !m.canRunInParallel)

  const selectedMethodEntries = useMemo(
    () =>
      recommendations.methods
        .map((method, originalIndex) => ({ method, originalIndex }))
        .filter(({ originalIndex }) => selectedMethods.has(originalIndex)),
    [recommendations.methods, selectedMethods],
  )

  const selectedMethodsList = selectedMethodEntries.map(({ method }) => method)

  // Get the selected methods data for vendor contacts
  const selectedMethodsDataForVendors = selectedMethodEntries.map(({ method }) => method)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Your Research Diagnosis</h1>
          <Button onClick={onRestart} variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Start Over
          </Button>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Timeline Card */}
          <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-transparent border-2 border-purple-500/20">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="h-6 w-6 text-purple-500" />
              <h3 className="text-lg font-semibold">Timeline</h3>
            </div>
            <p className="text-3xl font-bold text-purple-600 mb-2">{totals.totalDays} days</p>
            <p className="text-sm text-muted-foreground">
              Setup: {totals.timeline.setup} • Run: {totals.timeline.execution} • Analysis: {totals.timeline.analysis}{" "}
              days
            </p>
          </Card>

          {/* Cost Range Card with Multi-Currency Tooltip */}
          <Card className="p-6 bg-gradient-to-br from-green-500/10 to-transparent border-2 border-green-500/20 relative group">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="h-6 w-6 text-green-500" />
              <h3 className="text-lg font-semibold">Cost Range</h3>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    {/* CHANGE: Changed from Info icon to Globe icon to indicate multi-currency conversion */}
                    <button className="inline-flex items-center justify-center rounded-full w-5 h-5 bg-muted hover:bg-muted/80 transition-colors">
                      <Globe className="h-3 w-3 text-muted-foreground" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right" align="center" className="max-w-[280px]">
                    <p className="font-semibold mb-2 text-sm">Currency Conversions:</p>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">🇺🇸 US Dollar:</span>
                        <span className="font-medium">
                          ${totals.cost.min.toLocaleString()} - ${totals.cost.max.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">🇧🇷 Brazilian Real:</span>
                        <span className="font-medium">
                          R$ {convertCurrency(totals.cost.min).BRL} - R$ {convertCurrency(totals.cost.max).BRL}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">🇨🇴 Colombian Peso:</span>
                        <span className="font-medium">
                          $ {convertCurrency(totals.cost.min).COP} - $ {convertCurrency(totals.cost.max).COP}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">🇲🇽 Mexican Peso:</span>
                        <span className="font-medium">
                          $ {convertCurrency(totals.cost.min).MXN} - $ {convertCurrency(totals.cost.max).MXN}
                        </span>
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-3xl font-bold text-green-600 mb-2">
              ${totals.cost.min.toLocaleString()} - ${totals.cost.max.toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground">Internal tools excluded (cost $0)</p>
          </Card>

          {/* Methods Count Card */}
          <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-transparent border-2 border-blue-500/20">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="h-6 w-6 text-blue-500" />
              <h3 className="text-lg font-semibold">Methods</h3>
            </div>
            <p className="text-3xl font-bold text-blue-600 mb-2">
              {totals.methodCount} of {recommendations.methods.length} selected
            </p>
            <p className="text-sm text-muted-foreground">Click checkboxes to select/deselect</p>
          </Card>
        </div>

        {/* Download Research Plan Button */}
        <div className="flex justify-center mb-8">
          <Button onClick={downloadResearchPlan} size="lg" className="gap-2">
            <Download className="h-5 w-5" /> {/* Changed from DollarSign to Download */}
            Download Research Plan Template
          </Button>
        </div>

        {/* Recommended Research Methods */}
        <div className="space-y-8" id="recommended-methods">
          {recommendations.methods.map((method, originalIndex) => {
            const isSelected = selectedMethods.has(originalIndex)

            return (
              <div key={originalIndex} id={`method-${originalIndex}`}>
                <MethodCard
                  method={method}
                  index={originalIndex}
                  isSelected={isSelected}
                  onToggle={() => toggleMethod(originalIndex)}
                />
              </div>
            )
          })}
        </div>

        <section id="parallelization" className="space-y-6 mt-12">
          {showTimelineOptimization && (
            <Card className="p-6 bg-gradient-to-br from-emerald-500/5 to-transparent border-2 border-emerald-500/30">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-6 w-6 text-emerald-600" />
                <h3 className="text-2xl font-bold text-card-foreground">Parallelization Strategy</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Some research methods can run in parallel, which can compress your total timeline when you need to move fast.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-card rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Sequential Timeline</p>
                  <p className="text-2xl font-bold text-foreground">{totals.totalDays} days</p>
                  <p className="text-xs text-muted-foreground mt-1">Running methods one after another</p>
                </div>
                <div className="p-4 bg-emerald-500/10 rounded-lg border-2 border-emerald-500/30">
                  <p className="text-sm text-emerald-700 dark:text-emerald-400 mb-1">Optimized Timeline</p>
                  <p className="text-2xl font-bold text-emerald-600">{optimizedTimeline.optimized} days</p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">With parallel methods</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-500/10 to-transparent rounded-lg border-2 border-green-500/30">
                  <p className="text-sm text-green-700 dark:text-green-400 mb-1">Time Saved</p>
                  <p className="text-2xl font-bold text-green-600">
                    {optimizedTimeline.savings} days ({Math.round((optimizedTimeline.savings / Math.max(totals.totalDays, 1)) * 100)}%)
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">Potential reduction</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div>
                  <p className="text-sm font-medium text-emerald-600 mb-2 flex items-center gap-2">
                    <span className="text-lg">⚡</span> Can Run in Parallel
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {optimizedTimeline.parallelMethods.map((name, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-amber-600 mb-2 flex items-center gap-2">
                    <span className="text-lg">🔄</span> Needs Sequential Focus
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {optimizedTimeline.sequentialMethods.map((name, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          )}

          {selectedMethodsList.length > 0 && (
            <Card className="p-0 border border-border overflow-hidden">
              <MethodCombination methods={selectedMethodsList} />
            </Card>
          )}
        </section>

        {/* Umbrella Contracts Section */}
        {selectedMethodsDataForVendors.some((m) => m.vendors && m.vendors !== "N/A") && (
          <Card
            id="umbrella-contracts"
            className="p-8 mt-12 mb-12 bg-gradient-to-br from-purple-50 to-transparent dark:from-purple-950/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="h-6 w-6 text-purple-600" />
              <h3 className="text-2xl font-bold text-card-foreground">Umbrella Contracts</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              External vendors available through pre-negotiated umbrella contracts for research services.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(() => {
                const vendorCompanies = [
                  {
                    name: "Saneli 🇧🇷",
                    description: "Quantitative surveys, Sean Ellis Test, MaxDiff Analysis",
                    contact: "eliane.ribeiro@saneliproc.com.br",
                  },
                  {
                    name: "Offerwise 🇧🇷",
                    description:
                      "Customer recruitment, Quantitative surveys, Sean Ellis Test, MaxDiff Analysis, Diary Studies, Breakfast with Customers",
                    contact: "pontes_thamires@offerwise.com",
                  },
                  {
                    name: "Sensorama 🇧🇷",
                    description: "SEQ (Single Ease Question), Moderated Usability Testing",
                    contact: "livia@sensoramadesign.com.br",
                  },
                  {
                    name: "Try 🇧🇷",
                    description: "SEQ (Single Ease Question), Moderated Usability Testing",
                    contact: "erivaldo.pietri@try.com.br",
                  },
                  {
                    name: "Pinch 🇧🇷",
                    description:
                      "Qualitative research, Diary Studies, Breakfast with Customers, User Interviews, Shadowing",
                    contact: "helen@pinch.net.br",
                  },
                  {
                    name: "Folk 🇧🇷",
                    description:
                      "Recruitment, Qualitative research, Diary Studies, Breakfast with Customers, User Interviews, Shadowing",
                    contact: "camila@projetofolk.com.br",
                  },
                  {
                    name: "Friends & Friends 🇧🇷",
                    description: "Qualitative research, Diary Studies, Journey Mapping, User Interviews",
                    contact: "rr.oliverbb@hotmail.com",
                  },
                ]

                return vendorCompanies.map((vendor, index) => (
                  <div
                    key={index}
                    className="p-4 bg-card rounded-lg border border-purple-200 dark:border-purple-800 hover:shadow-md transition-shadow"
                  >
                    <h4 className="text-sm font-semibold text-card-foreground mb-1">{vendor.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{vendor.description}</p>
                    {vendor.contact && (
                      <p className="text-xs text-purple-600 dark:text-purple-400 font-mono break-words">
                        {vendor.contact}
                      </p>
                    )}
                  </div>
                ))
              })()}
            </div>
          </Card>
        )}

        {/* AI Resources Section */}
        <Card
          id="ai-resources"
          className="p-8 mb-12 bg-gradient-to-br from-indigo-50 to-transparent dark:from-indigo-950/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="h-6 w-6 text-indigo-500" />
            <h2 className="text-2xl font-bold">AI Resources to Accelerate Your Research</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            All AI workflows below use approved tooling only—mix and match them to speed up planning, analysis, and
            storytelling.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiOptimizations.map((item) => (
              <div key={item.title} className="p-4 bg-card rounded-lg border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-card-foreground">{item.title}</h4>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{item.pricing}</p>
                  </div>
                  <Badge variant="outline" className="bg-indigo-500/10 text-indigo-600 border-indigo-500/30">
                    Approved
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                <div className="text-xs text-muted-foreground bg-muted/60 rounded-md p-3">
                  <span className="font-semibold">Prompt:</span> {item.prompt}
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <Badge key={tool} variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Tutorials and Materials Section */}
        <Card
          id="tutorials-materials"
          className="p-8 mb-12 bg-gradient-to-br from-green-50 to-transparent dark:from-green-950/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="h-6 w-6 text-green-600" />
            <h3 className="text-2xl font-bold text-card-foreground">Tutorials and Materials</h3>
          </div>
          <p className="text-muted-foreground mb-6">
            Access comprehensive guides and tutorials to help you execute your research plan effectively.
          </p>
          <div className="space-y-3">
            <a
              href="https://drive.google.com/file/d/1QFBH8xvUT2l7CVIduOp3gXuXN1Bu8k_k/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-card rounded-lg border border-blue-200 dark:border-blue-800 hover:shadow-md transition-all hover:border-blue-400"
            >
              <h4 className="font-semibold text-card-foreground mb-1">Research at Nubank process and tutorials</h4>
              <p className="text-sm text-muted-foreground">
                Complete guide to research processes and methodologies at Nubank
              </p>
            </a>
            <a
              href="https://drive.google.com/file/d/124kBCazYBuzHOOhL1E7fQK0pmjywkC6G/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-card rounded-lg border border-blue-200 dark:border-blue-800 hover:shadow-md transition-all hover:border-blue-400"
            >
              <h4 className="font-semibold text-card-foreground mb-1">
                Tutorial Purple Hub - Sending e-mail to customers
              </h4>
              <p className="text-sm text-muted-foreground">Step-by-step guide for customer recruitment via email</p>
            </a>
            <a
              href="https://drive.google.com/file/d/124kBCazYBuzHOOhL1E7fQK0pmjywkC6G/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-card rounded-lg border border-blue-200 dark:border-blue-800 hover:shadow-md transition-all hover:border-blue-400"
            >
              <h4 className="font-semibold text-card-foreground mb-1">Tutorial Purple Hub - In-App survey</h4>
              <p className="text-sm text-muted-foreground">How to deploy and manage in-app surveys effectively</p>
            </a>
          </div>
        </Card>

        {/* Explaining to Your Team Section */}
        <Card
          id="explaining-team"
          className="p-8 mb-12 bg-gradient-to-br from-amber-50 to-transparent dark:from-amber-950/20"
        >
          <h2 className="text-2xl font-bold mb-6 text-foreground">Explaining to Your Team</h2>
          <div className="prose prose-sm max-w-none dark:prose-invert">
            <p className="text-muted-foreground mb-6">
              Use these strategies to effectively communicate your research plan and get stakeholder buy-in:
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">1. Start with the "Why"</h3>
                <p className="text-muted-foreground">
                  Begin by explaining the business problem and how research will directly address it. Connect your
                  methods to specific decisions that need to be made.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">2. Use the Hero's Journey Framework</h3>
                <p className="text-muted-foreground">
                  Structure your presentation as: Current State (problem) → Research Journey (methods) → Future State
                  (insights and impact)
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">3. Make Insights Actionable</h3>
                <p className="text-muted-foreground">
                  Present findings in this format: "We learned [insight] which means [implication] so we should
                  [recommendation]"
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">4. Tailor to Your Audience</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <strong>Executives:</strong> Focus on ROI, risk mitigation, and strategic alignment
                  </li>
                  <li>
                    <strong>Product Managers:</strong> Emphasize user needs, feature prioritization, and roadmap impact
                  </li>
                  <li>
                    <strong>Designers:</strong> Highlight pain points, user flows, and design opportunities
                  </li>
                  <li>
                    <strong>Engineers:</strong> Share technical constraints, feasibility insights, and implementation
                    considerations
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">5. Show, Don't Just Tell</h3>
                <p className="text-muted-foreground">
                  Use video clips, quotes, journey maps, and prototypes to bring research to life. Make stakeholders
                  feel like they were in the room.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Resources & Further Reading */}
        <Card
          id="resources-reading"
          className="p-8 mb-12 bg-gradient-to-br from-cyan-50 to-transparent dark:from-cyan-950/20"
        >
          <h2 className="text-2xl font-bold mb-6 text-foreground">Resources & Further Reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {combinationResources.map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-border rounded-lg hover:border-primary hover:bg-accent/5 transition-all group"
              >
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{resource.title}</h3>
                <p className="text-sm text-muted-foreground">{resource.source}</p>
              </a>
            ))}
          </div>

          <Separator className="my-6" />

          <div>
            <h3 className="font-semibold mb-4 text-foreground">General UX Research Resources:</h3>
            <div className="flex flex-wrap gap-3">
              {sources.map((source, index) => (
                <a
                  key={index}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  {source.name}
                </a>
              ))}
            </div>
          </div>
        </Card>

        {/* Quick Navigation */}
        <Card className="p-6 mb-8 bg-gradient-to-br from-blue-50 to-transparent dark:from-blue-950/20">
          <h3 className="text-lg font-semibold mb-4 text-card-foreground">Quick Navigation</h3>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("recommended-methods")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200"
            >
              Recommended Methods
            </Button>
            {selectedMethodEntries.map(({ method, originalIndex }) => (
              <Button
                key={method.name}
                variant="outline"
                size="sm"
                onClick={() => document.getElementById(`method-${originalIndex}`)?.scrollIntoView({ behavior: "smooth" })}
                className="bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200"
              >
                {method.name}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("parallelization")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200"
            >
              Parallelization Strategy
            </Button>
            {selectedMethodsList.some((m) => m.vendors && m.vendors !== "N/A") && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => document.getElementById("umbrella-contracts")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200"
              >
                Umbrella Contracts
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("ai-resources")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200"
            >
              AI Resources
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("tutorials-materials")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200"
            >
              Tutorials & Materials
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("explaining-team")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200"
            >
              Explaining to Your Team
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("resources-reading")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200"
            >
              Resources & Reading
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

const CATEGORY_META: Record<
  string,
  {
    label: string
    description: string
    badgeClass: string
    accentClass: string
    dotClass: string
  }
> = {
  qualitative: {
    label: "Qualitative / Discovery",
    description: "Interview-based depth and exploratory learning",
    badgeClass: "bg-purple-600/10 text-purple-700 border-purple-200",
    accentClass: "from-purple-500/5 border-purple-200",
    dotClass: "bg-purple-500",
  },
  usability: {
    label: "Usability & Evaluation",
    description: "Product experience validation and iteration",
    badgeClass: "bg-blue-600/10 text-blue-700 border-blue-200",
    accentClass: "from-blue-500/5 border-blue-200",
    dotClass: "bg-blue-500",
  },
  satisfaction: {
    label: "Satisfaction & Loyalty",
    description: "Perception, loyalty, and operational health",
    badgeClass: "bg-emerald-600/10 text-emerald-700 border-emerald-200",
    accentClass: "from-emerald-500/5 border-emerald-200",
    dotClass: "bg-emerald-500",
  },
  pmf: {
    label: "PMF / Value",
    description: "Value perception and growth validation",
    badgeClass: "bg-amber-600/10 text-amber-700 border-amber-200",
    accentClass: "from-amber-500/5 border-amber-200",
    dotClass: "bg-amber-500",
  },
  quantitative: {
    label: "Quantitative Validation",
    description: "Sizing signals and benchmarking metrics",
    badgeClass: "bg-cyan-600/10 text-cyan-700 border-cyan-200",
    accentClass: "from-cyan-500/5 border-cyan-200",
    dotClass: "bg-cyan-500",
  },
  strategy: {
    label: "Strategy & Enablement",
    description: "Cross-team alignment and storytelling",
    badgeClass: "bg-pink-600/10 text-pink-700 border-pink-200",
    accentClass: "from-pink-500/5 border-pink-200",
    dotClass: "bg-pink-500",
  },
  operations: {
    label: "Operations & Metrics",
    description: "Analytics reviews and performance health",
    badgeClass: "bg-slate-600/10 text-slate-700 border-slate-200",
    accentClass: "from-slate-500/5 border-slate-200",
    dotClass: "bg-slate-500",
  },
  default: {
    label: "Research Method",
    description: "Structured learning activity",
    badgeClass: "bg-gray-600/10 text-gray-700 border-gray-200",
    accentClass: "from-gray-500/5 border-gray-200",
    dotClass: "bg-gray-500",
  },
}

const TOOL_TIER_META: Record<
  string,
  {
    label: string
    className: string
    helper: string
  }
> = {
  free: {
    label: "Free / Included",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    helper: "Covered by Nubank stack",
  },
  paid: {
    label: "Paid / Vendor",
    className: "bg-amber-50 text-amber-700 border-amber-200",
    helper: "Requires external budget",
  },
  internal: {
    label: "Internal",
    className: "bg-indigo-50 text-indigo-700 border-indigo-200",
    helper: "Internal license (cost center $0)",
  },
}

function MethodCard({
  method,
  index,
  isSelected,
  onToggle,
}: { method: ResearchMethod; index: number; isSelected: boolean; onToggle: () => void }) {
  const categoryMeta = CATEGORY_META[method.category] ?? CATEGORY_META.default
  const vendorList = method.vendors
    ?.split("|")
    .map((vendor) => vendor.trim())
    .filter((vendor) => vendor && vendor.toLowerCase() !== "n/a")
  const costLabel = method.isInternal
    ? "Internal workflow • $0 external cost"
    : `$${method.estimatedCost.min.toLocaleString()} - $${method.estimatedCost.max.toLocaleString()}`
  const costHelper = method.isInternal ? "Includes only squad time and existing licenses" : "Covers vendors, incentives, tooling"

  return (
    <Card
      className={`p-8 bg-card border-2 transition-all duration-300 ${
        isSelected
          ? "border-primary/50 shadow-[0_20px_60px_rgba(130,10,209,0.15)]"
          : "border-border opacity-40 hover:opacity-60 grayscale"
      }`}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <label className="flex items-center gap-3 text-sm font-medium text-card-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={onToggle}
                className="w-5 h-5 rounded border border-border accent-primary"
                aria-label={`Select ${method.name}`}
              />
              {isSelected ? "Selected in your plan" : "Tap to include"}
            </label>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs uppercase tracking-wide">
                Method {index + 1}
              </Badge>
              <Badge variant="outline" className={`${categoryMeta.badgeClass} border`}>
                {categoryMeta.label}
              </Badge>
            </div>
          </div>
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div
              className={`p-4 rounded-2xl border-2 bg-gradient-to-br ${categoryMeta.accentClass} flex items-center justify-center`}
            >
              <span className="text-primary">{method.icon}</span>
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="text-3xl font-semibold text-card-foreground">{method.name}</h3>
              <p className="text-sm text-muted-foreground">{categoryMeta.description}</p>
            </div>
          </div>
          <p className="text-base text-muted-foreground leading-relaxed">{method.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={`p-6 rounded-2xl border-2 bg-gradient-to-br ${categoryMeta.accentClass}`}>
            <div className="flex items-center gap-3 mb-4">
              <Clock className="h-5 w-5 text-primary" />
              <h4 className="text-lg font-semibold text-card-foreground">Timeline</h4>
              <span className="ml-auto text-sm font-semibold text-primary">{method.timeline.total}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Setup", value: method.timeline.setup },
                { label: "Execution", value: method.timeline.execution },
                { label: "Analysis", value: method.timeline.analysis },
                { label: "Total", value: method.timeline.total },
              ].map((item) => (
                <div key={item.label} className="p-3 bg-card rounded-lg border border-border">
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{item.label}</p>
                  <p className="text-base font-semibold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-5 bg-gradient-to-br from-blue-500/5 to-transparent border-l-4 border-blue-500">
              <h4 className="text-base font-semibold mb-3 text-card-foreground flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-blue-500" />
                When to Use
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{method.whenToUse}</p>
            </Card>
            <Card className="p-5 bg-gradient-to-br from-green-500/5 to-transparent border-l-4 border-green-500">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign className="h-4 w-4 text-green-600" />
                <h4 className="text-base font-semibold text-foreground">Estimated Cost</h4>
              </div>
              <p className="text-2xl font-bold text-green-600 mb-1">{costLabel}</p>
              <p className="text-xs text-muted-foreground">{costHelper}</p>
            </Card>
          </div>
        </div>

        {method.attentionPoints?.length ? (
          <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <h4 className="text-base font-semibold text-amber-900">Key considerations</h4>
            </div>
            <ul className="space-y-2 text-sm text-amber-900">
              {method.attentionPoints.map((point, idx) => (
                <li key={`${method.name}-attention-${idx}`} className="flex gap-2">
                  <span className="text-amber-600">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {method.possibleSubstitutes?.length ? (
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-100/40">
            <div className="flex items-center gap-2 mb-2">
              <Info className="h-4 w-4 text-amber-600" />
              <p className="text-sm font-semibold text-amber-900">Alternative methods in the same category</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {method.possibleSubstitutes.map((substitute) => (
                <Badge key={substitute} variant="outline" className="text-xs border-amber-200 text-amber-900">
                  {substitute}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}

        {method.steps?.length ? (
          <div className="p-5 rounded-2xl border border-border">
            <h4 className="text-base font-semibold mb-3 text-card-foreground">Steps you’ll run</h4>
            <ol className="space-y-3">
              {method.steps.map((step, idx) => (
                <li key={`${method.name}-step-${idx}`} className="flex gap-3">
                  <span className="text-xs font-semibold text-muted-foreground">{String(idx + 1).padStart(2, "0")}</span>
                  <p className="text-sm text-foreground flex-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        <div className="p-5 rounded-2xl border border-indigo-200 bg-indigo-50" aria-live="polite">
          <div className="flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-base font-semibold text-indigo-900">AI enhancement</p>
                <Badge variant="outline" className="text-[10px] uppercase border-indigo-300 text-indigo-700">
                  Approved tools
                </Badge>
              </div>
              <p className="text-sm text-indigo-900">{method.aiOptimization?.suggestion}</p>
              {method.aiOptimization?.tools && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {method.aiOptimization.tools.map((tool) => (
                    <Badge key={tool} variant="outline" className="text-xs border-indigo-200 text-indigo-700 bg-white">
                      {tool}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-base font-semibold mb-4 text-card-foreground">Tools & enablement</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {method.tools.map((tool) => {
              const tierMeta = TOOL_TIER_META[tool.tier] ?? TOOL_TIER_META.free
              return (
                <div key={`${method.name}-${tool.name}`} className="p-4 rounded-xl border border-border bg-secondary/10">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-card-foreground">{tool.name}</p>
                      <p className="text-xs text-muted-foreground">{tool.category}</p>
                    </div>
                    <Badge variant="outline" className={`${tierMeta.className} border`}>
                      {tierMeta.label}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{tool.price || tierMeta.helper}</p>
                </div>
              )
            })}
          </div>
        </div>

        {vendorList?.length ? (
          <div className="p-4 rounded-xl border border-purple-200 bg-purple-50">
            <p className="text-sm font-semibold text-purple-800 mb-2">Umbrella vendors you can activate</p>
            <div className="flex flex-wrap gap-2">
              {vendorList.map((vendor) => (
                <Badge key={vendor} variant="outline" className="border-purple-200 text-purple-800 bg-white text-xs">
                  {vendor} 🇧🇷
                </Badge>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </Card>
  )
}
