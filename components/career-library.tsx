"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { careersData } from "@/lib/careers-data"

export function CareerLibrary() {
  return (
    <section id="explore" className="px-6 md:px-16 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Career Library Preview</h2>
        <p className="text-muted-foreground mb-16">Explore diverse career paths and learn from industry leaders</p>

        <div className="grid md:grid-cols-4 gap-6">
          {careersData.map((career) => {
            const Icon = career.icon
            return (
              <Link
                key={career.id}
                href={`/careers/${career.slug}`}
                className={`bg-gradient-to-br ${career.color} rounded-2xl p-8 text-white group hover:shadow-xl smooth-transition transform hover:scale-105 block`}
              >
                <Icon className="w-12 h-12 mb-4 group-hover:scale-110 smooth-transition" />
                <h3 className="text-2xl font-bold mb-2">{career.title}</h3>
                <p className="text-white/80 text-sm mb-6">{career.tagline}</p>
                <span className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-3 smooth-transition">
                  View Roadmap
                  <ArrowRight size={18} />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
