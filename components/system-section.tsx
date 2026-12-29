"use client"

import { motion } from "framer-motion"

const pillars = [
  {
    letter: "C",
    word: "Capital",
    description: "Your capital comes first. Every setup is sized and placed to protect your account before chasing profit.",
  },
  {
    letter: "T",
    word: "Trading",
    description: "Focused on the major forex pairs and gold, trading the sessions where liquidity and movement are strongest.",
  },
  {
    letter: "R",
    word: "Research",
    description: "Price action, key levels and market structure are studied before a single signal is sent to the group.",
  },
  {
    letter: "D",
    word: "Decision",
    description: "Research is turned into one clear call: pair, direction, entry, take profit and stop loss. No guesswork.",
  },
  {
    letter: "S",
    word: "System",
    description: "A repeatable process you can follow every day, with guidance for beginners on how to act on each signal.",
  },
]

export function SystemSection() {
  return (
    <section id="system" className="relative border-y border-border/50 bg-card/40 py-16 sm:py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-16">
          <p className="mb-4 font-display text-xs font-medium tracking-[0.3em] text-accent">WHAT CTRDS STANDS FOR</p>
          <h2 className="text-balance font-display text-3xl font-bold tracking-wide text-foreground sm:text-4xl lg:text-5xl">
            One system. <span className="text-primary text-glow">Five letters.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Capital Trading Research &amp; Decision System — the name is the method behind every signal we send.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {pillars.map((pillar, index) => (
            <motion.li
              key={pillar.letter}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-background/60 p-4 transition-colors hover:border-primary/60 sm:flex-col sm:gap-0 sm:p-6"
            >
              <span
                className="w-10 shrink-0 text-center font-display text-5xl font-black leading-none text-primary text-glow transition-colors group-hover:text-accent sm:w-auto sm:text-6xl"
                aria-hidden="true"
              >
                {pillar.letter}
              </span>
              <div className="flex flex-col">
                <h3 className="font-display text-base font-bold tracking-wider text-foreground sm:mt-4 sm:text-lg">
                  {pillar.word.toUpperCase()}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:mt-2">{pillar.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
