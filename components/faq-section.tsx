"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HelpCircle, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "How do I receive the trading signals?",
    answer: "Signals are posted straight to Telegram. Each one includes the currency pair, direction, entry price, take profit levels, and stop loss.",
  },
  {
    question: "What does CTRDS stand for?",
    answer: "Capital Trading Research & Decision System. Every signal goes through the same process: protect capital, research the market, then make one clear trading decision.",
  },
  {
    question: "Is there a free group?",
    answer: "Yes. Join our free Telegram group at t.me/CTRDSFREE to see free signals and market updates before you reach out to us.",
  },
  {
    question: "How do I contact you?",
    answer: "Message us directly on Telegram at t.me/CTRDSmgmt. We'll answer your questions and walk you through getting set up.",
  },
  {
    question: "What is your win rate?",
    answer: "Our signals have maintained an 85%+ win rate over the past year. We focus on quality over quantity, sending only high-probability setups that have been thoroughly researched.",
  },
  {
    question: "I'm a beginner. Can I still join?",
    answer: "Absolutely. If you're new to trading, everything will be explained to you, from setting up your broker to placing your first trade.",
  },
  {
    question: "What currency pairs do you cover?",
    answer: "We cover all major forex pairs (EUR/USD, GBP/USD, USD/JPY, etc.) as well as popular minor and exotic pairs. We also occasionally provide signals for gold (XAU/USD) and major indices.",
  },
]

function FAQItem({ question, answer, isOpen, onToggle }: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-b border-border/50">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-foreground pr-4">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-primary transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-muted-foreground leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-16 sm:py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative mx-auto max-w-3xl px-4 lg:px-8">
        <div className="mb-10 text-center sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-4"
          >
            <HelpCircle className="h-4 w-4" />
            <span>FAQ</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl font-bold tracking-wide sm:text-4xl lg:text-5xl"
          >
            <span className="text-balance block text-foreground">Frequently Asked</span>
            <span className="text-balance block text-primary text-glow">Questions</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl border border-border/50 bg-card/50 p-6 lg:p-8 backdrop-blur-sm"
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
