import { z } from "zod"
import eventsData from "@/data/events.json"

// Event schema
const EventSchema = z.object({
  slug: z.string(),
  title: z.string(),
  date: z.string(), // ISO format: YYYY-MM-DD
  time: z.string(),
  location: z.string(),
  description: z.string(),
  image: z.string(),
  status: z.enum(["published", "draft", "cancelled"]),
})

const EventsDataSchema = z.object({
  events: z.array(EventSchema),
})

export type Event = z.infer<typeof EventSchema>

/**
 * Get all events from data/events.json
 * Validates with Zod and sorts by date (newest first)
 */
export function getAllEvents(): Event[] {
  try {
    const parsed = EventsDataSchema.parse(eventsData)
    return parsed.events.sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
  } catch (error) {
    console.error("Failed to parse events.json:", error)
    return []
  }
}

/**
 * Get upcoming events (future dates only)
 * @param limit - Optional limit on number of events to return
 */
export function getUpcomingEvents(limit?: number): Event[] {
  const now = new Date()
  now.setHours(0, 0, 0, 0) // Start of today

  const upcoming = getAllEvents()
    .filter((event) => {
      const eventDate = new Date(event.date)
      eventDate.setHours(0, 0, 0, 0)
      return eventDate >= now && event.status === "published"
    })
    .sort((a, b) => {
      // Sort upcoming events oldest to newest (chronological)
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    })

  return limit ? upcoming.slice(0, limit) : upcoming
}

/**
 * Get past events (dates before today)
 */
export function getPastEvents(): Event[] {
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  return getAllEvents()
    .filter((event) => {
      const eventDate = new Date(event.date)
      eventDate.setHours(0, 0, 0, 0)
      return eventDate < now && event.status === "published"
    })
    .sort((a, b) => {
      // Sort past events newest to oldest
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
}

/**
 * Get event by slug
 */
export function getEventBySlug(slug: string): Event | undefined {
  return getAllEvents().find((event) => event.slug === slug)
}

/**
 * Format date for display
 */
export function formatEventDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

