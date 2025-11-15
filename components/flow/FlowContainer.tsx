"use client"

import { useState } from "react"
import { StartScreen } from "./StartScreen"
import { FormScreen } from "./FormScreen"
import { MultipleChoiceScreen } from "./MultipleChoiceScreen"
import { YesNoScreen } from "./YesNoScreen"
import { CompletionScreen } from "./CompletionScreen"
import { ConfirmationDialog } from "./ConfirmationDialog"
import { testFlowData } from "@/lib/flowData"
import { getNextNode, calculateProgress } from "@/lib/flowNavigation"
import { submitFlow } from "@/lib/api"
import { FlowResponses, FlowNode, FlowDefinition } from "@/lib/types"

interface FlowContainerProps {
  flowData?: FlowDefinition
  flowId?: string
}

export function FlowContainer({ flowData, flowId }: FlowContainerProps = {}) {
  const flowToUse = flowData || testFlowData
  const flowIdToUse = flowId || "test-flow"
  
  const [currentNodeId, setCurrentNodeId] = useState<string>(flowToUse.nodes[0].id)
  const [responses, setResponses] = useState<FlowResponses>({})
  const [nodeHistory, setNodeHistory] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Get current node data
  const currentNode = flowToUse.nodes.find(n => n.id === currentNodeId)
  
  // Calculate progress
  const progress = calculateProgress(currentNodeId, nodeHistory, flowToUse.nodes.length)

  // Navigate to next screen
  const navigateNext = (nodeId: string, response: any) => {
    // Save response
    setResponses(prev => ({ ...prev, [nodeId]: response }))
    
    // Add to history
    setNodeHistory(prev => [...prev, nodeId])
    
    // Determine next node
    const nextNodeId = getNextNode(nodeId, response, flowToUse.connections)
    
    if (nextNodeId) {
      setCurrentNodeId(nextNodeId)
    }
  }

  // Navigate back to previous screen
  const navigateBack = () => {
    if (nodeHistory.length > 0) {
      const previousNodeId = nodeHistory[nodeHistory.length - 1]
      setNodeHistory(prev => prev.slice(0, -1))
      setCurrentNodeId(previousNodeId)
    }
  }

  // Handler for start screen
  const handleStartScreen = () => {
    navigateNext(currentNodeId, { started: true, timestamp: new Date().toISOString() })
  }

  // Handler for form screen
  const handleFormScreen = (data: Record<string, string>) => {
    navigateNext(currentNodeId, data)
  }

  // Handler for multiple choice screen
  const handleMultipleChoice = (selectedOption: string) => {
    navigateNext(currentNodeId, selectedOption)
  }

  // Handler for yes/no screen
  const handleYesNo = (answer: "yes" | "no") => {
    navigateNext(currentNodeId, answer)
  }

  // Handler for completion screen
  const handleCompletionScreen = async (additionalInfo?: string) => {
    setIsSubmitting(true)
    setError(null)
    
    const finalResponses = {
      ...responses,
      [currentNodeId]: { additionalInfo },
    }
    
    try {
      // Submit to API
      console.log("Submitting flow:", finalResponses)
      
      const result = await submitFlow(flowIdToUse, finalResponses)
      console.log("Submission successful:", result)
      
      // Show confirmation dialog
      setShowConfirmation(true)
    } catch (err) {
      console.error("Submission error:", err)
      setError("Failed to submit. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Render the appropriate screen based on current node type
  const renderScreen = () => {
    if (!currentNode) return null

    const canGoBack = nodeHistory.length > 0

    switch (currentNode.type) {
      case "start":
        return <StartScreen onStart={handleStartScreen} />
      
      case "form":
        return (
          <FormScreen 
            node={currentNode}
            onSubmit={handleFormScreen}
            onBack={canGoBack ? navigateBack : undefined}
            defaultValues={responses[currentNodeId] as Record<string, string>}
            progress={progress}
          />
        )
      
      case "multipleChoice":
        return (
          <MultipleChoiceScreen 
            node={currentNode}
            onSubmit={handleMultipleChoice}
            onBack={canGoBack ? navigateBack : undefined}
            progress={progress}
            defaultValue={responses[currentNodeId] as string}
          />
        )
      
      case "yesNo":
        return (
          <YesNoScreen 
            node={currentNode}
            onSubmit={handleYesNo}
            onBack={canGoBack ? navigateBack : undefined}
            progress={progress}
            defaultValue={responses[currentNodeId] as "yes" | "no"}
          />
        )
      
      case "completion":
        return (
          <CompletionScreen 
            node={currentNode}
            onFinalSubmit={handleCompletionScreen}
            isSubmitting={isSubmitting}
            error={error}
          />
        )
      
      default:
        return null
    }
  }

  return (
    <>
      {renderScreen()}
      <ConfirmationDialog
        open={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        title="Submission Successful!"
        description="Thank you! Your information has been received and an attorney will be in touch soon."
      />
    </>
  )
}

