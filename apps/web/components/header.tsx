"use client"

import { motion } from "motion/react"
import Image from "next/image"
import Link from "next/link"

const navLinks = [
  { label: "Product", href: "#" },
  { label: "Integrations", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Docs", href: "#" },
]

export function Header() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex w-full justify-center pt-4">
      <motion.nav
        initial={{ opacity: 0, y: -8, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Gradient border wrapper — 1px border via padding trick */}
        <div
          className="rounded-full p-px"
          style={{
            background:
              "linear-gradient(to bottom, var(--header-pill-border-top), var(--header-pill-border-bottom))",
            boxShadow: "var(--header-pill-shadow)",
          }}
        >
          {/* Inner pill with top-to-bottom body gradient */}
          <div
            className="flex items-center gap-1 rounded-full py-1.5 pr-1.5 pl-3.5"
            style={{
              background:
                "linear-gradient(to bottom, var(--header-pill-bg-top), var(--header-pill-bg-bottom))",
            }}
          >
            {/* Logo */}
            <Link href="/" className="mr-1.5 flex shrink-0 items-center">
              <Image
                src="/median.svg"
                alt="Median"
                width={18}
                height={18}
                className="block dark:hidden"
              />
              <Image
                src="/median-white.svg"
                alt="Median"
                width={18}
                height={18}
                className="hidden dark:block"
              />
            </Link>

            {/* Separator */}
            <div className="bg-foreground/10 mx-1 h-4 w-px" />

            {/* Nav links */}
            <div className="flex items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-foreground/60 hover:text-foreground/90 px-2.5 py-1 text-[13px] font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Separator */}
            <div className="bg-foreground/10 mx-1 h-4 w-px" />

            {/* CTA button with same gradient depth effects */}
            <Link href="/sign-up" className="shrink-0">
              <div
                className="rounded-full p-px"
                style={{
                  background:
                    "linear-gradient(to bottom, var(--header-cta-border-top), var(--header-cta-border-bottom))",
                  boxShadow: "var(--header-cta-shadow)",
                }}
              >
                <div
                  className="rounded-full px-3.5 py-1 text-[13px] font-medium transition-opacity hover:opacity-90"
                  style={{
                    background:
                      "linear-gradient(to bottom, var(--header-cta-bg-top), var(--header-cta-bg-bottom))",
                    color: "var(--header-cta-fg)",
                    boxShadow: "var(--header-cta-highlight)",
                  }}
                >
                  Get started
                </div>
              </div>
            </Link>
          </div>
        </div>
      </motion.nav>
    </header>
  )
}
