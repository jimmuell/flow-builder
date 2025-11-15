"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react"
import { FlowNode } from "@/lib/types"

interface YesNoScreenProps {
  node: FlowNode
  onSubmit: (answer: "yes" | "no") => void
  onBack?: () => void
  progress?: { current: number; total: number }
  defaultValue?: "yes" | "no"
}

export function YesNoScreen({ node, onSubmit, onBack, progress, defaultValue }: YesNoScreenProps) {
  const [selected, setSelected] = useState<"yes" | "no" | null>(defaultValue || null)
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="space-y-4">
            {progress && (
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Step {progress.current} of {progress.total}</span>
                <span>{Math.round((progress.current / progress.total) * 100)}% Complete</span>
              </div>
            )}
            <CardTitle className="text-2xl">{node.question}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Button
              size="lg"
              variant={selected === "yes" ? "default" : "outline"}
              className="h-24 text-lg flex flex-col gap-2"
              onClick={() => setSelected("yes")}
            >
              <Check className="h-8 w-8" />
              {node.yesLabel || "Yes"}
            </Button>
            <Button
              size="lg"
              variant={selected === "no" ? "default" : "outline"}
              className="h-24 text-lg flex flex-col gap-2"
              onClick={() => setSelected("no")}
            >
              <X className="h-8 w-8" />
              {node.noLabel || "No"}
            </Button>
          </div>
          
          <div className="flex gap-3">
            {onBack && (
              <Button variant="outline" onClick={onBack} className="flex-1">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}
            <Button 
              onClick={() => selected && onSubmit(selected)} 
              disabled={!selected}
              className="flex-1"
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
