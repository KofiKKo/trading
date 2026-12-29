"use client"

import { motion } from "framer-motion"
import { UserPlus, Wallet, Bell, MessageCircle } from "lucide-react"
import { CONTACT_TELEGRAM_URL } from "@/lib/links"

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Get Your Broker",
    description:
      "A trusted broker will be provided to you. We only work with reputable, regulated brokers to ensure your funds are safe.",
  },
  {
    number: "02",
    icon: Wallet,
    title: "Make Your Deposit",
    description:
      "Deposit however much you would like to start with. There's no minimum requirement — start with what you're comfortable with.",
  },
  {
    number: "03",
    icon: Bell,
    title: "Watch for Signals",
    description:
      "Keep a look out for the signals sent to the group. You'll receive clear entry points, take profit levels, and stop losses.",
  },
  {
    number: "04",
    icon: MessageCircle,
    title: "We Guide You",
    description:
      "If you are new to this, don't worry — everything will be explained to you. Our team is here to help you every step of the way.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative overflow-hidden py-16 sm:py-24">
      
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-center sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full border border-primary/20">
            Simple Process
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-wide text-foreground mb-4">
            <span className="text-balance">How It Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Getting started is easy. Follow these simple steps and start receiving profitable trading signals today.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent hidden lg:block" />
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="relative p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 h-full">
                  {/* Step number */}
                  <div className="absolute -top-4 left-6">
                    <span className="inline-flex items-center justify-center w-8 h-8 text-sm font-bold text-primary bg-background border border-primary/50 rounded-full">
                      {step.number}
                    </span>
                  </div>
                  
                  {/* Icon */}
                  <div className="mt-2 flex items-start gap-4 lg:mt-4 lg:flex-col">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20 lg:h-14 lg:w-14">
                      <step.icon className="h-6 w-6 text-primary lg:h-7 lg:w-7" />
                    </div>

                    <div className="flex flex-col gap-1 lg:gap-2">
                      <h3 className="text-lg font-semibold text-foreground lg:text-xl">{step.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-10 text-center sm:mt-16"
        >
          <p className="text-muted-foreground mb-4">
            Ready to start your trading journey?
          </p>
          <a
            href={CONTACT_TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-colors duration-300"
          >
            Message CTRDS on Telegram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
