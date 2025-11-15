import { NextRequest, NextResponse } from "next/server"
import { flowStore } from "@/lib/flowStore"

/**
 * POST /api/flows/:id/duplicate
 * Duplicates a flow
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const newId = flowStore.duplicate(params.id)
    
    if (!newId) {
      return NextResponse.json(
        { error: "Flow not found" },
        { status: 404 }
      )
    }

    const flow = flowStore.getById(newId)
    return NextResponse.json(flow, { status: 201 })
  } catch (error) {
    console.error("Error duplicating flow:", error)
    return NextResponse.json(
      { error: "Failed to duplicate flow" },
      { status: 500 }
    )
  }
}
