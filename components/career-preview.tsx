"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getPopularCareers } from "@/lib/careers-data"

export function CareerPreview() {
  const popularCareers = getPopularCareers()

  return (
    <section id="explore" className="px-6 md:px-16 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Careers</h2>
            <p className="text-muted-foreground text-lg">Explore popular career paths with detailed roadmaps and mentorship</p>
          </div>
          <Link
            href="/careers"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg smooth-transition"
          >
            Explore All Careers
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {popularCareers.map((career) => {
            const Icon = career.icon
            return (
              <Link
                key={career.id}
                href={`/careers/${career.slug}`}
                className={`bg-gradient-to-br ${career.color} rounded-2xl p-8 text-white group hover:shadow-xl smooth-transition transform hover:scale-105 flex flex-col h-full`}
              >
                <Icon className="w-12 h-12 mb-4 group-hover:scale-110 smooth-transition" />
                <h3 className="text-2xl font-bold mb-2">{career.title}</h3>
                <p className="text-white/80 text-sm mb-4 flex-grow">{career.tagline}</p>
                <span className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-3 smooth-transition">
                  View Roadmap
                  <ArrowRight size={18} />
                </span>
              </Link>
            )
          })}
        </div>

        <Link
          href="/careers"
          className="md:hidden w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg smooth-transition"
        >
          Explore All Careers
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  )
}
