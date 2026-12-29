import Link from "next/link"
import { Send, Users } from "lucide-react"
import { BrandMark } from "@/components/brand-mark"
import { CONTACT_TELEGRAM_URL, FREE_GROUP_TELEGRAM_URL } from "@/lib/links"

const siteLinks = [
  { label: "The System", href: "#system" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Free Group", href: "#free-group" },
  { label: "Private Chat", href: "#private" },
  { label: "Our Broker", href: "#broker" },
  { label: "FAQ", href: "#faq" },
]

const telegramLinks = [
  { label: "Message us — t.me/CTRDSmgmt", href: CONTACT_TELEGRAM_URL, icon: Send },
  { label: "Free group — t.me/CTRDSFREE", href: FREE_GROUP_TELEGRAM_URL, icon: Users },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
          <div className="col-span-2 flex flex-col gap-4">
            <BrandMark />
            <p className="max-w-sm font-display text-xs tracking-[0.2em] text-muted-foreground">
              CAPITAL TRADING RESEARCH &amp; DECISION SYSTEM
            </p>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              Research-driven forex signals delivered on Telegram.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-bold tracking-wider text-foreground">SITE</h3>
            <ul className="flex flex-col gap-3">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-bold tracking-wider text-foreground">TELEGRAM</h3>
            <ul className="flex flex-col gap-3">
              {telegramLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CTRDS. All rights reserved.
          </p>
          <p className="max-w-md text-center text-xs leading-relaxed text-muted-foreground sm:text-right">
            Trading forex involves substantial risk of loss. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  )
}
