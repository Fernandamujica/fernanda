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
import { Document, Packer, Paragraph, TextRun, AlignmentType } from "docx"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface ResultsSectionProps {
  answers: Record<string, string | string[]>
  onRestart: () => void
}

const currencyRates = {
  USD: 1,
  BRL: 5.7,
  COP: 4300,
  MXN: 17.5,
} as const

type CurrencyCode = keyof typeof currencyRates

const currencyFormatters: Record<CurrencyCode, Intl.NumberFormat> = {
  USD: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
  BRL: new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0, maximumFractionDigits: 0 }),
  COP: new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }),
  MXN: new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0, maximumFractionDigits: 0 }),
}

const convertCurrency = (usd: number, targetCurrency: CurrencyCode) => usd * currencyRates[targetCurrency]

const formatCurrency = (usd: number, targetCurrency: CurrencyCode) =>
  currencyFormatters[targetCurrency].format(convertCurrency(usd, targetCurrency))

const parseDurationToDays = (timeStr: string): number => {
  if (!timeStr) return 0
  const cleaned = timeStr.toLowerCase().trim()

  if (cleaned.includes("-")) {
    const parts = cleaned.split("-")
    const first = Number.parseFloat(parts[0])
    const secondPart = parts[1].trim()
    const second = Number.parseFloat(secondPart)

    if (!Number.isNaN(first) && !Number.isNaN(second)) {
      if (cleaned.includes("week")) {
        return Math.round(((first + second) / 2) * 7)
      }
      if (cleaned.includes("day")) {
        return Math.round((first + second) / 2)
      }
    }
  }

  const num = Number.parseFloat(cleaned)
  if (!Number.isNaN(num)) {
    if (cleaned.includes("week")) {
      return Math.round(num * 7)
    }
    if (cleaned.includes("day")) {
      return Math.round(num)
    }
  }

  return 0
}

const BRAZILIAN_VENDORS = [
  {
    name: "Saneli 🇧🇷",
    description: "Quantitative surveys, Sean Ellis Test, MaxDiff Analysis",
    contact: "eliane.ribeiro@saneliproc.com.br",
  },
  {
    name: "Offerwise 🇧🇷",
    description: "Recruitment, quant studies, diary missions, breakfast series",
    contact: "pontes_thamires@offerwise.com",
  },
  {
    name: "Sensorama 🇧🇷",
    description: "SEQ, CES, moderated usability, customer effort studies",
    contact: "livia@sensoramadesign.com.br",
  },
  {
    name: "Try 🇧🇷",
    description: "Moderated usability, SEQ, research ops support",
    contact: "erivaldo.pietri@try.com.br",
  },
  {
    name: "Pinch 🇧🇷",
    description: "Qualitative research, diary studies, interviews, shadowing",
    contact: "helen@pinch.net.br",
  },
  {
    name: "Folk 🇧🇷",
    description: "Recruitment, qual research, diary studies, interviews",
    contact: "camila@projetofolk.com.br",
  },
  {
    name: "Friends & Friends 🇧🇷",
    description: "Qualitative research, journey workshops, interviews",
    contact: "rr.oliverbb@hotmail.com",
  },
]

const MEXICAN_VENDORS = [
  {
    name: "High Speed Solutions 🇲🇽",
    description: "Qualitative panels and quantitative validation in MX",
    contact: "vicky@highspeedsolutions.mx",
    categories: ["qualitative", "quantitative"],
  },
  {
    name: "Cocktail 🇲🇽",
    description: "Qualitative discovery and UX partnership squads",
    contact: "hola@cocktail.mx",
    categories: ["qualitative", "usability"],
  },
  {
    name: "Kantar 🇲🇽",
    description: "Quantitative and consulting sprints for market sizing",
    contact: "insights@kantar.com",
    categories: ["quantitative", "pmf"],
  },
  {
    name: "Arconte 🇲🇽",
    description: "Qualitative depth and UX testing for regulated industries",
    contact: "hello@arconte.mx",
    categories: ["qualitative", "usability"],
  },
  {
    name: "Freelancers 🇲🇽",
    description: "Bench of bilingual moderators and strategists",
    contact: "research.mx@nubank.com.br",
    categories: ["qualitative", "usability", "satisfaction"],
  },
]

interface PlanFormState {
  studyName: string
  researchCode: string
  context: string
  objectives: string
}

export default function ResultsSection({ answers, onRestart }: ResultsSectionProps) {
  const recommendations = getRecommendations(answers)
  const [selectedMethods, setSelectedMethods] = useState<Set<number>>(
    new Set(recommendations.methods.map((_, index) => index)),
  )
  const [isDownloadDialogOpen, setIsDownloadDialogOpen] = useState(false)
  const [planForm, setPlanForm] = useState<PlanFormState>({
    studyName: "",
    researchCode: "",
    context: "",
    objectives: "",
  })
  const [planFormError, setPlanFormError] = useState("")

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

    const totalTimeline = selected.reduce(
      (acc, method) => {
        const setup = parseDurationToDays(method.timeline.setup)
        const execution = parseDurationToDays(method.timeline.execution)
        const analysis = parseDurationToDays(method.timeline.analysis)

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

    const totalTimeline = selected.reduce(
      (acc, method) => {
        const setup = parseDurationToDays(method.timeline.setup)
        const execution = parseDurationToDays(method.timeline.execution)
        const analysis = parseDurationToDays(method.timeline.analysis)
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

  const handlePlanFieldChange = (field: keyof PlanFormState, value: string) => {
    setPlanForm((prev) => ({ ...prev, [field]: value }))
    if (planFormError) {
      setPlanFormError("")
    }
  }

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

  const downloadResearchPlan = async (details: PlanFormState) => {
    let selectedMethodsList = recommendations.methods.filter((_, index) => selectedMethods.has(index))
    if (selectedMethodsList.length === 0) {
      selectedMethodsList = recommendations.methods.slice(0, 2)
    }
    const totalsSnapshot = calculateSelectedTotals()
    const optimizedSnapshot = calculateOptimizedTimeline(selectedMethodsList)
    const sequentialWeeks = Math.max(0, Math.ceil(totalsSnapshot.totalDays / 7))
    const optimizedWeeks = Math.max(0, Math.ceil(optimizedSnapshot.optimized / 7))
    const objectiveItems =
      details.objectives
        .split(/\n|•/)
        .map((line) => line.trim())
        .filter(Boolean) || []
    const objectives = objectiveItems.length > 0 ? objectiveItems : ["Document your key outcomes before exporting."]
    const contextText = details.context.trim() || "Add your research context before sharing this plan."
    const selectedCategories = new Set(selectedMethodsList.map((method) => method.category))
    const mexicanVendorsDoc = MEXICAN_VENDORS.filter((vendor) =>
      vendor.categories.some((category) => selectedCategories.has(category)),
    )

    const headingParagraph = (text: string) =>
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: true,
            color: "820AD1",
            size: 24,
            font: "Arial",
          }),
        ],
        spacing: { before: 200, after: 120 },
      })

    const bodyParagraph = (text: string) =>
      new Paragraph({
        children: [
          new TextRun({
            text,
            font: "Arial",
            size: 20,
            color: "1a1a1a",
          }),
        ],
        spacing: { after: 120 },
      })

    const bulletParagraph = (text: string) =>
      new Paragraph({
        children: [
          new TextRun({
            text,
            font: "Arial",
            size: 20,
            color: "1a1a1a",
          }),
        ],
        bullet: { level: 0 },
        spacing: { after: 60 },
      })

    const methodologyParagraphs = selectedMethodsList.flatMap((method) => {
      const timelineSummary = `${method.timeline.setup} setup • ${method.timeline.execution} execution • ${method.timeline.analysis} analysis`
      return [
        bodyParagraph(`${method.name} — ${method.description}`),
        bulletParagraph(`When to use: ${method.whenToUse}`),
        bulletParagraph(`Tools: ${method.tools.map((tool) => tool.name).join(", ")}`),
        bulletParagraph(`Timeline: ${timelineSummary}`),
        method.aiOptimization?.suggestion
          ? bulletParagraph(`AI boost: ${method.aiOptimization.suggestion}`)
          : null,
        bodyParagraph(""),
      ].filter(Boolean) as Paragraph[]
    })

    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            headingParagraph(details.studyName || "Research Study Name"),
            bodyParagraph(`Research Code: ${details.researchCode || "UX_BR_QTR_CODE"}`),
            headingParagraph("Context"),
            bodyParagraph(contextText),
            headingParagraph("Objectives"),
            ...objectives.map((objective) => bulletParagraph(objective)),
            headingParagraph("Methodology"),
            ...methodologyParagraphs,
            headingParagraph("Timeline"),
            bodyParagraph(`Sequential plan: ${sequentialWeeks} weeks (~${totalsSnapshot.totalDays} days).`),
            bodyParagraph(
              `Optimized plan: ${Math.max(0, Math.ceil(optimizedSnapshot.optimized / 7))} weeks (~${optimizedSnapshot.optimized} days).`,
            ),
            bodyParagraph(
              `Potential time saved: ${optimizedSnapshot.savings} days by running ${optimizedSnapshot.parallelMethods.length} method(s) in parallel.`,
            ),
            bulletParagraph(
              `Can run in parallel: ${
                optimizedSnapshot.parallelMethods.length > 0
                  ? optimizedSnapshot.parallelMethods.join(", ")
                  : "None identified"
              }`,
            ),
            bulletParagraph(
              `Sequential focus: ${
                optimizedSnapshot.sequentialMethods.length > 0
                  ? optimizedSnapshot.sequentialMethods.join(", ")
                  : "All methods can overlap"
              }`,
            ),
            headingParagraph("Customer Base Specifications"),
            bodyParagraph("Brazilian umbrella vendors ready to activate:"),
            ...BRAZILIAN_VENDORS.map((vendor) =>
              bulletParagraph(`${vendor.name} — ${vendor.description} • ${vendor.contact}`),
            ),
            ...(mexicanVendorsDoc.length > 0
              ? [
                  bodyParagraph("Mexican partners aligned with your selected methods:"),
                  ...mexicanVendorsDoc.map((vendor) =>
                    bulletParagraph(`${vendor.name} — ${vendor.description} • ${vendor.contact}`),
                  ),
                ]
              : []),
            headingParagraph("Next Steps"),
            ...[
              "Align squads on parallel vs. sequential execution and update the roadmap.",
              "Confirm recruitment requests with Purple Hub or local vendors.",
              "Schedule synthesis windows within 24–48h after each fieldwork day.",
            ].map((item) => bulletParagraph(item)),
            new Paragraph({
              children: [
                new TextRun({
                  text: "Generated by UX Research Co-pilot • Nubank",
                  italics: true,
                  size: 18,
                  font: "Arial",
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { before: 400 },
            }),
          ],
        },
      ],
    })

    const blob = await Packer.toBlob(doc)
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `Research_Plan_Nubank_${new Date().toISOString().split("T")[0]}.docx`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handlePlanSubmit = async () => {
    if (!planForm.context.trim() || !planForm.objectives.trim()) {
      setPlanFormError("Please add the research context and objectives before downloading.")
      return
    }
    await downloadResearchPlan(planForm)
    setIsDownloadDialogOpen(false)
  }

  const calculateOptimizedTimeline = (methods: ResearchMethod[]) => {
    const parallelMethods = methods.filter((m) => m.canRunInParallel)
    const sequentialMethods = methods.filter((m) => !m.canRunInParallel)

    // Sequential methods add up
    const sequentialTime = sequentialMethods.reduce((total, method) => {
      const setup = parseDurationToDays(method.timeline.setup)
      const execution = parseDurationToDays(method.timeline.execution)
      const analysis = parseDurationToDays(method.timeline.analysis)
      return total + setup + execution + analysis
    }, 0)

    // Parallel methods only count the longest one
    const parallelTime = parallelMethods.length
      ? Math.max(
          ...parallelMethods.map((method) => {
            const setup = parseDurationToDays(method.timeline.setup)
            const execution = parseDurationToDays(method.timeline.execution)
            const analysis = parseDurationToDays(method.timeline.analysis)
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

  const selectedMethodEntries = useMemo(
    () =>
      recommendations.methods
        .map((method, originalIndex) => ({ method, originalIndex }))
        .filter(({ originalIndex }) => selectedMethods.has(originalIndex)),
    [recommendations.methods, selectedMethods],
  )

  const selectedMethodsList = selectedMethodEntries.map(({ method }) => method)
  const selectedCategoryList = useMemo(
    () => selectedMethodsList.map((method) => method.category),
    [selectedMethodsList],
  )
  const mexicanVendorsToShow = useMemo(() => {
    const categorySet = new Set(selectedCategoryList)
    return MEXICAN_VENDORS.filter((vendor) => vendor.categories.some((category) => categorySet.has(category)))
  }, [selectedCategoryList])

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
            <p className="text-3xl font-bold text-purple-600 mb-2">
              {Math.max(0, Math.ceil(totals.totalDays / 7))} weeks
            </p>
            <p className="text-sm text-muted-foreground">
              ≈ {totals.totalDays} days • Setup: {totals.timeline.setup} • Run: {totals.timeline.execution} • Analysis:{" "}
              {totals.timeline.analysis}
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
                          {formatCurrency(totals.cost.min, "USD")} - {formatCurrency(totals.cost.max, "USD")}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">🇧🇷 Brazilian Real:</span>
                        <span className="font-medium">
                          {formatCurrency(totals.cost.min, "BRL")} - {formatCurrency(totals.cost.max, "BRL")}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">🇨🇴 Colombian Peso:</span>
                        <span className="font-medium">
                          {formatCurrency(totals.cost.min, "COP")} - {formatCurrency(totals.cost.max, "COP")}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">🇲🇽 Mexican Peso:</span>
                        <span className="font-medium">
                          {formatCurrency(totals.cost.min, "MXN")} - {formatCurrency(totals.cost.max, "MXN")}
                        </span>
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-3xl font-bold text-green-600 mb-2">
              {formatCurrency(totals.cost.min, "USD")} - {formatCurrency(totals.cost.max, "USD")}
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
          <Button onClick={() => setIsDownloadDialogOpen(true)} size="lg" className="gap-2">
            <Download className="h-5 w-5" /> {/* Changed from DollarSign to Download */}
            Download Research Plan Template
          </Button>
        </div>

        <Dialog
          open={isDownloadDialogOpen}
          onOpenChange={(open) => {
            setIsDownloadDialogOpen(open)
            if (!open) {
              setPlanFormError("")
            }
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Prepare Your Research Plan</DialogTitle>
              <DialogDescription>
                Add the context and objectives that will appear in the downloaded document. Context and objectives are
                required.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="studyName">Study Name</Label>
                <Input
                  id="studyName"
                  placeholder="e.g., Nubank Onboarding Diagnostic"
                  value={planForm.studyName}
                  onChange={(event) => handlePlanFieldChange("studyName", event.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="researchCode">Research Code</Label>
                <Input
                  id="researchCode"
                  placeholder="e.g., UX_BR_Q1_NAVIGATE"
                  value={planForm.researchCode}
                  onChange={(event) => handlePlanFieldChange("researchCode", event.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="context">
                  Research Context <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="context"
                  placeholder="Summarize the business problem, squads involved, and why this research matters."
                  value={planForm.context}
                  onChange={(event) => handlePlanFieldChange("context", event.target.value)}
                  rows={4}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="objectives">
                  Research Objectives <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="objectives"
                  placeholder={"List objectives on separate lines, e.g.\n• Validate expectations for onboarding\n• Size the impact of current blockers"}
                  value={planForm.objectives}
                  onChange={(event) => handlePlanFieldChange("objectives", event.target.value)}
                  rows={4}
                />
              </div>
              {planFormError && <p className="text-sm text-red-500">{planFormError}</p>}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDownloadDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handlePlanSubmit} className="gap-2">
                <Download className="h-4 w-4" />
                Generate .docx
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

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
        <Card
          id="umbrella-contracts"
          className="p-8 mt-12 mb-12 bg-gradient-to-br from-purple-50 to-transparent dark:from-purple-950/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <Building2 className="h-6 w-6 text-purple-600" />
            <h3 className="text-2xl font-bold text-card-foreground">Umbrella Contracts</h3>
          </div>
          <p className="text-muted-foreground mb-4">
            External vendors pre-vetted by Nubank for rapid activation in Brazil and Mexico.
          </p>
          <h4 className="text-sm font-semibold text-purple-700 mb-2">Brazil 🇧🇷</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BRAZILIAN_VENDORS.map((vendor) => (
              <div
                key={vendor.name}
                className="p-4 bg-card rounded-lg border border-purple-200 dark:border-purple-800 hover:shadow-md transition-shadow"
              >
                <h4 className="text-sm font-semibold text-card-foreground mb-1">{vendor.name}</h4>
                <p className="text-xs text-muted-foreground mb-2">{vendor.description}</p>
                <p className="text-xs text-purple-600 dark:text-purple-400 font-mono break-words">{vendor.contact}</p>
              </div>
            ))}
          </div>
          {mexicanVendorsToShow.length > 0 && (
            <>
              <Separator className="my-6" />
              <h4 className="text-sm font-semibold text-purple-700 mb-2">Mexico 🇲🇽</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mexicanVendorsToShow.map((vendor) => (
                  <div
                    key={vendor.name}
                    className="p-4 bg-card rounded-lg border border-purple-200 dark:border-purple-800 hover:shadow-md transition-shadow"
                  >
                    <h4 className="text-sm font-semibold text-card-foreground mb-1">{vendor.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{vendor.description}</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400 font-mono break-words">{vendor.contact}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>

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
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("umbrella-contracts")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200"
            >
              Umbrella Contracts
            </Button>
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
