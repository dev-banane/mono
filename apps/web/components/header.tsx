"use client"

import { motion } from "motion/react"
import Image from "next/image"

export function Header() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex w-full justify-center pt-4">
      <motion.div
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
            className="flex items-center rounded-full px-3.5 py-2"
            style={{
              background:
                "linear-gradient(to bottom, var(--header-pill-bg-top), var(--header-pill-bg-bottom))",
            }}
          >
            {/* Dark logo for light theme */}
            <Image
              src="/median.svg"
              alt="Median"
              width={18}
              height={18}
              className="block dark:hidden"
            />
            {/* White logo for dark theme */}
            <Image
              src="/median-white.svg"
              alt="Median"
              width={18}
              height={18}
              className="hidden dark:block"
            />
          </div>
        </div>
      </motion.div>
    </header>
  )
}
