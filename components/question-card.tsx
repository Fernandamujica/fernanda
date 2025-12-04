"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { Question } from "@/lib/questions-data"

interface QuestionCardProps {
  question: Question
  answer?: string
  onAnswer: (questionId: string, answer: string) => void
}

export function QuestionCard({ question, answer, onAnswer }: QuestionCardProps) {
  const handleValueChange = (value: string) => {
    if (answer === value) {
      onAnswer(question.id, "")
    } else {
      onAnswer(question.id, value)
    }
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

      <RadioGroup value={answer} onValueChange={handleValueChange} className="flex-1">
        <div className="space-y-2 sm:space-y-3">
          {question.options.map((option) => (
            <div key={option.value} className="flex items-start space-x-2">
              <RadioGroupItem
                value={option.value}
                id={`${question.id}-${option.value}`}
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
      </RadioGroup>
    </Card>
  )
}
