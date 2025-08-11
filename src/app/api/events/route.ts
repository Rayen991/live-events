import { NextResponse } from "next/server"
import { events } from "../../../../data/events"
import { isEventToday, isEventThisWeek, isEventThisMonth } from "../../../../lib/date-utils"

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "6")
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    const period = searchParams.get("period")

    let filteredEvents = events

    // category
    if (category && category !== "all") {
        filteredEvents = filteredEvents.filter((event) => event.category.toLowerCase() === category.toLowerCase())
    }

    // search (title or location)
    if (search) {
        const lowerCaseSearch = search.toLowerCase()
        filteredEvents = filteredEvents.filter(
            (event) =>
                event.title.toLowerCase().includes(lowerCaseSearch) || event.location.toLowerCase().includes(lowerCaseSearch),
        )
    }

    if (period) {
        const now = new Date()
        filteredEvents = filteredEvents.filter((event) => {
            switch (period) {
                case "today":
                    return isEventToday(event.date)
                case "this-week":
                    return isEventThisWeek(event.date)
                case "this-month":
                    return isEventThisMonth(event.date)
                default:
                    return true
            }
        })
    }

    const totalEvents = filteredEvents.length
    const totalPages = Math.ceil(totalEvents / limit)
    const startIndex = (page - 1) * limit
    const endIndex = page * limit

    const paginatedEvents = filteredEvents.slice(startIndex, endIndex)

    return NextResponse.json({
        events: paginatedEvents,
        totalEvents,
        totalPages,
        currentPage: page,
        limit,
    })
}
