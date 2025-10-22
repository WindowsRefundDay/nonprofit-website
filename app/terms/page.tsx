export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="py-24 bg-background">
        <div className="container max-w-4xl">
          <h1 className="text-display text-balance mb-8">Terms & Conditions</h1>
          <div className="prose prose-lg max-w-none space-y-8">
            <p className="text-body-large text-muted-foreground">Last updated: January 1, 2025</p>

            <div className="space-y-6">
              <h2 className="text-heading-2">Acceptance of Terms</h2>
              <p className="text-body text-muted-foreground text-pretty">
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this
                agreement.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-heading-2">Use License</h2>
              <p className="text-body text-muted-foreground text-pretty">
                Permission is granted to temporarily download one copy of the materials on our website for personal,
                non-commercial transitory viewing only.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-heading-2">Disclaimer</h2>
              <p className="text-body text-muted-foreground text-pretty">
                The materials on our website are provided on an &lsquo;as is&rsquo; basis. We make no warranties, expressed or
                implied, and hereby disclaim all other warranties.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-heading-2">Contact Information</h2>
              <p className="text-body text-muted-foreground text-pretty">
                If you have any questions about these Terms & Conditions, please contact us at legal@nonprofit.org.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
