"use client"

import { Brain, Briefcase, Map } from "lucide-react"

export function About() {
  const features = [
    {
      icon: Brain,
      title: "Learn Early",
      description: "Learn together, discover your passion and potential.",
      color: "bg-cyan-100",
      iconColor: "text-cyan-600",
    },
    {
      icon: Briefcase,
      title: "Explore Real Careers",
      description: "Learn from our network of tech professionals and experts.",
      color: "bg-orange-100",
      iconColor: "text-orange-600",
    },
    {
      icon: Map,
      title: "Get Expert Roadmaps",
      description: "Personalized learning paths to achieve your goals fast.",
      color: "bg-purple-100",
      iconColor: "text-purple-600",
    },
  ]

  return (
    <section id="about" className="px-6 md:px-16 py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">About BrainLern</h2>
        <p className="text-center text-muted-foreground mb-16">We empower young minds to explore and excel</p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div key={idx} className={`${feature.color} rounded-2xl p-8 hover:shadow-lg smooth-transition`}>
                <div
                  className={`w-14 h-14 ${feature.color} rounded-full flex items-center justify-center mb-6 bg-white/50`}
                >
                  <Icon className={`${feature.iconColor} w-7 h-7`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
