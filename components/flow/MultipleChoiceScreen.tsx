"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { FlowNode } from "@/lib/types"

interface MultipleChoiceScreenProps {
  node: FlowNode
  onSubmit: (selectedOption: string) => void
  onBack?: () => void
  progress?: { current: number; total: number }
  defaultValue?: string
}

export function MultipleChoiceScreen({ node, onSubmit, onBack, progress, defaultValue }: MultipleChoiceScreenProps) {
  const [selected, setSelected] = useState<string>(defaultValue || "")

  const handleKeyDown = (e: React.KeyboardEvent, optionId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelected(optionId)
    }
  }

  const handleSubmit = () => {
    if (selected) {
      onSubmit(selected)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
      <Card className="w-full max-w-2xl shadow-xl transition-all duration-300">
        <CardHeader>
          {progress && (
            <div className="mb-4">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Step {progress.current} of {progress.total}</span>
                <span>{Math.round((progress.current / progress.total) * 100)}%</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(progress.current / progress.total) * 100}%` }}
                />
              </div>
            </div>
          )}
          <CardTitle className="text-2xl">{node.question}</CardTitle>
          {node.formDescription && (
            <CardDescription className="text-base mt-2">
              {node.formDescription}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-3" role="radiogroup" aria-label={node.question}>
            {node.options?.map((option) => (
              <div
                key={option.id}
                className={`
                  p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
                  ${selected === option.id 
                    ? 'border-primary bg-primary/5 shadow-sm' 
                    : 'border-border hover:border-primary/50 hover:bg-accent'
                  }
                `}
                onClick={() => setSelected(option.id)}
                onKeyDown={(e) => handleKeyDown(e, option.id)}
                tabIndex={0}
                role="radio"
                aria-checked={selected === option.id}
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all
                    ${selected === option.id ? 'border-primary' : 'border-muted-foreground'}
                  `}>
                    {selected === option.id && (
                      <div className="w-3 h-3 rounded-full bg-primary" />
                    )}
                  </div>
                  <Label className="cursor-pointer flex-1">{option.label}</Label>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            {onBack && (
              <Button 
                type="button"
                variant="outline"
                onClick={onBack}
                className="min-h-[44px] flex-1"
                aria-label="Go back to previous step"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}
            <Button
              onClick={handleSubmit}
              className="flex-1 min-h-[44px]"
              size="lg"
              disabled={!selected}
            >
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

