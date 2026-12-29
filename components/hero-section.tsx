"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Send, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CONTACT_TELEGRAM_URL, FREE_GROUP_TELEGRAM_URL } from "@/lib/links"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 lg:gap-12 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent"
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            Live signals on Telegram
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <span className="font-display text-7xl font-black tracking-wider text-foreground text-glow sm:text-8xl lg:text-9xl">
              CTRDS
            </span>
            <span className="mt-4 font-display text-xl font-bold tracking-[0.45em] text-accent sm:text-2xl">
              FOREX SIGNALS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 font-display text-xs font-medium tracking-[0.2em] text-muted-foreground sm:text-sm"
          >
            CAPITAL TRADING RESEARCH &amp; DECISION SYSTEM
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed sm:text-lg text-muted-foreground"
          >
            Every signal starts as research and ends as a clear decision: pair, direction, entry, take profit and
            stop loss — delivered straight to your phone.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:gap-4"
          >
            <Button size="lg" asChild className="group bg-gold text-gold-foreground hover:bg-gold/90">
              <a href={FREE_GROUP_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                <Users className="h-4 w-4" />
                Join the Free Group
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-primary/50 bg-transparent text-primary hover:bg-primary/10 hover:text-primary"
            >
              <a href={CONTACT_TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                <Send className="h-4 w-4" />
                Message Us
              </a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-60 sm:max-w-sm md:max-w-md lg:max-w-lg"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/ctrds-emblem.png"
              alt="CTRDS emblem: rising candlesticks and an upward arrow inside a glowing hexagon"
              width={800}
              height={800}
              priority
              className="h-auto w-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
