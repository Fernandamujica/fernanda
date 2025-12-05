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
    <Card className="p-4 sm:p-6 border-border bg-card hover:border-primary/40 transition-colors h-full flex flex-col">
      <div className="flex-1 min-h-0">
        <div className="flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg sm:text-xl font-semibold text-card-foreground leading-tight">{question.text}</h3>
            {question.helper && <p className="text-sm text-muted-foreground mt-1">{question.helper}</p>}
          </div>
          {question.type === "scale" && (
            <span className="text-xs uppercase tracking-wide text-primary bg-primary/10 px-2 py-1 rounded-full">
              Timeline scale
            </span>
          )}
        </div>
        <RadioGroup value={answer ?? ""} onValueChange={handleValueChange}>
          <div className="space-y-2">
            {question.options.map((option) => {
              const Icon = option.icon
              const isSelected = answer === option.value
              return (
                <Label
                  key={option.value}
                  htmlFor={`${question.id}-${option.value}`}
                  className={`flex items-start gap-3 rounded-2xl border px-3 py-3 cursor-pointer transition-colors ${
                    isSelected ? "border-primary/60 bg-primary/5" : "border-border bg-card"
                  }`}
                >
                  <RadioGroupItem
                    value={option.value}
                    id={`${question.id}-${option.value}`}
                    className="mt-0.5 flex-shrink-0"
                  />
                  <div className="flex flex-col gap-1 text-sm sm:text-base text-card-foreground">
                    <div className="flex items-center gap-2 font-medium">
                      <Icon className="h-4 w-4 text-primary" />
                      <span>{option.label}</span>
                    </div>
                    {option.description && <p className="text-xs text-muted-foreground">{option.description}</p>}
                  </div>
                </Label>
              )
            })}
          </div>
        </RadioGroup>
      </div>
    </Card>
  )
}
