"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { FlowContainer } from "@/components/flow/FlowContainer"
import { FlowDefinition } from "@/lib/types"
import { Loader2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PreviewPage() {
  const params = useParams()
  const router = useRouter()
  const flowId = params.id as string
  const [flow, setFlow] = useState<FlowDefinition | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadFlow()
  }, [flowId])

  const loadFlow = async () => {
    try {
      const response = await fetch(`/api/flows/${flowId}`)
      
      if (!response.ok) {
        throw new Error("Flow not found")
      }

      const data = await response.json()
      setFlow(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load flow")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !flow) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Flow Not Found</h1>
          <p className="text-muted-foreground">{error || "The flow you're looking for doesn't exist."}</p>
          <Button asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="fixed top-4 left-4 z-50">
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Link>
        </Button>
      </div>
      <FlowContainer flowData={flow} flowId={flowId} />
    </div>
  )
}
