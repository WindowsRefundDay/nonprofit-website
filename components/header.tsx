"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/ui/mobile-nav"
import { cn } from "@/lib/utils"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50)
  })

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/events", label: "Events" },
    { href: "/support", label: "Support" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          { "py-4": !isScrolled, "py-2": isScrolled }
        )}
      >
        <motion.div
          className="mx-auto"
          layout
          initial={{
            width: "100%",
            borderRadius: "0px",
          }}
          animate={{
            width: isScrolled ? "max(720px, 60vw)" : "100%",
            borderRadius: isScrolled ? "9999px" : "0px",
          }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div
            className={cn(
              "relative flex items-center justify-between px-6 transition-all duration-300",
              "bg-white/80 backdrop-blur-lg",
              {
                "border-b border-gray-200": !isScrolled,
                "border border-gray-200/80 shadow-lg": isScrolled,
                "rounded-none": !isScrolled,
                "rounded-full": isScrolled,
              }
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <span className="font-bold text-white text-sm">NP</span>
              </motion.div>
              <span className="font-semibold text-gray-800 hidden sm:block">
                What Even Is This Called
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA and Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Button asChild size="sm" className="hidden sm:inline-flex rounded-full">
                <Link href="/support">Donate Now</Link>
              </Button>
              <button
                onClick={toggleMobileMenu}
                className="md:hidden p-2 -mr-2"
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Navigation */}
      <MobileNav isOpen={isMobileMenuOpen} onToggle={toggleMobileMenu} />
    </>
  )
}
