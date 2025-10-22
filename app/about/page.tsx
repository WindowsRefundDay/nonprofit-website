export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="section-y bg-background">
        <div className="container text-center">
          <h1 className="text-display text-balance mb-6">About Us</h1>
          <p className="text-body-large text-muted-foreground max-w-3xl mx-auto text-pretty">
            The Future Scholars Foundation began with a simple idea: students helping students. We saw the need for more
            opportunities that encourage leadership, creativity, and community impact. What started as a small group of
            motivated students grew into a nonprofit dedicated to empowering young people through education and service.
            Our story is still being written, but our goal has always been the same: to inspire future scholars to dream
            big, take action, and make a difference in the world.
          </p>
          <p className="text-body-large text-muted-foreground max-w-3xl mx-auto text-pretty mt-6">
            We believe every student has the potential to lead and create change. By providing resources, mentorship,
            and opportunities, the Future Scholars Foundation helps young people turn their ideas into action and their
            passions into impact. Together, we’re building a future shaped by today’s scholars.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section-y-soft bg-secondary/20">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-heading-1">Our Mission</h2>
            <p className="text-body-large text-muted-foreground text-pretty">
              Our mission is to raise funds that bring vital resources and opportunities to underprivileged schools. By
              supporting classrooms with the tools they need, we help students learn with confidence, explore their
              potential, and build brighter futures.
            </p>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="section-y bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-heading-1">Our Vision</h2>
            <p className="text-body-large text-muted-foreground text-pretty">
              Our vision is to build a future where every student has access to the resources, guidance, and
              opportunities they need to learn, grow, and succeed. We aim to create an environment that empowers young
              people to explore their passions, develop their talents, and become leaders who shape a better world.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
