"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Users, Lightbulb, TrendingUp } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { FeatureCard } from "./feature-card"

interface HeroSectionProps {
  onStart: () => void
}

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-24 relative">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 md:mb-12 flex justify-center">
          <div className="relative w-full max-w-md">
            <img src="/nubank-logo.png" alt="Nubank" className="w-full h-auto" />
          </div>
        </div>

        <div className="text-center mb-12 md:mb-16">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-4 sm:mb-6 cursor-help">
                  UX Research Co-pilot
                </h1>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="max-w-md p-4">
                <p className="text-sm">
                  An intelligent tool that analyzes your research needs and recommends the perfect methodology. Simply
                  answer guided questions about your project, and we'll provide tailored research methods with
                  actionable steps and resources.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <div className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-transparent p-4 sm:p-6 rounded-xl mb-6 sm:mb-8 border border-primary/20">
            <p className="text-base sm:text-lg md:text-xl text-foreground font-medium mb-2">
              Stop guessing which research method to use.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground">
              Answer a few questions about your project and get personalized recommendations for UX research methods,
              complete with timelines, tool suggestions, and tips on how to present findings to your team.
            </p>
          </div>

          <p className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-12 text-balance px-2">
            Let's find your perfect research path together.
          </p>

          <Button
            size="lg"
            onClick={onStart}
            className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-full font-medium w-full sm:w-auto"
          >
            Start Your Research Journey
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Button>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">Materials and Tutorials</h3>
            <div className="bg-card rounded-lg border border-border space-y-2 p-4 max-w-md mx-auto">
              <a
                href="https://drive.google.com/file/d/1QFBH8xvUT2l7CVIduOp3gXuXN1Bu8k_k/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-primary hover:underline"
              >
                → Research at Nubank process and tutorials
              </a>
              <a
                href="https://drive.google.com/file/d/124kBCazYBuzHOOhL1E7fQK0pmjywkC6G/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-primary hover:underline"
              >
                → Tutorial Purple Hub - Sending e-mail to customers
              </a>
              <a
                href="https://drive.google.com/file/d/124kBCazYBuzHOOhL1E7fQK0pmjywkC6G/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-primary hover:underline"
              >
                → Tutorial Purple Hub - In-App survey
              </a>
              <a
                href="https://pt.surveymonkey.com/mp/sample-size-calculator/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-primary hover:underline"
              >
                → Sample Size Calculator
              </a>
              <a
                href="https://maze.co/blog/confidence-intervals/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-primary hover:underline"
              >
                → Confidence Intervals in Maze
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-12 sm:mt-20">
          <FeatureCard
            icon={<Target className="h-8 w-8" />}
            title="Find the Right Method"
            description="Get tailored research methodology recommendations based on your specific needs and constraints"
          />
          <FeatureCard
            icon={<Users className="h-8 w-8" />}
            title="Understand Your Users"
            description="Learn when to use qualitative, quantitative, or mixed methods to uncover deep insights"
          />
          <FeatureCard
            icon={<Lightbulb className="h-8 w-8" />}
            title="Actionable Insights"
            description="Receive step-by-step guidance on implementing research methods and presenting findings"
          />
          <FeatureCard
            icon={<TrendingUp className="h-8 w-8" />}
            title="Drive Impact"
            description="Transform research findings into design decisions that drive business value"
          />
        </div>
      </div>
    </div>
  )
}
