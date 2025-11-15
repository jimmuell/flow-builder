/**
 * Core types for the Flow application
 * Based on the test-flow specification
 */

// Node types supported in the flow
export type NodeType = 
  | "start" 
  | "form" 
  | "yesNo" 
  | "multipleChoice" 
  | "text" 
  | "email" 
  | "date" 
  | "completion" 
  | "end"

// Form field types
export type FormFieldType = "text" | "email" | "tel" | "number" | "textarea" | "date"

// Form field definition
export interface FormField {
  id: string
  type: FormFieldType
  label: string
  placeholder?: string
  required: boolean
  defaultValue?: string
}

// Multiple choice option
export interface Option {
  id: string
  label: string
}

// Flow node structure
export interface FlowNode {
  id: string
  type: NodeType
  question: string
  options?: Option[] | null
  yesLabel?: string | null
  noLabel?: string | null
  position: { x: number; y: number }
  thankYouTitle?: string | null
  thankYouMessage?: string | null
  legalDisclaimer?: string | null
  additionalInfoPrompt?: string | null
  referencedFlowId?: string | null
  formTitle?: string | null
  formDescription?: string | null
  formFields?: FormField[]
}

// Connection between nodes
export interface Connection {
  id: string
  sourceNodeId: string
  targetNodeId: string
  condition: string // "any", "yes", "no", or specific option ID
}

// Complete flow definition
export interface FlowDefinition {
  name: string
  description: string
  nodes: FlowNode[]
  connections: Connection[]
}

// User's response for a specific node
export type NodeResponse = 
  | { started: boolean; timestamp: string } // Start node
  | Record<string, string> // Form node (field ID -> value)
  | string // Multiple choice, yes/no (selected option ID)
  | { additionalInfo?: string } // Completion node

// All responses collected during the flow
export interface FlowResponses {
  [nodeId: string]: NodeResponse
}

// Main flow state
export interface FlowState {
  currentNodeId: string
  responses: FlowResponses
  nodeHistory: string[]
  isSubmitting: boolean
  errors: Record<string, string>
}

// API submission payload
export interface FlowSubmission {
  flowId: string
  responses: FlowResponses
  timestamp: string
  completedAt: string
}

// API response
export interface FlowSubmissionResponse {
  success: boolean
  submissionId: string
  message: string
}
