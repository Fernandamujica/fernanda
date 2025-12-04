"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Clock, ExternalLink } from "lucide-react"
import type { ResearchMethod } from "@/lib/recommendation-engine"

interface MethodCombinationProps {
  methods: ResearchMethod[]
}

export function MethodCombination({ methods }: MethodCombinationProps) {
  // Resources from trusted sources
  const combinationResources = [
    {
      title: "How to Choose the Right UX Methods",
      source: "Looppanel",
      url: "https://www.looppanel.com/blog/how-to-choose-the-right-ux-methods-a-guide",
      description: "Comprehensive guide on selecting and combining research methods",
    },
    {
      title: "Mixed Methods in User Research",
      source: "Dovetail",
      url: "https://dovetail.com/blog/mixed-methods-research",
      description: "Better together: combining qualitative and quantitative approaches",
    },
    {
      title: "UX Research Methods Guide",
      source: "User Interviews",
      url: "https://www.userinterviews.com/ux-research-field-guide-module/user-research-methods",
      description: "Complete field guide to user research methodologies",
    },
    {
      title: "When to Use Which Research Methods",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/which-ux-research-methods/",
      description: "Framework for selecting appropriate research methods",
    },
    {
      title: "Design Thinking Methods",
      source: "IDEO",
      url: "https://www.designkit.org/methods",
      description: "Human-centered design research techniques from IDEO",
    },
    {
      title: "Triangulating Research Data",
      source: "Dovetail",
      url: "https://dovetail.com/blog/triangulate-data",
      description: "How to combine multiple research methods for robust insights",
    },
  ]

  // Calculate sequential timeline
  const calculateSequentialTimeline = () => {
    const phases = [
      {
        name: "Discovery Phase",
        methods: methods.filter((m) => m.name.includes("Interview") || m.name.includes("Contextual")),
        timing: "Weeks 1-3",
        icon: "🔍",
      },
      {
        name: "Validation Phase",
        methods: methods.filter((m) => m.name.includes("Survey") || m.name.includes("Card Sorting")),
        timing: "Weeks 3-5",
        icon: "✅",
      },
      {
        name: "Testing Phase",
        methods: methods.filter((m) => m.name.includes("Usability") || m.name.includes("Analytics")),
        timing: "Weeks 4-6",
        icon: "🔬",
      },
    ].filter((phase) => phase.methods.length > 0)

    return phases
  }

  const phases = calculateSequentialTimeline()

  return (
    <div className="space-y-8">
      {/* Visual Timeline */}
      <Card className="p-8 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
        <div className="flex items-center gap-2 mb-6">
          <Clock className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">How to Combine These Methods</h3>
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          Research methods work best when combined strategically. Here's a recommended sequence that builds from
          exploratory insights to validated findings:
        </p>

        {/* Timeline Visualization */}
        <div className="space-y-6 mb-8">
          {phases.map((phase, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < phases.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-12 bg-primary/30" style={{ zIndex: 0 }} />
              )}

              <div className="flex items-start gap-4">
                {/* Phase Icon */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl relative z-10">
                  {phase.icon}
                </div>

                {/* Phase Content */}
                <div className="flex-1 bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{phase.name}</h4>
                    <Badge variant="outline" className="text-xs">
                      {phase.timing}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    {phase.methods.map((method, methodIndex) => (
                      <div key={methodIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="text-primary">{method.icon}</div>
                        <span className="font-medium">{method.name}</span>
                        <span className="text-xs">({method.timeline.total})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Combination Strategy */}
        <div className="bg-secondary/5 p-6 rounded-lg border border-secondary/20">
          <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <span>💡</span>
            <span>Why This Sequence?</span>
          </h4>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">1. Start Qualitative:</strong> Use interviews or contextual inquiry to
              explore the problem space and generate hypotheses. This helps you understand the "why" behind user
              behaviors.
            </p>
            <p>
              <strong className="text-foreground">2. Validate with Scale:</strong> Follow up with surveys or analytics
              to quantify findings and ensure your qualitative insights represent broader patterns.
            </p>
            <p>
              <strong className="text-foreground">3. Test Solutions:</strong> Use usability testing to validate specific
              design decisions and measure whether solutions actually work for users.
            </p>
            <p className="pt-2 border-t border-border/50">
              <strong className="text-foreground">Tip:</strong> Methods can overlap! Start analytics tracking early, run
              surveys while conducting interviews, and iterate based on findings.
            </p>
          </div>
        </div>
      </Card>

      {/* Resources Section */}
      <Card className="p-8">
        <div className="flex items-center gap-2 mb-6">
          <ExternalLink className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Learn More About Method Combinations</h3>
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          These trusted resources from UX research leaders will help you master combining research methods effectively:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {combinationResources.map((resource, index) => (
            <a
              key={index}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-lg border border-border hover:bg-accent/10 hover:border-primary/30 transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-card-foreground group-hover:text-primary transition-colors">
                      {resource.title}
                    </h4>
                  </div>
                  <Badge variant="secondary" className="text-xs mb-2">
                    {resource.source}
                  </Badge>
                  <p className="text-sm text-muted-foreground leading-relaxed">{resource.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </Card>
    </div>
  )
}
