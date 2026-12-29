"use client"

import { motion } from "framer-motion"
import { ArrowRight, Zap, Shield, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24 pb-16 lg:pt-32">
      {/* Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-8"
          >
            <Zap className="h-4 w-4" />
            <span>Real-Time Trading Signals</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="text-balance block text-foreground">
              Trade Smarter with
            </span>
            <span className="text-balance block text-primary text-glow mt-2">
              CTRDs Signals
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl"
          >
            Join our elite trading community and receive premium forex signals directly to your device. 
            Maximize your profits with our proven strategies and real-time market analysis.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              asChild
              className="group relative min-w-[200px] overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <a href="https://t.me/CTRDSmgmt" target="_blank" rel="noopener noreferrer">
                <span className="relative z-10 flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  Join on Telegram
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
              <a href="#pricing">View Pricing</a>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Secure Platform</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span>24/7 Signal Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span>Instant Notifications</span>
            </div>
          </motion.div>
        </div>

        {/* Animated Trading Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 mx-auto max-w-4xl"
        >
          <div className="relative rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm box-glow">
            <div className="absolute inset-0 rounded-2xl bg-primary/5" />
            <div className="relative">
              {/* Signal Card Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-medium text-muted-foreground">EXAMPLE SIGNAL</span>
                </div>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">Sample</span>
              </div>

              {/* Trading Pair */}
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Pair</p>
                  <p className="text-2xl font-bold text-foreground">EUR/USD</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Direction</p>
                  <p className="text-2xl font-bold text-green-500">BUY</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Entry Price</p>
                  <p className="text-2xl font-bold font-mono text-foreground">1.0845</p>
                </div>
              </div>

              {/* TP/SL */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4">
                  <p className="text-xs text-green-500 mb-1">Take Profit</p>
                  <p className="text-lg font-bold font-mono text-green-500">1.0920</p>
                </div>
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4">
                  <p className="text-xs text-red-500 mb-1">Stop Loss</p>
                  <p className="text-lg font-bold font-mono text-red-500">1.0800</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
