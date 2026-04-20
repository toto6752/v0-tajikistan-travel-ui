"use client"

import { Shield, Clock, HeartHandshake, MessageCircle, BadgeCheck, Wallet } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Verified Properties",
    description: "Every listing is personally inspected by our local team to ensure quality and accuracy.",
  },
  {
    icon: HeartHandshake,
    title: "Local Expertise",
    description: "Founded in Dushanbe, we know Tajikistan inside out and handpick the best stays.",
  },
  {
    icon: MessageCircle,
    title: "24/7 Support",
    description: "Reach us anytime via WhatsApp. We speak English, Russian, and Tajik.",
  },
  {
    icon: Clock,
    title: "Instant Booking",
    description: "No waiting for approvals. Book instantly and receive confirmation in minutes.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Hosts",
    description: "All hosts are verified locals with excellent hospitality track records.",
  },
  {
    icon: Wallet,
    title: "Best Price Guarantee",
    description: "Find a lower price elsewhere? We&apos;ll match it plus give you 10% off.",
  },
]

export function WhyChooseSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Why choose Safarify
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Your trusted partner for authentic Tajikistan experiences since 2019
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
