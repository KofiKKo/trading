"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HelpCircle, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "How do I receive the trading signals?",
    answer: "You&apos;ll receive signals instantly via our private Telegram group, email notifications, and through our mobile app. Each signal includes the currency pair, entry price, take profit levels, and stop loss.",
  },
  {
    question: "What is your win rate?",
    answer: "Our signals have maintained an 85%+ win rate over the past year. We focus on quality over quantity, sending only high-probability setups that our analysts have thoroughly vetted.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel your subscription at any time with no questions asked. Your access will remain active until the end of your current billing period.",
  },
  {
    question: "Do you provide trading education?",
    answer: "Yes! Yearly subscribers get access to our trading education library, weekly webinars, and 1-on-1 coaching sessions to help improve your trading skills.",
  },
  {
    question: "What currency pairs do you cover?",
    answer: "We cover all major forex pairs (EUR/USD, GBP/USD, USD/JPY, etc.) as well as popular minor and exotic pairs. We also occasionally provide signals for gold (XAU/USD) and major indices.",
  },
  {
    question: "Is there a free trial available?",
    answer: "We offer a 7-day money-back guarantee. If you&apos;re not satisfied with our service within the first 7 days, we&apos;ll provide a full refund.",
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
    <section id="faq" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute bottom-1/4 left-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-3xl px-4 lg:px-8">
        <div className="text-center mb-16">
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
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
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
