import { NextResponse } from "next/server"
import { events } from "../../../../../data/events"

export async function GET(request: Request, { params }: { params: { id: string } }) {
    const { id } = params
    const event = events.find((e) => e.id === id)

    if (!event) {
        return new NextResponse("Event not found", { status: 404 })
    }

    return NextResponse.json(event)
}
