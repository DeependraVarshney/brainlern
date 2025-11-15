"use client"

import { Search, BookOpen, Calendar, Wrench, Target } from "lucide-react"

export function Roadmap() {
  const steps = [
    { icon: Search, label: "Explore", color: "bg-blue-500" },
    { icon: BookOpen, label: "Learn", color: "bg-cyan-500" },
    { icon: Calendar, label: "Plan", color: "bg-purple-500" },
    { icon: Wrench, label: "Act", color: "bg-orange-500" },
    { icon: Target, label: "Achieve", color: "bg-indigo-500" },
  ]

  return (
    <section id="roadmap" className="px-6 md:px-16 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">Your Career Roadmap</h2>
        <p className="text-center text-muted-foreground mb-16">A clear path to success in five simple steps</p>

        <div className="hidden md:flex justify-between items-center relative">
          {/* Connection line */}
          <div className="absolute top-1/4 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 -z-10" />

          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div key={idx} className="flex flex-col items-center relative z-10">
                <div
                  className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center text-white mb-4 hover:scale-110 smooth-transition shadow-lg`}
                >
                  <Icon size={32} />
                </div>
                <p className="font-semibold text-foreground text-center">{step.label}</p>
              </div>
            )
          })}
        </div>

        {/* Mobile view */}
        <div className="md:hidden space-y-6">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div key={idx} className="flex items-center gap-4">
                <div
                  className={`${step.color} w-14 h-14 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-md`}
                >
                  <Icon size={24} />
                </div>
                <p className="font-semibold text-foreground">{step.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
