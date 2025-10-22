"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { EventCard } from "@/components/ui/event-card"
import { getUpcomingEvents, formatEventDate } from "@/lib/events"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { MagneticButton } from "@/components/ui/magnetic-hover"

const EventsSection = () => {
  const upcomingEvents = getUpcomingEvents(3)

  return (
    <AnimatedSection className="section-y bg-secondary/30">
      <div className="container">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
          <ScrollReveal direction="left" distance={30}>
            <div>
              <h2 className="text-heading-1 text-balance mb-4">Upcoming Events</h2>
              <p className="text-body-large text-muted-foreground text-pretty">
                Join us at our upcoming events and be part of the change.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" distance={30} delay={0.2}>
            <MagneticButton asChild variant="outline" className="mt-6 sm:mt-0" magnetic={true} ripple={true}>
              <Link href="/events">View All Events</Link>
            </MagneticButton>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <EventCard
                title={event.title}
                date={formatEventDate(event.date)}
                time={event.time}
                location={event.location}
                description={event.description}
                imageUrl={event.image}
                slug={event.slug}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default EventsSection;
