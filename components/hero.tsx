"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="px-6 md:px-16 py-20 md:py-32">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight">
            Discover Your Future,{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Early.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            BrainLern helps students from class 8 to 10 explore 16+ diverse careers, learn from real achievers, and build their
            personalized success roadmap.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/careers"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-full hover:shadow-lg smooth-transition flex items-center justify-center gap-2"
            >
              Explore Careers
              <ArrowRight size={20} />
            </Link>
            <button className="px-8 py-4 border-2 border-green-500 text-green-600 font-semibold rounded-full hover:bg-green-50 smooth-transition">
              Join as Mentor
            </button>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
            <img
              src="/mentor-and-student-with-laptop-learning-together.jpg"
              alt="Mentor and student learning together"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
