export default function PrivacyPage() {
  return (
    <div className="pt-20">
      <section className="py-24 bg-background">
        <div className="container max-w-4xl">
          <h1 className="text-display text-balance mb-8">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none space-y-8">
            <p className="text-body-large text-muted-foreground">Last updated: January 1, 2025</p>

            <div className="space-y-6">
              <h2 className="text-heading-2">Information We Collect</h2>
              <p className="text-body text-muted-foreground text-pretty">
                We collect information you provide directly to us, such as when you create an account, make a donation,
                sign up for our newsletter, or contact us for support.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-heading-2">How We Use Your Information</h2>
              <p className="text-body text-muted-foreground text-pretty">
                We use the information we collect to provide, maintain, and improve our services, process donations,
                send you updates about our programs, and respond to your inquiries.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-heading-2">Information Sharing</h2>
              <p className="text-body text-muted-foreground text-pretty">
                We do not sell, trade, or otherwise transfer your personal information to third parties without your
                consent, except as described in this policy.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-heading-2">Contact Us</h2>
              <p className="text-body text-muted-foreground text-pretty">
                If you have any questions about this Privacy Policy, please contact us at privacy@nonprofit.org.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
