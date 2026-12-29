"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Gauge, LineChart, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BROKER_URL } from "@/lib/links"

const reasons = [
  { icon: Gauge, title: "Fast execution", text: "Orders fill quickly, so entries land close to the levels we call." },
  { icon: LineChart, title: "Tight spreads", text: "Raw spread accounts keep trading costs low on the major pairs." },
  { icon: ShieldCheck, title: "Regulated broker", text: "An established, regulated broker with MT4 and MT5 support." },
]

export function BrokerSection() {
  return (
    <section id="broker" className="relative border-y border-border/50 bg-card/40 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex max-w-xl flex-col">
            <p className="mb-3 font-display text-xs font-medium tracking-[0.3em] text-accent">OUR BROKER</p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-wide text-foreground sm:text-4xl">
              The broker we trade with: <span className="text-primary">Vantage</span>
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Every CTRDS signal is taken on Vantage. Trade on the same broker and your fills, spreads and charts line
              up with ours.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild className="group bg-gold text-gold-foreground hover:bg-gold/90">
                <a href={BROKER_URL} target="_blank" rel="sponsored noopener noreferrer">
                  Open a Vantage Account
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Button>
            </div>
          </div>

          <ul className="grid flex-1 gap-4 sm:grid-cols-3 lg:max-w-xl lg:grid-cols-1">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex items-start gap-4 rounded-2xl border border-border/60 bg-background/60 p-5">
                <reason.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-display text-base font-bold tracking-wide text-foreground">{reason.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
