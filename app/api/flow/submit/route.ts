import { NextRequest, NextResponse } from "next/server"

/**
 * API Route: POST /api/flow/submit
 * Handles flow submission from the client
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.flowId || !body.responses) {
      return NextResponse.json(
        { error: "Missing required fields: flowId and responses" },
        { status: 400 }
      )
    }

    // Log the submission (in production, save to database)
    console.log("Flow submission received:", {
      flowId: body.flowId,
      timestamp: body.timestamp,
      completedAt: body.completedAt,
      responseCount: Object.keys(body.responses).length,
    })
    
    console.log("Full responses:", JSON.stringify(body.responses, null, 2))

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // In production, you would:
    // 1. Validate the data more thoroughly
    // 2. Save to database
    // 3. Send notifications (email, webhook, etc.)
    // 4. Return the database ID as submissionId

    // Return success response
    return NextResponse.json({
      success: true,
      submissionId: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      message: "Thank you for your submission! An attorney will be in touch soon."
    })
  } catch (error) {
    console.error("Flow submission error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
