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
    <Card className="p-4 sm:p-6 border-border bg-card hover:border-primary/40 transition-colors h-full flex flex-col">
      <div className="flex-1 min-h-0">
        <div className="flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg sm:text-xl font-semibold text-card-foreground leading-tight">{question.text}</h3>
            {question.helper && <p className="text-sm text-muted-foreground mt-1">{question.helper}</p>}
          </div>
        </div>

        <div className="space-y-2 sm:space-y-3">
          {question.options.map((option) => {
            const Icon = option.icon
            const checkboxId = `${question.id}-${option.value}`
            const isChecked = answer.includes(option.value)
            return (
              <Label
                key={option.value}
                htmlFor={checkboxId}
                className={`flex items-start gap-3 rounded-2xl border px-3 py-3 cursor-pointer transition-colors ${
                  isChecked ? "border-primary/60 bg-primary/5" : "border-border bg-card"
                }`}
              >
                <Checkbox
                  id={checkboxId}
                  checked={isChecked}
                  onCheckedChange={(checked) => handleCheckChange(option.value, checked as boolean)}
                  className="mt-1 flex-shrink-0"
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
      </div>
    </Card>
  )
}
