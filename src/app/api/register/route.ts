import { NextResponse } from "next/server"

export async function POST(request: Request) {
    const { eventId, userId } = await request.json()

    if (!eventId) {
        return new NextResponse("Event ID is required", { status: 400 })
    }

    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log(`Simulating registration for event ${eventId} by user ${userId || "anonymous"}`)


    return NextResponse.json({ message: `Successfully registered for event ${eventId}!`, success: true })
}
