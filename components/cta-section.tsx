"use client"

import { motion } from "framer-motion"
import { ArrowRight, Send, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CONTACT_TELEGRAM_URL, FREE_GROUP_TELEGRAM_URL } from "@/lib/links"

export function CTASection() {
  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center rounded-3xl border border-primary/40 bg-card p-6 text-center box-glow sm:p-8 lg:p-16"
        >
          <p className="mb-4 font-display text-xs font-medium tracking-[0.3em] text-accent">GET IN TOUCH</p>
          <h2 className="text-balance font-display text-3xl font-bold tracking-wide text-foreground sm:text-4xl lg:text-5xl">
            Ready to trade with <span className="text-primary text-glow">CTRDS</span>?
          </h2>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Message us directly on Telegram and we&apos;ll walk you through getting set up — or join the free group
            first and see the system in action.
          </p>

          <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
            <Button size="lg" asChild className="group bg-primary text-primary-foreground hover:bg-primary/90">
              <a href={CONTACT_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                <Send className="h-4 w-4" />
                Message Us on Telegram
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-gold/50 bg-transparent text-gold hover:bg-gold/10 hover:text-gold"
            >
              <a href={FREE_GROUP_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                <Users className="h-4 w-4" />
                Join Free Group
              </a>
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            Contact: <span className="text-foreground">t.me/CTRDSmgmt</span> · Free group:{" "}
            <span className="text-foreground">t.me/CTRDSFREE</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
