import { Connection } from "./types"

/**
 * Determines the next node in the flow based on current node and user response
 * 
 * @param currentNodeId - The ID of the current node
 * @param userResponse - The user's response (can be option ID, "yes", "no", or any value)
 * @param connections - Array of all connections in the flow
 * @returns The ID of the next node, or null if no matching connection found (end of flow)
 */
export function getNextNode(
  currentNodeId: string,
  userResponse: any,
  connections: Connection[]
): string | null {
  // Find all connections from the current node
  const matches = connections.filter(c => c.sourceNodeId === currentNodeId)
  
  if (matches.length === 0) {
    return null // End of flow
  }
  
  // First, try to find an exact condition match
  const exactMatch = matches.find(c => c.condition === userResponse)
  if (exactMatch) {
    return exactMatch.targetNodeId
  }
  
  // Fall back to "any" condition (proceed regardless of response)
  const anyMatch = matches.find(c => c.condition === "any")
  if (anyMatch) {
    return anyMatch.targetNodeId
  }
  
  // No matching connection found
  return null
}

/**
 * Calculates the current step number and total steps for linear flows
 * 
 * @param currentNodeId - The ID of the current node
 * @param nodeHistory - Array of visited node IDs
 * @param totalNodes - Total number of nodes in the flow
 * @returns Object with current step and total steps
 */
export function calculateProgress(
  currentNodeId: string,
  nodeHistory: string[],
  totalNodes: number
): { current: number; total: number } {
  const current = nodeHistory.length + 1
  return {
    current: Math.min(current, totalNodes),
    total: totalNodes
  }
}
