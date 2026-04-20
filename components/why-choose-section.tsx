"use client"

import { Shield, Clock, HeartHandshake, MessageCircle, BadgeCheck, Wallet } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Verified properties",
    description: "Every listing is personally inspected by our local team.",
  },
  {
    icon: HeartHandshake,
    title: "Local expertise",
    description: "Founded in Dushanbe, we know Tajikistan inside out.",
  },
  {
    icon: MessageCircle,
    title: "24/7 WhatsApp support",
    description: "Reach us anytime in English, Russian, or Tajik.",
  },
  {
    icon: Clock,
    title: "Instant booking",
    description: "No waiting for approvals. Confirm in minutes.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted hosts",
    description: "All hosts are verified with excellent track records.",
  },
  {
    icon: Wallet,
    title: "Best price guarantee",
    description: "Find a lower price? We&apos;ll match it plus 10% off.",
  },
]

export function WhyChooseSection() {
  return (
    <section className="bg-muted/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Why travelers choose Safarify
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Your trusted partner for authentic Tajikistan experiences since 2019
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex gap-4 rounded-xl border border-border/60 bg-card p-5 transition-shadow hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
