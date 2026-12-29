"use client"

import { motion } from "framer-motion"
import { TrendingUp, Users, Target, Clock } from "lucide-react"

const stats = [
  {
    icon: Target,
    value: "85%+",
    label: "Win Rate",
    description: "Consistent accuracy",
  },
  {
    icon: Users,
    value: "2,500+",
    label: "Active Traders",
    description: "Growing community",
  },
  {
    icon: TrendingUp,
    value: "15,000+",
    label: "Signals Sent",
    description: "This year alone",
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Market Coverage",
    description: "All major pairs",
  },
]

export function StatsSection() {
  return (
    <section id="stats" className="relative py-16 sm:py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 text-center sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-4"
          >
            <TrendingUp className="h-4 w-4" />
            <span>Proven Results</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl font-bold tracking-wide sm:text-4xl lg:text-5xl"
          >
            <span className="text-balance block text-foreground">Numbers That Speak</span>
            <span className="text-balance block text-primary text-glow">For Themselves</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group relative rounded-2xl border border-border/50 bg-card/50 p-4 text-center backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80 sm:p-8"
            >
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 sm:mb-4 sm:h-14 sm:w-14">
                  <stat.icon className="h-5 w-5 text-primary sm:h-7 sm:w-7" />
                </div>
                <p className="font-display text-2xl font-black text-foreground text-glow sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm font-semibold text-foreground sm:mt-2 sm:text-lg">{stat.label}</p>
                <p className="mt-1 hidden text-sm text-muted-foreground sm:block">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
