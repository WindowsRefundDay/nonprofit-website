import { EventCard } from "@/components/ui/event-card"
import { getUpcomingEvents, getPastEvents, formatEventDate } from "@/lib/events"

export default function EventsPage() {
  const upcomingEvents = getUpcomingEvents()
  const pastEvents = getPastEvents()

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="section-y bg-background">
        <div className="container text-center">
          <h1 className="text-display text-balance mb-6">Community Events</h1>
          <p className="text-body-large text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join us at our upcoming events and be part of building a stronger, more connected community.
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-y-soft bg-secondary/20">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-heading-1 text-balance mb-6">Upcoming Events</h2>
            <p className="text-body-large text-muted-foreground text-pretty">
              Mark your calendar and join us for these exciting upcoming opportunities to get involved.
            </p>
          </div>

          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => (
                <div key={event.slug} id={event.slug}>
                  <EventCard
                    title={event.title}
                    date={formatEventDate(event.date)}
                    time={event.time}
                    location={event.location}
                    description={event.description}
                    imageUrl={event.image}
                    slug={event.slug}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No upcoming events at this time. Check back soon!</p>
          )}
        </div>
      </section>

      {/* Past Events Archive */}
      {pastEvents.length > 0 && (
        <section className="section-y bg-background">
          <div className="container">
            <div className="mb-16">
              <h2 className="text-heading-1 text-balance mb-6">Recent Events</h2>
              <p className="text-body-large text-muted-foreground text-pretty">
                Take a look at some of our recent successful community events and their impact.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pastEvents.map((event) => (
                <div key={event.slug} className="bg-card border border-border rounded-lg overflow-hidden opacity-75">
                  <div className="aspect-video bg-muted relative overflow-hidden">
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-muted-foreground text-background px-3 py-1 rounded-full text-sm font-medium">
                      Past Event
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground font-medium">
                        {formatEventDate(event.date)} • {event.time}
                      </div>
                      <h3 className="text-heading-3 text-balance">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">{event.location}</p>
                    </div>
                    <p className="text-body text-pretty">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-y bg-foreground text-background">
        <div className="container text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-heading-1 text-balance">Want to stay informed about our events?</h2>
            <p className="text-body-large opacity-80 text-pretty">
              Subscribe to our newsletter to receive updates about upcoming events, volunteer opportunities, and
              community news.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="form-input bg-background/10 border-background/20 text-background placeholder:text-background/60 flex-1"
                required
              />
              <button
                type="submit"
                className="bg-background text-foreground px-6 py-3 rounded-md font-medium hover:bg-background/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
