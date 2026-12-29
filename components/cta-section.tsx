"use client"

import { motion } from "framer-motion"
import { ArrowRight, Zap, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[150px]" />

      <div className="relative mx-auto max-w-4xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-primary/30 bg-card/50 p-8 lg:p-16 text-center backdrop-blur-sm box-glow"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
            <Zap className="h-4 w-4" />
            <span>Start Today</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-6">
            <span className="text-balance block text-foreground">Ready to Elevate</span>
            <span className="text-balance block text-primary text-glow">Your Trading?</span>
          </h2>

          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground mb-10">
            Join thousands of successful traders who trust CTRDs for their daily forex signals. 
            Start your journey to consistent profits today.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="group relative min-w-[200px] overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <a href="https://t.me/CTRDSmgmt" target="_blank" rel="noopener noreferrer">
                <span className="relative z-10 flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  Message Us on Telegram
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-primary/50 blur-xl" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="min-w-[200px] border-border/50 bg-secondary/50 text-foreground hover:bg-secondary hover:border-primary/50"
            >
              <a href="#pricing">View All Plans</a>
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            7-day money-back guarantee • Cancel anytime • Instant access
          </p>
        </motion.div>
      </div>
    </section>
  )
}
