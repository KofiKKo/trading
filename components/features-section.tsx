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
    <section id="features" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-0 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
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
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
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
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80"
            >
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
