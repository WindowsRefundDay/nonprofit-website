import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SupportPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="section-y bg-background">
        <div className="container text-center">
          <h1 className="text-display text-balance mb-6">Support Our Mission</h1>
          <p className="text-body-large text-muted-foreground max-w-2xl mx-auto text-pretty">
            Your support helps us continue our vital work in the community. Every contribution, no matter the size,
            makes a meaningful difference in the lives of those we serve.
          </p>
        </div>
      </section>

      {/* Ways to Give Section */}
      <section className="section-y-soft bg-secondary/20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-heading-1 text-balance mb-6">Ways to Give</h2>
            <p className="text-body-large text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choose the giving method that works best for you. All donations are tax-deductible and go directly to
              supporting our community programs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Online Donations */}
            <div className="bg-card border border-border rounded-lg p-8 space-y-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-heading-3">Online Donation</h3>
              <p className="text-body text-muted-foreground text-pretty">
                Make a secure online donation using your credit card or PayPal. Set up one-time or recurring monthly
                donations to provide ongoing support.
              </p>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button className="btn-secondary">$25</Button>
                  <Button className="btn-secondary">$50</Button>
                  <Button className="btn-secondary">$100</Button>
                  <Button className="btn-secondary">$250</Button>
                </div>
                <Button asChild className="w-full btn-primary">
                  <Link href="https://www.gofundme.com/f/support-education-for-wake-chatham-durham-students?attribution_id=sl:ef8a4a97-628e-4f3e-8317-9d85eac291f8&lang=en_US&ts=1758485134&utm_campaign=man_sharesheet_dash&utm_content=amp13_t1-amp17_tc&utm_medium=customer&utm_source=copy_link" target="_blank" rel="noopener noreferrer">
                    Donate on GoFundMe
                  </Link>
                </Button>
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-card border border-border rounded-lg p-8 space-y-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                  />
                </svg>
              </div>
              <h3 className="text-heading-3">Quick QR Donation</h3>
              <p className="text-body text-muted-foreground text-pretty">
                Scan the QR code below with your smartphone to make a quick and easy donation using your mobile payment
                app.
              </p>
              <div className="mx-auto space-y-3">
                <a
                  href="https://www.gofundme.com/f/support-education-for-wake-chatham-durham-students?attribution_id=sl:ef8a4a97-628e-4f3e-8317-9d85eac291f8&lang=en_US&ts=1758485134&utm_campaign=man_sharesheet_dash&utm_content=amp13_t1-amp17_tc&utm_medium=customer&utm_source=copy_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <img
                    src="https://placehold.co/150x150/000000/FFFFFF?text=GoFundMe+QR"
                    alt="Donate via GoFundMe QR"
                    className="w-36 h-36 rounded-md mx-auto"
                  />
                </a>
                <p className="text-sm text-muted-foreground">Scan to donate instantly</p>
                <Button asChild variant="outline">
                  <Link href="https://www.gofundme.com/f/support-education-for-wake-chatham-durham-students?attribution_id=sl:ef8a4a97-628e-4f3e-8317-9d85eac291f8&lang=en_US&ts=1758485134&utm_campaign=man_sharesheet_dash&utm_content=amp13_t1-amp17_tc&utm_medium=customer&utm_source=copy_link" target="_blank" rel="noopener noreferrer">
                    Open GoFundMe
                  </Link>
                </Button>
              </div>
            </div>

            {/* Other Methods */}
            <div className="bg-card border border-border rounded-lg p-8 space-y-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-heading-3">Other Ways to Give</h3>
              <div className="space-y-4 text-body text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground">By Phone</p>
                  <p className="text-pretty">
                    Call us at (555) 123-4567 to make a donation over the phone with our friendly staff.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-foreground">By Mail</p>
                  <p className="text-pretty">
                    Send checks payable to &ldquo;NonProfit Foundation&rdquo; to:
                    <br />
                    123 Community Street
                    <br />
                    City, State 12345
                  </p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Planned Giving</p>
                  <p className="text-pretty">
                    Contact us to learn about legacy giving options and how to include us in your estate planning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="section-y bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-heading-1 text-balance mb-6">Get Involved</h2>
            <p className="text-body-large text-muted-foreground max-w-2xl mx-auto text-pretty">
              There are many ways to support our mission beyond financial contributions. Your time and skills are
              equally valuable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-heading-3">Volunteer</h3>
              <p className="text-body text-muted-foreground text-pretty">
                Join our team of dedicated volunteers and contribute your time and skills to directly impact our
                community programs.
              </p>
              <Button variant="outline">Learn More</Button>
            </div>

            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                  />
                </svg>
              </div>
              <h3 className="text-heading-3">Spread the Word</h3>
              <p className="text-body text-muted-foreground text-pretty">
                Help us reach more people by sharing our mission with your friends, family, and social networks.
              </p>
              <Button variant="outline">Share Our Story</Button>
            </div>

            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6"
                  />
                </svg>
              </div>
              <h3 className="text-heading-3">Corporate Partnership</h3>
              <p className="text-body text-muted-foreground text-pretty">
                Partner with us through corporate sponsorships, employee volunteer programs, or in-kind donations.
              </p>
              <Button variant="outline">Partner With Us</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statement */}
      <section className="section-y bg-foreground text-background">
        <div className="container text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-heading-1 text-balance">Your Support Creates Real Impact</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8">
              <div className="space-y-2">
                <div className="text-4xl font-bold">$50</div>
                <div className="text-sm opacity-80">Provides a week of meals for a family</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold">$100</div>
                <div className="text-sm opacity-80">Funds educational supplies for 10 children</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold">$250</div>
                <div className="text-sm opacity-80">Supports a family through crisis assistance</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
