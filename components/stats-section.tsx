"use client"

import { Home, Users, Star, MapPin } from "lucide-react"

const stats = [
  {
    icon: Home,
    value: "150+",
    label: "Verified Stays",
    description: "Hand-picked accommodations",
  },
  {
    icon: Users,
    value: "2,500+",
    label: "Happy Guests",
    description: "From 45+ countries",
  },
  {
    icon: Star,
    value: "4.8",
    label: "Average Rating",
    description: "Based on 1,200+ reviews",
  },
  {
    icon: MapPin,
    value: "25+",
    label: "Destinations",
    description: "Across Tajikistan",
  },
]

export function StatsSection() {
  return (
    <section className="border-y border-border bg-card py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground md:text-4xl">{stat.value}</p>
              <p className="mt-1 font-medium text-foreground">{stat.label}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
