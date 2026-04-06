"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { ChatCircleDots, Lightning, UsersThree, ArrowRight } from "@phosphor-icons/react"

const wordVariants = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
}

const iconVariants = {
  hidden: { opacity: 0, scale: 0.5, rotate: -12 },
  visible: { opacity: 1, scale: 1, rotate: 0 },
}

function InlineIcon({
  children,
  delay,
}: {
  children: React.ReactNode
  delay: number
}) {
  return (
    <motion.span
      variants={iconVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
      className="text-foreground/40 relative -top-px mx-0.5 inline-flex items-center"
    >
      {children}
    </motion.span>
  )
}

function Word({
  children,
  delay,
}: {
  children: React.ReactNode
  delay: number
}) {
  return (
    <motion.span
      variants={wordVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
      className="inline-block"
    >
      {children}
    </motion.span>
  )
}

export function Hero() {
  return (
    <section className="flex flex-col items-center px-6 pt-32 text-center">
      {/* Headline */}
      <h1 className="text-foreground max-w-2xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-tight">
        <Word delay={0.1}>The</Word>{" "}
        <Word delay={0.15}>
          <InlineIcon delay={0.35}>
            <ChatCircleDots size={36} weight="duotone" className="inline sm:h-10 sm:w-10" />
          </InlineIcon>
          feedback
        </Word>{" "}
        <Word delay={0.2}>
          <InlineIcon delay={0.45}>
            <Lightning size={36} weight="duotone" className="inline sm:h-10 sm:w-10" />
          </InlineIcon>
          engine
        </Word>{" "}
        <Word delay={0.25}>for</Word>{" "}
        <Word delay={0.3}>
          <InlineIcon delay={0.55}>
            <UsersThree size={36} weight="duotone" className="inline sm:h-10 sm:w-10" />
          </InlineIcon>
          modern
        </Word>{" "}
        <Word delay={0.35}>teams.</Word>
      </h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
        className="text-muted-foreground mt-5 max-w-md text-base leading-relaxed sm:text-lg"
      >
        Collect, triage, and act on feedback from every channel — all in one place.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.65, ease: [0.23, 1, 0.32, 1] }}
        className="mt-8 flex items-center gap-3"
      >
        {/* Primary CTA — same gradient pill style as header */}
        <Link href="/sign-up">
          <div
            className="rounded-full p-px"
            style={{
              background:
                "linear-gradient(to bottom, var(--header-cta-border-top), var(--header-cta-border-bottom))",
              boxShadow: "var(--header-cta-shadow)",
            }}
          >
            <div
              className="flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                background:
                  "linear-gradient(to bottom, var(--header-cta-bg-top), var(--header-cta-bg-bottom))",
                color: "var(--header-cta-fg)",
                boxShadow: "var(--header-cta-highlight)",
              }}
            >
              Get started
              <ArrowRight size={14} weight="bold" />
            </div>
          </div>
        </Link>

        {/* Secondary — subtle pill */}
        <Link href="#features">
          <div
            className="rounded-full p-px"
            style={{
              background:
                "linear-gradient(to bottom, var(--header-pill-border-top), var(--header-pill-border-bottom))",
            }}
          >
            <div
              className="text-foreground/70 hover:text-foreground rounded-full px-5 py-2 text-sm font-medium transition-colors"
              style={{
                background:
                  "linear-gradient(to bottom, var(--header-pill-bg-top), var(--header-pill-bg-bottom))",
              }}
            >
              Learn more
            </div>
          </div>
        </Link>
      </motion.div>
    </section>
  )
}
