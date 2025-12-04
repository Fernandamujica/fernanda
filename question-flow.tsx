"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { QuestionCard } from "@/components/question-card"
import { CheckboxQuestionCard } from "@/components/checkbox-question-card"
import { questions } from "@/lib/questions-data"

interface QuestionFlowProps {
  onComplete: (answers: Record<string, string | string[]>) => void
  onBack: () => void
}

export function QuestionFlow({ onComplete, onBack }: QuestionFlowProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})

  const questionsPerPage = 4
  const totalPages = Math.ceil(questions.length / questionsPerPage)
  const progress = ((currentPage + 1) / totalPages) * 100

  const currentQuestions = questions.slice(currentPage * questionsPerPage, (currentPage + 1) * questionsPerPage)

  const handleAnswer = (questionId: string, answer: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }))
  }

  const canProceed = currentQuestions.every((q) => {
    const answer = answers[q.id]
    if (answer === "na") return true
    if (Array.isArray(answer)) return answer.length > 0
    return !!answer
  })

  const handleNext = () => {
    if (currentPage === totalPages - 1) {
      onComplete(answers)
    } else {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentPage === 0) {
      onBack()
    } else {
      setCurrentPage((prev) => prev - 1)
    }
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-12 max-w-6xl">
      {/* Progress Header */}
      <div className="mb-8 sm:mb-12">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground">Research Discovery</h2>
          <span className="text-sm sm:text-base text-muted-foreground">
            Step {currentPage + 1} of {totalPages}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Questions Grid - 4 per page in 2x2 layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
        {currentQuestions.map((question) =>
          question.type === "checkbox" ? (
            <CheckboxQuestionCard
              key={question.id}
              question={question}
              answer={answers[question.id] as string[]}
              onAnswer={handleAnswer}
            />
          ) : (
            <QuestionCard
              key={question.id}
              question={question}
              answer={answers[question.id] as string}
              onAnswer={handleAnswer}
            />
          ),
        )}
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 sm:gap-4">
        <Button
          variant="outline"
          onClick={handleBack}
          className="rounded-full bg-transparent text-sm sm:text-base px-5 sm:px-6 py-4 sm:py-5 w-full sm:w-auto"
        >
          <ArrowLeft className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
          Back
        </Button>

        <Button
          onClick={handleNext}
          disabled={!canProceed}
          className="rounded-full text-sm sm:text-base px-5 sm:px-6 py-4 sm:py-5 w-full sm:w-auto"
        >
          {currentPage === totalPages - 1 ? "Get Recommendations" : "Next"}
          <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
        </Button>
      </div>
    </div>
  )
}
