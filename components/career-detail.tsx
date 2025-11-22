import Link from "next/link"
import { ArrowRight, CheckCircle2, Users, TrendingUp, BookOpen, Briefcase, ExternalLink } from "lucide-react"
import type { CareerData } from "@/lib/careers-data"
import { getCareersByCategory } from "@/lib/careers-data"
import { Breadcrumb } from "@/components/breadcrumb"

interface CareerDetailProps {
  career: CareerData
}

export function CareerDetail({ career }: CareerDetailProps) {
  const Icon = career.icon
  const relatedCareers = getCareersByCategory(career.category).filter((c) => c.id !== career.id).slice(0, 3)

  return (
    <main className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <section className="px-6 md:px-16 py-4 md:py-6 bg-muted border-b border-border">
        <div className="max-w-6xl mx-auto">
          <Breadcrumb
            items={[
              { label: "Careers", href: "/careers" },
              { label: career.category, href: `/careers?category=${career.category}` },
              { label: career.title },
            ]}
          />
        </div>
      </section>

      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${career.color} text-white py-20 md:py-32 px-6 md:px-16`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-6 mb-8">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
              <Icon className="w-16 h-16" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{career.title}</h1>
              <p className="text-xl text-white/90 max-w-2xl">{career.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="px-6 md:px-16 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-foreground">Career Overview</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">{career.overview}</p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Job Growth</p>
                    <p className="text-muted-foreground">{career.job_growth}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Briefcase className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Average Salary</p>
                    <p className="text-muted-foreground">{career.salary_range}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-6 h-6 text-purple-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Expert Mentors</p>
                    <p className="text-muted-foreground">{career.mentors_count} mentors available to guide you</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-muted rounded-2xl p-8 h-fit">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Core Skills Required</h3>
              <div className="space-y-3">
                {career.core_skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Requirements */}
      <section className="px-6 md:px-16 py-16 md:py-24 bg-muted">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Education Pathway</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {career.required_education.map((edu, idx) => (
              <div key={idx} className="bg-background rounded-xl p-6 border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-white font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-foreground font-semibold text-lg pt-1">{edu}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Roadmap */}
      <section className="px-6 md:px-16 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Your Career Roadmap</h2>

          <div className="space-y-8">
            {career.roadmap.map((step, idx) => (
              <div key={idx} className="relative">
                {/* Timeline connector */}
                {idx < career.roadmap.length - 1 && (
                  <div className="absolute left-8 top-24 w-1 h-12 bg-gradient-to-b from-blue-400 to-transparent hidden md:block" />
                )}

                <div className="bg-background border border-border rounded-2xl p-8 hover:shadow-lg smooth-transition">
                  <div className="flex gap-6">
                    {/* Timeline marker */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 text-white flex items-center justify-center font-bold text-lg">
                        {idx + 1}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-foreground mb-2">{step.title}</h3>
                          <p className="text-muted-foreground text-lg">{step.description}</p>
                        </div>
                        <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap">
                          {step.duration}
                        </span>
                      </div>

                      {/* Skills */}
                      <div className="mb-6">
                        <p className="font-semibold text-foreground mb-3">Skills You'll Develop:</p>
                        <div className="flex flex-wrap gap-2">
                          {step.skills.map((skill, skillIdx) => (
                            <span
                              key={skillIdx}
                              className="bg-muted px-3 py-1 rounded-lg text-sm text-foreground border border-border"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Activities */}
                      <div>
                        <p className="font-semibold text-foreground mb-3">Key Activities:</p>
                        <ul className="space-y-2">
                          {step.activities.map((activity, actIdx) => (
                            <li key={actIdx} className="flex items-start gap-3 text-muted-foreground">
                              <ArrowRight size={16} className="flex-shrink-0 mt-1 text-blue-500" />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="px-6 md:px-16 py-16 md:py-24 bg-muted">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Career Opportunities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {career.opportunities.map((opportunity, idx) => (
              <div
                key={idx}
                className="bg-background rounded-xl p-6 border border-border hover:shadow-lg smooth-transition group"
              >
                <div className="flex items-start gap-3">
                  <Briefcase className="w-6 h-6 text-blue-500 flex-shrink-0 group-hover:scale-110 smooth-transition" />
                  <p className="text-foreground font-semibold">{opportunity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="px-6 md:px-16 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Learning Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {career.resources.map((resource, idx) => (
              <div key={idx} className="bg-background border border-border rounded-xl p-6 hover:shadow-lg smooth-transition">
                <div className="flex items-start gap-4">
                  <BookOpen className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <div className="flex-grow">
                    <h4 className="font-semibold text-foreground mb-2">{resource.title}</h4>
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Careers */}
      {relatedCareers.length > 0 && (
        <section className="px-6 md:px-16 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-foreground">Related Careers in {career.category}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCareers.map((relatedCareer) => {
                const RelatedIcon = relatedCareer.icon
                return (
                  <Link
                    key={relatedCareer.id}
                    href={`/careers/${relatedCareer.slug}`}
                    className={`bg-gradient-to-br ${relatedCareer.color} rounded-2xl p-6 text-white group hover:shadow-lg smooth-transition transform hover:scale-105`}
                  >
                    <RelatedIcon className="w-10 h-10 mb-3 group-hover:scale-110 smooth-transition" />
                    <h3 className="text-xl font-bold mb-2">{relatedCareer.title}</h3>
                    <p className="text-white/80 text-sm mb-4">{relatedCareer.tagline}</p>
                    <span className="inline-flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-3 smooth-transition">
                      Learn More
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="px-6 md:px-16 py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Ready to Start Your Journey?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Connect with expert mentors who have walked this path and can guide you towards success.
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 smooth-transition text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-2">
            Connect with Mentors
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </main>
  )
}
