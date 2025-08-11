import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { CalendarIcon, MapPinIcon } from "lucide-react"
import { format } from "date-fns"
import type { Event } from "../data/events"

interface EventCardProps {
  event: Event
}

export function EventCard({ event }: EventCardProps) {
  const formattedDate = format(new Date(event.date), "PPP")

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/event/${event.id}`} className="relative block aspect-video w-full overflow-hidden">
        <Image
          src={event.image || "/placeholder.svg"}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false} // Only make first few cards priority
        />
      </Link>
      <CardHeader className="flex-grow">
        <CardTitle className="text-xl font-bold line-clamp-2">{event.title}</CardTitle>
        <CardDescription className="flex items-center gap-1 text-sm text-muted-foreground">
          <CalendarIcon className="h-4 w-4" />
          <span>{formattedDate}</span>
        </CardDescription>
        <CardDescription className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPinIcon className="h-4 w-4" />
          <span>{event.location}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
      </CardContent>
      <CardFooter className="mt-4">
        <Button asChild className="w-full">
          <Link href={`/event/${event.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
