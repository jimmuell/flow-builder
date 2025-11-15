import { FlowSubmission, FlowSubmissionResponse, FlowResponses } from "./types"

/**
 * Submits the completed flow responses to the backend API
 * 
 * @param flowId - The ID of the flow being submitted
 * @param responses - All collected user responses
 * @returns Promise with the API response
 */
export async function submitFlow(
  flowId: string,
  responses: FlowResponses
): Promise<FlowSubmissionResponse> {
  const payload: FlowSubmission = {
    flowId,
    responses,
    timestamp: new Date().toISOString(),
    completedAt: new Date().toISOString()
  }
  
  try {
    const response = await fetch("/api/flow/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data: FlowSubmissionResponse = await response.json()
    return data
  } catch (error) {
    console.error("Flow submission error:", error)
    throw error
  }
}
