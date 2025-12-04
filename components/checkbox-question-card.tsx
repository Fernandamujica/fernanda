"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import type { Question } from "@/lib/questions-data"

interface CheckboxQuestionCardProps {
  question: Question
  answer?: string[]
  onAnswer: (questionId: string, answer: string[]) => void
}

export function CheckboxQuestionCard({ question, answer = [], onAnswer }: CheckboxQuestionCardProps) {
  const handleCheckChange = (value: string, checked: boolean) => {
    let newAnswer: string[]

    if (value === "na") {
      // If "Not Applicable" is selected, clear all other selections
      newAnswer = checked ? ["na"] : []
    } else {
      // Remove "Not Applicable" if another option is selected
      const filteredAnswer = answer.filter((a) => a !== "na")

      if (checked) {
        newAnswer = [...filteredAnswer, value]
      } else {
        newAnswer = filteredAnswer.filter((a) => a !== value)
      }
    }

    onAnswer(question.id, newAnswer)
  }

  return (
    <Card className="p-4 sm:p-6 border-border bg-card hover:shadow-md transition-shadow h-full flex flex-col">
      <div className="flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
        <div className="text-primary mt-1 flex-shrink-0">{question.icon}</div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg sm:text-xl font-medium text-card-foreground mb-1 leading-tight">
            {question.question}
          </h3>
          {question.subtitle && <p className="text-sm sm:text-base text-muted-foreground">{question.subtitle}</p>}
        </div>
      </div>

      <div className="space-y-2 sm:space-y-3 flex-1">
        {question.options.map((option) => (
          <div key={option.value} className="flex items-start space-x-2">
            <Checkbox
              id={`${question.id}-${option.value}`}
              checked={answer.includes(option.value)}
              onCheckedChange={(checked) => handleCheckChange(option.value, checked as boolean)}
              className="mt-0.5 flex-shrink-0"
            />
            <Label
              htmlFor={`${question.id}-${option.value}`}
              className="text-base sm:text-lg font-normal cursor-pointer leading-tight flex-1"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </div>
    </Card>
  )
}
