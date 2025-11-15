"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play } from "lucide-react"

interface StartScreenProps {
  onStart: () => void
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
      <Card className="w-full max-w-md shadow-xl transition-all duration-300">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Play className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">Flow Application</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <p className="text-base text-muted-foreground">
            Let's get started with a few quick questions to help us connect you with the right attorney.
          </p>
          <Button 
            onClick={onStart} 
            size="lg" 
            className="w-full min-h-[44px]"
            aria-label="Start the flow"
          >
            Get Started
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

