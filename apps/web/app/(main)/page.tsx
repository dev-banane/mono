import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { DashboardPreview } from "@/components/dashboard-preview"

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <Header />
      <Hero />
      <DashboardPreview />
    </main>
  )
}
