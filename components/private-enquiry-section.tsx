"use client"

import { useState, type FormEvent } from "react"
import { motion } from "framer-motion"
import { Check, Copy, Lock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CONTACT_TELEGRAM_URL } from "@/lib/links"

const experienceLevels = ["Beginner", "Intermediate", "Experienced"]

const inputClass =
  "w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"

export function PrivateEnquirySection() {
  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [experience, setExperience] = useState(experienceLevels[0])
  const [note, setNote] = useState("")
  const [copied, setCopied] = useState(false)

  const enquiry = [
    "Hi CTRDS, I'd like to enquire about joining the private chat.",
    `Name: ${name.trim() || "-"}`,
    `Telegram: ${username.trim() ? `@${username.trim().replace(/^@/, "")}` : "-"}`,
    `Experience: ${experience}`,
    note.trim() ? `Message: ${note.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      await navigator.clipboard.writeText(enquiry)
      setCopied(true)
    } catch {
      setCopied(false)
    }
    window.open(CONTACT_TELEGRAM_URL, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="private" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 rounded-3xl border border-primary/40 bg-card p-5 sm:p-8 lg:grid-cols-2 lg:p-12"
        >
          <div className="flex flex-col">
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <Lock className="h-4 w-4" />
              Limited spots
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-wide text-foreground sm:text-4xl">
              Enquire about the private chat
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              The private CTRDS chat is where our full set of signals and trade breakdowns go. Tell us a little about
              yourself and we&apos;ll get back to you on Telegram.
            </p>
            <ol className="mt-8 flex flex-col gap-4">
              {[
                "Fill in your details",
                "Your enquiry is copied and Telegram opens",
                "Paste it into the chat and send — we reply personally",
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/50 font-display text-sm text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed text-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-background/40 p-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="enquiry-name" className="text-sm font-medium text-foreground">
                Name
              </label>
              <input
                id="enquiry-name"
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                placeholder="Your name"
                autoComplete="name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="enquiry-username" className="text-sm font-medium text-foreground">
                Telegram username
              </label>
              <input
                id="enquiry-username"
                required
                maxLength={33}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={inputClass}
                placeholder="@username"
              />
            </div>
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-medium text-foreground">Trading experience</legend>
              <div className="flex flex-wrap gap-2">
                {experienceLevels.map((level) => (
                  <label
                    key={level}
                    className={`cursor-pointer rounded-lg border px-4 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/40 ${
                      experience === level
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="experience"
                      value={level}
                      checked={experience === level}
                      onChange={() => setExperience(level)}
                      className="sr-only"
                    />
                    {level}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="flex flex-col gap-2">
              <label htmlFor="enquiry-note" className="text-sm font-medium text-foreground">
                Anything else? <span className="text-muted-foreground">(optional)</span>
              </label>
              <textarea
                id="enquiry-note"
                rows={3}
                maxLength={400}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className={`${inputClass} resize-none`}
                placeholder="Pairs you trade, goals, questions..."
              />
            </div>
            <Button type="submit" size="lg" className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Send className="h-4 w-4" />
              Send Enquiry on Telegram
            </Button>
            <p role="status" className="flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-accent" />
                  Enquiry copied — paste it into the Telegram chat
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  We&apos;ll copy your enquiry for you to paste
                </>
              )}
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
