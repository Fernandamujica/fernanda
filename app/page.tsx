"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { HeroSection } from "@/components/hero-section"
import { QuestionFlow } from "@/components/question-flow"
import ResultsSection from "@/components/results-section"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  // </CHANGE>

  const [currentStep, setCurrentStep] = useState<"hero" | "questions" | "results">("hero")
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const storageKey = "uxResearchAuth"

  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      const isAuthed = sessionStorage.getItem(storageKey)
      if (isAuthed === "authenticated") {
        setIsAuthenticated(true)
      }
    } catch {
      // sessionStorage unavailable (e.g., private mode); ignore
    }
  }, [storageKey])
  // </CHANGE>

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "researchernubank") {
      setIsAuthenticated(true)
      if (typeof window !== "undefined") {
        sessionStorage.setItem(storageKey, "authenticated")
      }
      setError(false)
    } else {
      setError(true)
    }
  }
  // </CHANGE>

  const handleStartJourney = () => {
    setCurrentStep("questions")
  }

  const handleCompleteQuestions = (finalAnswers: Record<string, string | string[]>) => {
    setAnswers(finalAnswers)
    setCurrentStep("results")
  }

  const handleBackToHero = () => {
    setCurrentStep("hero")
  }

  const handleRestart = () => {
    setAnswers({})
    setCurrentStep("hero")
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="h-12 w-12 rounded-full bg-[#820AD1] shadow-[0_10px_25px_rgba(130,10,209,0.25)]" aria-hidden="true" />
            </div>
            <CardTitle className="text-2xl">UX Research Co-pilot</CardTitle>
            <CardDescription>Enter password to access the research tool</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError(false)
                  }}
                  className={error ? "border-red-500" : ""}
                />
                {error && <p className="text-sm text-red-500 mt-2">Incorrect password. Please try again.</p>}
              </div>
              <Button type="submit" className="w-full bg-[#820AD1] hover:bg-[#6B08B0]">
                Access
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    )
  }
  // </CHANGE>

  return (
    <main className="min-h-screen bg-background relative">
      <div className="fixed top-4 right-4 z-50 opacity-30 hover:opacity-50 transition-opacity">
        <div className="h-6 w-6 rounded-full bg-[#820AD1]" aria-hidden="true" />
      </div>

      {currentStep === "hero" && <HeroSection onStart={handleStartJourney} />}
      {currentStep === "questions" && <QuestionFlow onComplete={handleCompleteQuestions} onBack={handleBackToHero} />}
      {currentStep === "results" && <ResultsSection answers={answers} onRestart={handleRestart} />}
    </main>
  )
}
