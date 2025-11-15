import { NextResponse } from "next/server"
import { flowStore } from "@/lib/flowStore"

/**
 * GET /api/flows
 * Returns all flows
 */
export async function GET() {
  try {
    const flows = flowStore.getAll()
    return NextResponse.json(flows)
  } catch (error) {
    console.error("Error fetching flows:", error)
    return NextResponse.json(
      { error: "Failed to fetch flows" },
      { status: 500 }
    )
  }
}

/**
 * POST /api/flows
 * Creates a new flow
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    if (!body.name) {
      return NextResponse.json(
        { error: "Flow name is required" },
        { status: 400 }
      )
    }

    const id = flowStore.create({
      name: body.name,
      description: body.description || ""
    })

    const flow = flowStore.getById(id)
    return NextResponse.json(flow, { status: 201 })
  } catch (error) {
    console.error("Error creating flow:", error)
    return NextResponse.json(
      { error: "Failed to create flow" },
      { status: 500 }
    )
  }
}
