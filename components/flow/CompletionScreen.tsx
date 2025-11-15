"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react"
import { FlowNode } from "@/lib/types"

interface CompletionScreenProps {
  node: FlowNode
  onFinalSubmit: (additionalInfo?: string) => void
  isSubmitting?: boolean
  error?: string | null
}

export function CompletionScreen({ node, onFinalSubmit, isSubmitting = false, error = null }: CompletionScreenProps) {
  const [additionalInfo, setAdditionalInfo] = useState("")

  const handleSubmit = () => {
    onFinalSubmit(additionalInfo)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
      <Card className="w-full max-w-2xl shadow-xl transition-all duration-300">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
          </div>
          <CardTitle className="text-3xl font-bold">
            {node.thankYouTitle || "Thank You!"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-center text-lg text-muted-foreground">
            {node.thankYouMessage || "Your submission has been received."}
          </p>

          {node.additionalInfoPrompt && (
            <div className="space-y-3">
              <Label htmlFor="additionalInfo" className="text-base">
                {node.additionalInfoPrompt}
              </Label>
              <Textarea
                id="additionalInfo"
                placeholder="Add any additional information here... (optional)"
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
                rows={6}
                className="resize-none"
                aria-describedby="additionalInfo-description"
              />
              <p id="additionalInfo-description" className="text-xs text-muted-foreground">
                This field is optional but helps provide better assistance.
              </p>
            </div>
          )}

          {error && (
            <div 
              className="flex items-start gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20"
              role="alert"
            >
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-destructive">Submission Error</p>
                <p className="text-sm text-destructive/90 mt-1">{error}</p>
              </div>
            </div>
          )}

          <Button 
            onClick={handleSubmit} 
            size="lg" 
            className="w-full min-h-[44px] bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit Request"
            )}
          </Button>

          {node.legalDisclaimer && (
            <div className="pt-4 border-t">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Legal Disclaimer:</strong> {node.legalDisclaimer}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

