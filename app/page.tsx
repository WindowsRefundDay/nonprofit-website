import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EventCard } from "@/components/ui/event-card"
import { getUpcomingEvents, formatEventDate } from "@/lib/events"
import { AnimatedText, TypewriterText } from "@/components/ui/animated-text"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { ScrollReveal, ParallaxScroll } from "@/components/ui/scroll-reveal"
import { MagneticHover, MagneticButton } from "@/components/ui/magnetic-hover"

export default function HomePage() {
  const upcomingEvents = getUpcomingEvents(3)

  return (
    <div>
      {/* Hero Section - Clean Black & White Design */}
      <section className="relative min-h-screen flex items-center bg-background">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-12 pt-24">
          {/* Left Side - Animated Text */}
          <div className="space-y-8">
            {/* Main Headline */}
            <AnimatedText
              animation="fadeUp"
              delay={0.2}
              className="text-display text-balance"
            >
              Building stronger communities through compassion and action
            </AnimatedText>

            {/* Subtitle */}
            <AnimatedText
              animation="fadeUp"
              delay={0.4}
              className="text-body-large text-muted-foreground max-w-lg leading-relaxed"
            >
              We believe in the power of collective action to create lasting positive change. 
              Join us in making a difference in the lives of those who need it most.
            </AnimatedText>

            {/* CTA Buttons */}
            <AnimatedText
              animation="fadeUp"
              delay={0.6}
              className="flex flex-col sm:flex-row gap-4"
            >
              <MagneticButton
                size="lg"
                magnetic={true}
                ripple={true}
              >
                Get Involved
              </MagneticButton>
              <MagneticButton
                size="lg"
                variant="outline"
                magnetic={true}
                ripple={true}
                className="opacity-0 hover:opacity-100 transition-opacity duration-300"
              >
                Learn Our Story
              </MagneticButton>
            </AnimatedText>
          </div>

          {/* Right Side - Hero Image */}
          <div className="relative">
            <AnimatedText
              animation="scaleIn"
              delay={0.3}
              className="relative"
            >
              <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="/diverse-community-volunteers-working-together.jpg"
                  alt="Community volunteers working together"
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedText>
          </div>
        </div>
      </section>

      {/* Mission/Values Section */}
      <AnimatedSection className="section-y bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <ScrollReveal direction="up" distance={30}>
              <h2 className="text-heading-1 text-balance mb-6">Our Core Values</h2>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={0.2}>
              <p className="text-body-large text-muted-foreground max-w-2xl mx-auto text-pretty">
                These principles guide everything we do and shape our approach to creating meaningful change.
              </p>
            </ScrollReveal>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-12" staggerDelay={0.2}>
            <StaggerItem animation="fadeUp">
              <MagneticHover className="text-center space-y-6 group cursor-pointer">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors duration-300">
                  <svg className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-heading-3 group-hover:text-primary transition-colors duration-300">Compassion</h3>
                <p className="text-body text-muted-foreground text-pretty group-hover:text-foreground transition-colors duration-300">
                  We approach every situation with empathy and understanding, recognizing the dignity and worth of every
                  individual we serve.
                </p>
              </MagneticHover>
            </StaggerItem>

            <StaggerItem animation="fadeUp">
              <MagneticHover className="text-center space-y-6 group cursor-pointer">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors duration-300">
                  <svg className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-heading-3 group-hover:text-primary transition-colors duration-300">Community</h3>
                <p className="text-body text-muted-foreground text-pretty group-hover:text-foreground transition-colors duration-300">
                  We believe in the strength that comes from working together, building connections that create lasting
                  positive impact.
                </p>
              </MagneticHover>
            </StaggerItem>

            <StaggerItem animation="fadeUp">
              <MagneticHover className="text-center space-y-6 group cursor-pointer">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors duration-300">
                  <svg className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-heading-3 group-hover:text-primary transition-colors duration-300">Action</h3>
                <p className="text-body text-muted-foreground text-pretty group-hover:text-foreground transition-colors duration-300">
                  We turn compassion into concrete action, implementing solutions that address real needs and create
                  measurable change.
                </p>
              </MagneticHover>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </AnimatedSection>

      {/* Upcoming Events Section */}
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

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
            {upcomingEvents.map((event, index) => (
              <StaggerItem key={event.slug} animation="fadeUp">
                <EventCard 
                  title={event.title}
                  date={formatEventDate(event.date)}
                  time={event.time}
                  location={event.location}
                  description={event.description}
                  imageUrl={event.image}
                  slug={event.slug}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      {/* Impact Statement Section */}
      <AnimatedSection className="section-y bg-secondary/20">
        <div className="container text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <ScrollReveal direction="up" distance={40}>
              <blockquote className="text-heading-1 text-balance text-foreground">
                &ldquo;In the past year, we&rsquo;ve directly impacted over{" "}
                <AnimatedCounter 
                  end={5000} 
                  suffix="+" 
                  className="text-primary"
                  duration={2.5}
                  delay={0.5}
                />{" "}
                lives through our community programs, proving that
                together we can create meaningful change.&rdquo;
              </blockquote>
            </ScrollReveal>
            
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8" staggerDelay={0.2}>
              <StaggerItem animation="scaleIn">
                <div className="space-y-2 group">
                  <div className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    <AnimatedCounter 
                      end={5000} 
                      suffix="+" 
                      duration={2}
                      delay={1}
                    />
                  </div>
                  <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Lives Impacted</div>
                </div>
              </StaggerItem>
              
              <StaggerItem animation="scaleIn">
                <div className="space-y-2 group">
                  <div className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    <AnimatedCounter 
                      end={50} 
                      suffix="+" 
                      duration={2}
                      delay={1.2}
                    />
                  </div>
                  <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Community Partners</div>
                </div>
              </StaggerItem>
              
              <StaggerItem animation="scaleIn">
                <div className="space-y-2 group">
                  <div className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    <AnimatedCounter 
                      end={2} 
                      prefix="$" 
                      suffix="M+" 
                      duration={2}
                      delay={1.4}
                    />
                  </div>
                  <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Funds Raised</div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </AnimatedSection>

      {/* Final CTA Section */}
      <AnimatedSection className="section-y bg-secondary/10">
        <div className="container text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <ScrollReveal direction="up" distance={30}>
              <h2 className="text-heading-1 text-balance text-foreground">Ready to make a difference?</h2>
            </ScrollReveal>
            
            <ScrollReveal direction="up" distance={30} delay={0.2}>
              <p className="text-body-large text-muted-foreground text-pretty">
                Your support helps us continue our mission of building stronger, more compassionate communities. Every
                contribution makes a real impact.
              </p>
            </ScrollReveal>
            
            <ScrollReveal direction="up" distance={30} delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <MagneticButton 
                  size="lg" 
                  magnetic={true}
                  ripple={true}
                >
                  Support Our Mission
                </MagneticButton>
                <MagneticButton 
                  size="lg" 
                  variant="outline"
                  magnetic={true}
                  ripple={true}
                >
                  Learn More
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
