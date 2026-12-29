"use client"

import { motion } from "framer-motion"
import { Signal, Target, Users, Bell, BarChart3, Lock } from "lucide-react"

const features = [
  {
    icon: Signal,
    title: "Premium Signals",
    description: "Receive high-quality forex signals with precise entry, take profit, and stop loss levels.",
  },
  {
    icon: Target,
    title: "85%+ Win Rate",
    description: "Our expert analysts consistently deliver signals with an industry-leading success rate.",
  },
  {
    icon: Bell,
    title: "Instant Alerts",
    description: "Get real-time notifications via Telegram, email, and push notifications the moment signals drop.",
  },
  {
    icon: BarChart3,
    title: "Market Analysis",
    description: "Daily and weekly market breakdowns to help you understand the bigger picture.",
  },
  {
    icon: Users,
    title: "VIP Community",
    description: "Join an exclusive group of serious traders sharing insights and strategies.",
  },
  {
    icon: Lock,
    title: "Risk Management",
    description: "Every signal comes with proper risk management guidelines to protect your capital.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-16 sm:py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-4"
          >
            <Signal className="h-4 w-4" />
            <span>Why Choose CTRDs</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl font-bold tracking-wide sm:text-4xl lg:text-5xl"
          >
            <span className="text-balance block text-foreground">Everything You Need to</span>
            <span className="text-balance block text-primary text-glow">Trade with Confidence</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground text-lg"
          >
            Our comprehensive trading signals service gives you the edge you need in the forex market.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative rounded-2xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80 sm:p-6"
            >
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative flex items-start gap-4 sm:flex-col sm:gap-0">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 sm:mb-4 sm:h-12 sm:w-12">
                  <feature.icon className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
                </div>
                <div className="flex flex-col gap-1 sm:gap-2">
                  <h3 className="text-base font-semibold text-foreground sm:text-lg">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
