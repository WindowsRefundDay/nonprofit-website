"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface MobileNavProps {
  isOpen: boolean
  onToggle: () => void
}

export function MobileNav({ isOpen, onToggle }: MobileNavProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden" onClick={onToggle} />}

      {/* Mobile menu */}
      <div
        className={`
        fixed top-0 right-0 h-full w-80 bg-background/98 backdrop-blur-lg z-50 transform transition-transform duration-250 ease-[cubic-bezier(0.25,0.1,0.25,1)] md:hidden
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <span className="font-semibold text-lg">Menu</span>
            <button
              onClick={onToggle}
              className="p-2 hover:bg-secondary rounded-md transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-6 py-8">
            <ul className="space-y-6">
              <li>
                <Link
                  href="/"
                  className="block text-lg font-medium hover:text-primary transition-colors"
                  onClick={onToggle}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="block text-lg font-medium hover:text-primary transition-colors"
                  onClick={onToggle}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="block text-lg font-medium hover:text-primary transition-colors"
                  onClick={onToggle}
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="block text-lg font-medium hover:text-primary transition-colors"
                  onClick={onToggle}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* CTA Button */}
          <div className="p-6 border-t border-border">
            <Button className="w-full btn-primary" onClick={onToggle}>
              Donate Now
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
