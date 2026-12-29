"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Menu, X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BrandMark } from "@/components/brand-mark"
import { CONTACT_TELEGRAM_URL, FREE_GROUP_TELEGRAM_URL } from "@/lib/links"

const navLinks = [
  { href: "#system", label: "The System" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#free-group", label: "Free Group" },
  { href: "#private", label: "Private Chat" },
  { href: "#broker", label: "Broker" },
  { href: "#faq", label: "FAQ" },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <BrandMark />

        <div className="hidden md:flex md:items-center md:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex md:items-center md:gap-3">
          <Button asChild variant="ghost" className="text-foreground hover:bg-secondary hover:text-primary">
            <a href={FREE_GROUP_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              Free Group
            </a>
          </Button>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href={CONTACT_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Send className="h-4 w-4" />
              Contact Us
            </a>
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-muted-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
        >
          <div className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-base font-medium text-muted-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4">
              <Button asChild className="w-full bg-gold text-gold-foreground hover:bg-gold/90">
                <a href={FREE_GROUP_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Join Free Group
                </a>
              </Button>
              <Button asChild className="w-full bg-primary text-primary-foreground">
                <a href={CONTACT_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <Send className="h-4 w-4" />
                  Contact Us
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
