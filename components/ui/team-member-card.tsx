import { motion } from "framer-motion"
import { FlipCard } from "@/components/ui/tilt-card"

interface TeamMemberCardProps {
  name: string
  title: string
  bio: string
  imageUrl: string
  isPreview?: boolean
  socialLinks?: Array<{ platform: string; url: string; icon: React.ReactNode }>
}

export function TeamMemberCard({ 
  name, 
  title, 
  bio, 
  imageUrl, 
  isPreview = false,
  socialLinks = []
}: TeamMemberCardProps) {
  const frontContent = (
    <div className="h-full flex flex-col">
      <div className="bg-muted relative overflow-hidden flex-1" style={{ aspectRatio: "4 / 5" }}>
        <motion.img
          src={imageUrl || "/placeholder.svg"}
          alt={name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <div className="p-8 space-y-4">
        <div className="space-y-1">
          <motion.h3 
            className="text-heading-3 leading-tight"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            {name}
          </motion.h3>
          <motion.p 
            className="text-sm text-primary font-semibold tracking-[0.08em] uppercase"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            {title}
          </motion.p>
        </div>
        <motion.p 
          className={`text-body text-muted-foreground/90 text-pretty ${isPreview ? "line-clamp-3" : ""}`}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          {bio}
        </motion.p>
      </div>
    </div>
  )

  const backContent = (
    <div className="h-full bg-gradient-to-br from-primary/5 to-secondary/5 p-8 flex flex-col justify-center items-center text-center space-y-6">
      <motion.div
        className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={name}
          className="w-full h-full object-cover"
        />
      </motion.div>
      
      <motion.div
        className="space-y-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <h3 className="text-heading-3 leading-tight">{name}</h3>
        <p className="text-sm text-primary font-semibold tracking-[0.08em] uppercase">{title}</p>
      </motion.div>

      <motion.p 
        className="text-body text-muted-foreground/90 text-pretty"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        {bio}
      </motion.p>

      {socialLinks.length > 0 && (
        <motion.div
          className="flex space-x-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.platform}
              href={link.url}
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
            >
              {link.icon}
            </motion.a>
          ))}
        </motion.div>
      )}
    </div>
  )

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <FlipCard
        className="card bg-card border border-border/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full"
        backContent={backContent}
        flipDuration={0.6}
      >
        {frontContent}
      </FlipCard>
    </motion.div>
  )
}
