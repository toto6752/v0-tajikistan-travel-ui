"use client"

import { Home, Users, Star, MapPin } from "lucide-react"

const stats = [
  {
    icon: Home,
    value: "150+",
    label: "Verified stays",
  },
  {
    icon: Users,
    value: "2,500+",
    label: "Happy guests",
  },
  {
    icon: Star,
    value: "4.8",
    label: "Average rating",
  },
  {
    icon: MapPin,
    value: "25+",
    label: "Destinations",
  },
]

export function StatsSection() {
  return (
    <section className="border-b border-border/60 bg-card py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
