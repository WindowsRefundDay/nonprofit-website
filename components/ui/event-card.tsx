import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { TiltCard } from "@/components/ui/tilt-card"

interface EventCardProps {
  title: string
  date: string
  time: string
  location: string
  description: string
  imageUrl: string
  slug: string
}

export function EventCard({ title, date, time, location, description, imageUrl, slug }: EventCardProps) {
  return (
    <TiltCard
      className="h-full"
      tiltStrength={0.05}
      scale={1.02}
      glare={true}
      glarePosition="top"
    >
      <motion.article 
        className="card bg-card border border-border/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg focus-within:shadow-lg transition-all duration-300 h-full flex flex-col"
        whileHover={{ y: -4 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="aspect-[3/2] bg-muted relative overflow-hidden">
          <motion.img
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="p-8 space-y-5 flex-1 flex flex-col">
          <div className="space-y-2">
            <motion.div 
              className="text-xs uppercase tracking-[0.18em] text-muted-foreground"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              {date} • {time}
            </motion.div>
            <motion.h3 
              className="text-heading-3 text-balance leading-tight"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              {title}
            </motion.h3>
            <motion.p 
              className="text-sm text-muted-foreground"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              {location}
            </motion.p>
          </div>
          <motion.p 
            className="text-body text-pretty text-muted-foreground/90 line-clamp-3 flex-1"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            {description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <Button
              asChild
              variant="outline"
              className="w-full rounded-full h-11 text-sm font-semibold"
              magnetic={true}
              ripple={true}
            >
              <Link href={`/events/${slug}`}>View Details</Link>
            </Button>
          </motion.div>
        </div>
      </motion.article>
    </TiltCard>
  )
}
