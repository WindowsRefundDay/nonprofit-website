import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container section-y">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {/* Column 1: Organization info */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background flex-shrink-0">
                <span className="text-foreground font-semibold">FS</span>
              </div>
              <span className="font-semibold text-xl leading-tight">Future Scholars Foundation</span>
            </div>
            <p className="text-sm opacity-80 text-pretty leading-relaxed">
              Our mission is to raise funds that bring vital resources and opportunities to underprivileged schools,
              helping students learn with confidence and build brighter futures.
            </p>
          </div>

          {/* Column 2: Quick links */}
          <div className="space-y-6 pt-4">
            <h3 className="font-semibold text-xs tracking-[0.18em] uppercase text-background/70">Quick Links</h3>
            <nav className="flex flex-col gap-2.5 text-sm">
              <Link href="/" className="opacity-80 hover:opacity-100 transition-opacity">
                Home
              </Link>
              <Link href="/about" className="opacity-80 hover:opacity-100 transition-opacity">
                About Us
              </Link>
              <Link href="/events" className="opacity-80 hover:opacity-100 transition-opacity">
                Events
              </Link>
              <Link href="/support" className="opacity-80 hover:opacity-100 transition-opacity">
                Support
              </Link>
              <Link href="/contact" className="opacity-80 hover:opacity-100 transition-opacity">
                Contact
              </Link>
            </nav>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-6 pt-4">
            <h3 className="font-semibold text-xs tracking-[0.18em] uppercase text-background/70">Contact</h3>
            <div className="space-y-3 text-sm opacity-80 leading-relaxed">
              <p>
                <a href="mailto:contact.futurescholars@gmail.com" className="hover:opacity-100 transition-opacity">
                  contact.futurescholars@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:919-454-8249" className="hover:opacity-100 transition-opacity">
                  919-454-8249
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="mt-16 pt-10 border-t border-background/15">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p className="opacity-60 text-center sm:text-left">
              © 2025 Future Scholars Foundation. All rights reserved.
            </p>
            <div className="flex items-center gap-5 opacity-70">
              <Link href="/privacy" className="hover:opacity-100 transition-opacity">
                Privacy Policy
              </Link>
              <span className="opacity-30">•</span>
              <Link href="/terms" className="hover:opacity-100 transition-opacity">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}