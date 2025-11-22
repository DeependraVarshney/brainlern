"use client"

import Link from "next/link"
import {
  Stethoscope,
  Zap,
  Briefcase,
  BookOpen,
  Microscope,
  Palette,
  Lightbulb,
  Shield,
  ArrowRight,
} from "lucide-react"

export function CareerStreams() {
  const streams = [
    {
      id: "medical",
      name: "Medical",
      description: "Healthcare professionals helping patients and saving lives",
      icon: Stethoscope,
      color: "from-red-400 to-pink-500",
      careers: ["Doctor", "Dentist", "Nurse"],
    },
    {
      id: "engineering",
      name: "Engineering & Tech",
      description: "Build innovative solutions and shape the future with technology",
      icon: Zap,
      color: "from-yellow-400 to-orange-500",
      careers: ["Software Engineer", "Data Scientist", "Web Developer"],
    },
    {
      id: "commerce",
      name: "Commerce & Finance",
      description: "Manage finances and lead business operations",
      icon: Briefcase,
      color: "from-green-400 to-emerald-500",
      careers: ["Chartered Accountant", "Company Secretary"],
    },
    {
      id: "arts",
      name: "Arts & Humanities",
      description: "Communicate, educate, and pursue justice",
      icon: BookOpen,
      color: "from-blue-400 to-cyan-500",
      careers: ["Lawyer", "Journalist", "Teacher"],
    },
    {
      id: "science",
      name: "Science & Research",
      description: "Conduct research and unlock scientific discoveries",
      icon: Microscope,
      color: "from-violet-400 to-purple-500",
      careers: ["Scientist", "Researcher", "Astronomer"],
    },
    {
      id: "design",
      name: "Design & Creative",
      description: "Create beautiful and functional designs",
      icon: Palette,
      color: "from-pink-400 to-rose-500",
      careers: ["UX/UI Designer", "Architect", "Animator"],
    },
    {
      id: "business",
      name: "Business & Entrepreneurship",
      description: "Start and grow businesses that create impact",
      icon: Lightbulb,
      color: "from-orange-400 to-red-500",
      careers: ["Entrepreneur", "Business Consultant"],
    },
    {
      id: "public",
      name: "Public Service",
      description: "Serve the nation and shape public policy",
      icon: Shield,
      color: "from-amber-400 to-yellow-500",
      careers: ["IAS Officer", "IPS Officer", "Civil Servant"],
    },
  ]

  return (
    <section className="px-6 md:px-16 py-20 md:py-32 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Career Streams</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore 8 diverse career streams with 16+ careers across Medical, Engineering, Commerce, Arts, Science, Design, Business, and Public Service
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {streams.map((stream) => {
            const Icon = stream.icon
            return (
              <Link
                key={stream.id}
                href={`/careers?category=${stream.name}`}
                className={`bg-gradient-to-br ${stream.color} rounded-2xl p-6 text-white group hover:shadow-xl smooth-transition transform hover:scale-105 flex flex-col h-full`}
              >
                <Icon className="w-10 h-10 mb-4 group-hover:scale-110 smooth-transition" />
                <h3 className="text-xl font-bold mb-2">{stream.name}</h3>
                <p className="text-white/80 text-sm mb-4 flex-grow">{stream.description}</p>

                <div className="mb-4 space-y-1">
                  {stream.careers.map((career, idx) => (
                    <p key={idx} className="text-xs text-white/70">
                      • {career}
                    </p>
                  ))}
                </div>

                <span className="inline-flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-3 smooth-transition">
                  Explore
                  <ArrowRight size={16} />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
