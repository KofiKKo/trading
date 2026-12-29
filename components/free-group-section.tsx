"use client"

import { motion } from "framer-motion"
import { ArrowRight, Check, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FREE_GROUP_TELEGRAM_URL } from "@/lib/links"

const perks = [
  "Free forex signals posted in the group",
  "Market updates and key levels to watch",
  "Chat with other CTRDS traders",
  "No payment, no sign-up form — just join",
]

export function FreeGroupSection() {
  return (
    <section id="free-group" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid items-center gap-10 rounded-3xl border border-gold/40 bg-card p-6 sm:p-8 lg:grid-cols-5 lg:p-12"
        >
          <div className="flex flex-col lg:col-span-3">
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm text-gold">
              <Users className="h-4 w-4" />
              100% free
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-wide text-foreground sm:text-4xl">
              Join the free CTRDS Telegram group
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Not ready to commit? Start in our free group chat, see how we call trades, and get a feel for the
              system before you reach out.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-foreground">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="leading-relaxed">{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-2xl border border-border/60 bg-background/60 p-8 text-center lg:col-span-2">
            <p className="font-display text-xs font-medium tracking-[0.3em] text-muted-foreground">TELEGRAM</p>
            <p className="font-display text-2xl font-bold tracking-wide text-gold">t.me/CTRDSFREE</p>
            <Button size="lg" asChild className="group w-full bg-gold text-gold-foreground hover:bg-gold/90">
              <a href={FREE_GROUP_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                Join Free Group
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <p className="text-xs text-muted-foreground">Opens in Telegram</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
