import { TeamMemberCard } from "@/components/ui/team-member-card"
import { getAllTeamMembers } from "@/lib/team"

export default function TeamPage() {
  const teamMembers = getAllTeamMembers()

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="section-y bg-background">
        <div className="container text-center">
          <h1 className="text-display text-balance mb-6">Our Team</h1>
          <p className="text-body-large text-muted-foreground max-w-2xl mx-auto text-pretty">
            Meet the dedicated professionals who work tirelessly to serve our community and advance our mission every
            day.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-y-soft bg-secondary/20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMemberCard 
                key={index} 
                name={member.name}
                title={member.title}
                bio={member.bio}
                imageUrl={member.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="section-y bg-background">
        <div className="container text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-heading-1 text-balance">Join Our Mission</h2>
            <p className="text-body-large text-muted-foreground text-pretty">
              We&rsquo;re always looking for passionate individuals who want to make a difference in our community. Explore
              opportunities to join our team or volunteer with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">View Open Positions</button>
              <button className="btn-secondary">Volunteer With Us</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
