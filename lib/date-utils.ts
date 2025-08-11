import { parseISO, isToday, isThisWeek, isThisMonth } from "date-fns"

export function isEventToday(eventDate: string): boolean {
  return isToday(parseISO(eventDate))
}

export function isEventThisWeek(eventDate: string): boolean {
  return isThisWeek(parseISO(eventDate), { weekStartsOn: 1 }) // Monday as start of week
}

export function isEventThisMonth(eventDate: string): boolean {
  return isThisMonth(parseISO(eventDate))
}
