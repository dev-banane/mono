"use client"

import { motion } from "motion/react"
import {
  House,
  MagnifyingGlass,
  PenNib,
  Gear,
  Plugs,
  ClockCounterClockwise,
  CreditCard,
  SpinnerGap,
  Circle,
  SealCheck,
  Archive,
  Rocket,
  WarningCircle,
  CellSignalFull,
  CellSignalMedium,
  CellSignalLow,
} from "@phosphor-icons/react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  LeftToRightListBulletIcon,
  DashboardSquare01Icon,
} from "@hugeicons/core-free-icons"
import { Logo } from "@/components/logo"

// ── Types ──

type Status = "requests" | "todo" | "in_progress" | "ready" | "shipped" | "archive"
type Priority = "urgent" | "high" | "medium" | "low" | "none"

interface DemoTask {
  id: string
  taskCode: string
  title: string
  status: Status
  priority: Priority
  labels: string[]
  date: string
  agent?: string
}

// ── Demo data ──

const DEMO_TASKS: DemoTask[] = [
  { id: "1", taskCode: "MDN-128", title: "Add dark mode support for mobile app", status: "requests", priority: "high", labels: ["feature"], date: "2d ago" },
  { id: "2", taskCode: "MDN-131", title: "Support SSO login via SAML", status: "requests", priority: "medium", labels: ["feature"], date: "4d ago" },
  { id: "3", taskCode: "MDN-96", title: "Redesign notification preferences panel", status: "todo", priority: "high", labels: ["design"], date: "1w ago" },
  { id: "4", taskCode: "MDN-102", title: "Add webhook support for third-party integrations", status: "todo", priority: "medium", labels: ["feature"], date: "5d ago" },
  { id: "5", taskCode: "MDN-108", title: "Write API documentation for v2 endpoints", status: "todo", priority: "low", labels: [], date: "3d ago" },
  { id: "6", taskCode: "MDN-84", title: "Migrate feedback forms to new API", status: "in_progress", priority: "urgent", labels: ["backend"], date: "2w ago", agent: "claude-code" },
  { id: "7", taskCode: "MDN-91", title: "Build analytics dashboard for workspace admins", status: "in_progress", priority: "high", labels: ["feature", "design"], date: "1w ago" },
  { id: "8", taskCode: "MDN-77", title: "Email digest configuration per workspace", status: "ready", priority: "medium", labels: ["feature"], date: "2w ago" },
  { id: "9", taskCode: "MDN-62", title: "Discord integration v2 with thread sync", status: "shipped", priority: "high", labels: ["integration"], date: "3w ago" },
  { id: "10", taskCode: "MDN-58", title: "CLI tool for bulk task imports", status: "shipped", priority: "medium", labels: [], date: "1mo ago" },
]

const COLUMNS: { id: Status; label: string }[] = [
  { id: "requests", label: "Requests" },
  { id: "todo", label: "Todo" },
  { id: "in_progress", label: "In Progress" },
  { id: "ready", label: "Ready" },
  { id: "shipped", label: "Shipped" },
]

const LABEL_COLORS: Record<string, string> = {
  feature: "#8B5CF6",
  bug: "#EF4444",
  design: "#EC4899",
  backend: "#F59E0B",
  integration: "#3B82F6",
}

const PRIORITY_ACCENT: Record<Priority, string> = {
  urgent: "border-l-red-500",
  high: "border-l-orange-500",
  medium: "border-l-yellow-500",
  low: "border-l-blue-400",
  none: "border-l-transparent",
}

// ── Icon helpers ──

function StatusIcon({ status, size = 14 }: { status: Status; size?: number }) {
  switch (status) {
    case "requests":
      return <SpinnerGap size={size} className="text-muted-foreground" />
    case "todo":
      return <Circle size={size} className="text-muted-foreground" />
    case "in_progress":
      return <SpinnerGap size={size} className="text-yellow-500" />
    case "ready":
      return <SealCheck size={size} weight="fill" className="text-emerald-500" />
    case "shipped":
      return <Rocket size={size} weight="fill" className="text-blue-500" />
    case "archive":
      return <Archive size={size} className="text-muted-foreground" />
  }
}

function PriorityIcon({ priority, size = 14 }: { priority: Priority; size?: number }) {
  switch (priority) {
    case "urgent":
      return <WarningCircle size={size} weight="fill" className="text-red-500" />
    case "high":
      return <CellSignalFull size={size} className="text-orange-500" />
    case "medium":
      return <CellSignalMedium size={size} className="text-yellow-500" />
    case "low":
      return <CellSignalLow size={size} className="text-blue-400" />
    case "none":
      return <CellSignalLow size={size} className="text-muted-foreground" />
  }
}

// ── Platform icons (exact copies from sidebar.tsx) ──

function DiscordIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z" />
    </svg>
  )
}

function LinearIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path fill="currentColor" d="M1.225 61.523c-.222-.949.908-1.546 1.597-.857l36.512 36.512c.69.69.092 1.82-.857 1.597-18.425-4.323-32.93-18.827-37.252-37.252ZM.002 46.889a.99.99 0 0 0 .29.76L52.35 99.71c.201.2.478.307.76.29 2.37-.149 4.695-.46 6.963-.927.765-.157 1.03-1.096.478-1.648L2.576 39.448c-.552-.551-1.491-.286-1.648.479a50.067 50.067 0 0 0-.926 6.962ZM4.21 29.705a.988.988 0 0 0 .208 1.1l64.776 64.776c.289.29.726.375 1.1.208a49.908 49.908 0 0 0 5.185-2.684.981.981 0 0 0 .183-1.54L8.436 24.336a.981.981 0 0 0-1.541.183 49.896 49.896 0 0 0-2.684 5.185Zm8.448-11.631a.986.986 0 0 1-.045-1.354C21.78 6.46 35.111 0 49.952 0 77.592 0 100 22.407 100 50.048c0 14.84-6.46 28.172-16.72 37.338a.986.986 0 0 1-1.354-.045L12.659 18.074Z" />
    </svg>
  )
}

function XIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function GitHubIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function CliIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  )
}

// ── Sidebar sub-nav items ──

const mainNav = [
  { label: "Home", icon: House, active: true },
  { label: "Logs", icon: ClockCounterClockwise, active: false },
  { label: "Billing", icon: CreditCard, active: false },
]

const integrationsSub = [
  { label: "Discord", icon: DiscordIcon },
  { label: "Linear", icon: LinearIcon },
  { label: "X (Twitter)", icon: XIcon },
  { label: "GitHub", icon: GitHubIcon },
  { label: "CLI", icon: CliIcon },
]

// ── Task row ──

function TaskRow({ task, index }: { task: DemoTask; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, delay: 0.8 + index * 0.02 }}
      className={`flex items-center gap-3 border-b border-l-2 border-border px-3 py-2 ${PRIORITY_ACCENT[task.priority]} bg-background`}
    >
      {/* Task code */}
      <span className="w-14 shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground/50">
        {task.taskCode}
      </span>
      {/* Priority */}
      <div className="shrink-0">
        <PriorityIcon priority={task.priority} />
      </div>
      {/* Status */}
      <div className="shrink-0">
        <StatusIcon status={task.status} />
      </div>
      {/* Title */}
      <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground/90">
        {task.title}
      </span>
      {/* Meta */}
      <div className="flex shrink-0 items-center gap-1.5">
        {/* Agent badge */}
        {task.agent && (
          <span className="flex shrink-0 items-center gap-1 rounded-[4px] border border-yellow-500/25 bg-yellow-500/10 px-1.5 py-0.5 text-[10px] font-medium text-yellow-500">
            <SpinnerGap size={10} className="animate-spin" />
            <span>⚡</span>
            <span className="max-w-[80px] truncate">{task.agent}</span>
          </span>
        )}
        {/* Labels */}
        {task.labels.map((label) => (
          <span
            key={label}
            className="rounded-[4px] px-2 py-0.5 text-[10px] font-medium capitalize"
            style={{
              backgroundColor: (LABEL_COLORS[label] ?? "#888") + "18",
              color: LABEL_COLORS[label] ?? "#888",
            }}
          >
            {label}
          </span>
        ))}
        {/* Date */}
        <span className="ml-1 text-[11px] text-muted-foreground/60">{task.date}</span>
      </div>
    </motion.div>
  )
}

// ─��� List group (collapsible column) ──

function ListGroup({
  column,
  tasks,
  groupIndex,
}: {
  column: (typeof COLUMNS)[number]
  tasks: DemoTask[]
  groupIndex: number
}) {
  let rowCounter = 0

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, delay: 0.6 + groupIndex * 0.06 }}
      className="mb-1.5 overflow-hidden rounded-[4px] ring-1 ring-border"
    >
      {/* Group header */}
      <div className="flex w-full items-center gap-2.5 bg-card px-3 py-1.5">
        <span className="text-[10px] text-muted-foreground/60">▼</span>
        <StatusIcon status={column.id} size={15} />
        <span className="text-[13px] font-semibold tracking-tight">{column.label}</span>
        <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-[4px] bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
          {tasks.length}
        </span>
      </div>
      {/* Rows */}
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} index={rowCounter++} />
      ))}
    </motion.div>
  )
}

// ── Demo Sidebar ──

function DemoSidebar() {
  return (
    <div className="flex h-full w-[220px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      {/* Header — Logo */}
      <div className="p-2.5 pb-0">
        <div className="flex items-center px-1 py-0.5">
          <Logo symbolOnly className="size-6" />
        </div>
      </div>

      {/* Search + New */}
      <div className="flex flex-col gap-1 p-2.5 pt-2">
        <div className="flex items-center gap-2 rounded-[4px] px-2 py-1.5 text-sidebar-foreground/60 ring-1 ring-sidebar-border">
          <MagnifyingGlass size={15} weight="regular" />
          <span className="text-[13px]">Search</span>
          <kbd className="ml-auto rounded-[3px] border border-sidebar-border px-1 py-px font-mono text-[10px] text-sidebar-foreground/40">
            ⌘K
          </kbd>
        </div>
        <div className="flex items-center gap-2 rounded-[4px] bg-primary px-2 py-1.5 text-primary-foreground ring-1 ring-primary-foreground/10">
          <PenNib size={15} weight="fill" />
          <span className="text-[13px]">New</span>
          <kbd className="ml-auto rounded-[3px] border border-primary-foreground/15 px-1 py-px font-mono text-[10px] text-primary-foreground/50">
            C
          </kbd>
        </div>
      </div>

      {/* Main nav */}
      <div className="flex flex-col gap-0.5 px-2.5 pb-1.5">
        {mainNav.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-2 rounded-[4px] px-2 py-1.5 text-[13px] ${
              item.active
                ? "bg-sidebar-accent text-sidebar-accent-foreground ring-1 ring-sidebar-border"
                : "text-sidebar-foreground/70"
            }`}
          >
            <item.icon size={15} weight={item.active ? "fill" : "regular"} />
            <span>{item.label}</span>
          </div>
        ))}

        {/* Integrations */}
        <div className="flex items-center gap-2 rounded-[4px] px-2 py-1.5 text-[13px] text-sidebar-foreground/70">
          <Plugs size={15} weight="regular" />
          <span>Integrations</span>
        </div>
        <div className="ml-3 flex flex-col gap-px border-l border-sidebar-border pl-2.5">
          {integrationsSub.map((sub) => (
            <div
              key={sub.label}
              className="flex items-center gap-2 rounded-[4px] px-2 py-1 text-[13px] text-sidebar-foreground/70"
            >
              <span style={{ lineHeight: 0 }}>
                <sub.icon size={12} />
              </span>
              <span>{sub.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Footer — Settings + User */}
      <div className="flex flex-col gap-0.5 p-2.5">
        <div className="flex items-center gap-2 rounded-[4px] px-2 py-1.5 text-[13px] text-sidebar-foreground/70">
          <Gear size={15} weight="regular" />
          <span>Settings</span>
        </div>
        <div className="flex items-center gap-2 rounded-[4px] px-2 py-1">
          <div className="flex size-5 shrink-0 items-center justify-center rounded-[4px] bg-sidebar-accent text-[10px] font-medium text-sidebar-accent-foreground ring-1 ring-sidebar-border">
            A
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <span className="truncate text-left text-[13px] font-medium leading-tight">
              Abdul
            </span>
            <span className="truncate text-left text-[11px] leading-tight text-sidebar-foreground/50">
              Median
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Main export ──

export function DashboardPreview() {
  return (
    <section className="relative mt-16 w-full px-4 pb-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto max-w-6xl"
      >
        {/* Browser chrome */}
        <div className="overflow-hidden rounded-xl ring-1 ring-border shadow-2xl shadow-black/10 dark:shadow-black/40">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-full bg-red-400/70" />
              <div className="size-2.5 rounded-full bg-yellow-400/70" />
              <div className="size-2.5 rounded-full bg-green-400/70" />
            </div>
            <div className="mx-auto flex h-6 w-52 items-center justify-center rounded-[4px] bg-muted/60 text-[11px] text-muted-foreground">
              median.app
            </div>
            <div className="w-[52px]" />
          </div>

          {/* App body — sidebar + main */}
          <div className="flex h-[540px] bg-background sm:h-[600px]">
            {/* Sidebar */}
            <div className="hidden sm:block">
              <DemoSidebar />
            </div>

            {/* Main content area */}
            <div className="flex min-w-0 flex-1 flex-col">
              {/* Toolbar */}
              <div className="flex items-center gap-1 border-b border-border bg-sidebar/60 px-3 py-2 dark:bg-accent/30">
                {/* View toggle replica */}
                <div className="relative flex items-center gap-0.5 rounded-[5px] bg-muted/60 p-0.5">
                  <div className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[4px] bg-background shadow-sm ring-1 ring-border/50" />
                  <div className="relative z-10 flex items-center justify-center rounded-[4px] p-1.5 text-foreground">
                    <HugeiconsIcon icon={LeftToRightListBulletIcon} size={14} />
                  </div>
                  <div className="relative z-10 flex items-center justify-center rounded-[4px] p-1.5 text-muted-foreground">
                    <HugeiconsIcon icon={DashboardSquare01Icon} size={14} />
                  </div>
                </div>
              </div>

              {/* Board content */}
              <div className="flex-1 overflow-y-auto px-3 py-2">
                {COLUMNS.map((col, i) => {
                  const tasks = DEMO_TASKS.filter((t) => t.status === col.id)
                  if (tasks.length === 0) return null
                  return (
                    <ListGroup
                      key={col.id}
                      column={col}
                      tasks={tasks}
                      groupIndex={i}
                    />
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Reflection / glow effect under the preview */}
        <div className="pointer-events-none mx-auto -mt-px h-40 max-w-4xl bg-gradient-to-b from-border/30 to-transparent [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </motion.div>
    </section>
  )
}
