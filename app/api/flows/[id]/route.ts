import { NextRequest, NextResponse } from "next/server"
import { flowStore } from "@/lib/flowStore"

/**
 * GET /api/flows/:id
 * Returns a specific flow
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const flow = flowStore.getById(params.id)
    
    if (!flow) {
      return NextResponse.json(
        { error: "Flow not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(flow)
  } catch (error) {
    console.error("Error fetching flow:", error)
    return NextResponse.json(
      { error: "Failed to fetch flow" },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/flows/:id
 * Updates a flow
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const success = flowStore.update(params.id, body)
    
    if (!success) {
      return NextResponse.json(
        { error: "Flow not found" },
        { status: 404 }
      )
    }

    const flow = flowStore.getById(params.id)
    return NextResponse.json(flow)
  } catch (error) {
    console.error("Error updating flow:", error)
    return NextResponse.json(
      { error: "Failed to update flow" },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/flows/:id
 * Deletes a flow
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const success = flowStore.delete(params.id)
    
    if (!success) {
      return NextResponse.json(
        { error: "Flow not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting flow:", error)
    return NextResponse.json(
      { error: "Failed to delete flow" },
      { status: 500 }
    )
  }
}
