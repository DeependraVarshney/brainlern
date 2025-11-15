"use client"

import { ArrowRight, Stethoscope, Zap, Palette, Code } from "lucide-react"

export function CareerLibrary() {
  const careers = [
    {
      icon: Stethoscope,
      title: "Doctor",
      tagline: "Pathway to learn from experts",
      color: "from-red-400 to-pink-500",
    },
    {
      icon: Zap,
      title: "Engineer",
      tagline: "Build the future with technology",
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: Palette,
      title: "Designer",
      tagline: "Create beautiful user experiences",
      color: "from-pink-400 to-purple-500",
    },
    {
      icon: Code,
      title: "Coder",
      tagline: "Master programming and innovation",
      color: "from-blue-400 to-cyan-500",
    },
  ]

  return (
    <section id="explore" className="px-6 md:px-16 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Career Library Preview</h2>
        <p className="text-muted-foreground mb-16">Explore diverse career paths and learn from industry leaders</p>

        <div className="grid md:grid-cols-4 gap-6">
          {careers.map((career, idx) => {
            const Icon = career.icon
            return (
              <div
                key={idx}
                className={`bg-gradient-to-br ${career.color} rounded-2xl p-8 text-white group hover:shadow-xl smooth-transition transform hover:scale-105`}
              >
                <Icon className="w-12 h-12 mb-4 group-hover:scale-110 smooth-transition" />
                <h3 className="text-2xl font-bold mb-2">{career.title}</h3>
                <p className="text-white/80 text-sm mb-6">{career.tagline}</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-white font-semibold hover:gap-3 smooth-transition"
                >
                  View Roadmap
                  <ArrowRight size={18} />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
