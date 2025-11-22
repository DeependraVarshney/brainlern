"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Lightbulb } from "lucide-react"
import { careersData } from "@/lib/careers-data"

const questions = [
  {
    id: 1,
    question: "What interests you the most?",
    options: [
      { label: "Helping people & healthcare", careers: ["doctor", "dentist", "nurse"] },
      { label: "Building & technology", careers: ["engineer", "data-scientist", "coder"] },
      { label: "Business & finance", careers: ["ca", "cs", "entrepreneur"] },
      { label: "Law & justice", careers: ["lawyer", "ias"] },
      { label: "Education & communication", careers: ["teacher", "journalist"] },
      { label: "Art & design", careers: ["designer", "architect"] },
      { label: "Science & research", careers: ["scientist"] },
    ],
  },
]

export function CareerFinder() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [suggestedCareers, setSuggestedCareers] = useState<typeof careersData>([])
  const [showResults, setShowResults] = useState(false)

  const handleOptionSelect = (careerIds: string[]) => {
    setSuggestedCareers(careersData.filter((c) => careerIds.includes(c.id)))
    setSelectedOptions(careerIds)
    setShowResults(true)
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-lg hover:shadow-xl smooth-transition flex items-center justify-center z-40"
        title="Discover your career"
      >
        <Lightbulb size={24} />
      </button>

      {/* Modal Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsOpen(false)} />}

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="bg-background rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {!showResults ? (
              <>
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 border-b border-border">
                  <h2 className="text-2xl font-bold">Discover Your Career</h2>
                  <p className="text-white/80 mt-2">Answer a simple question to find careers that match your interests</p>
                </div>

                {/* Content */}
                <div className="p-6">
                  {questions.map((q) => (
                    <div key={q.id}>
                      <h3 className="text-xl font-bold text-foreground mb-6">{q.question}</h3>
                      <div className="space-y-3">
                        {q.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleOptionSelect(option.careers)}
                            className="w-full text-left px-4 py-3 border border-border rounded-lg hover:bg-muted hover:border-primary smooth-transition text-foreground"
                          >
                            <span className="font-medium">{option.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Close Button */}
                <div className="sticky bottom-0 p-6 bg-muted border-t border-border">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-full px-4 py-2 text-foreground hover:text-muted-foreground smooth-transition"
                  >
                    Close
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Results Header */}
                <div className="sticky top-0 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 border-b border-border">
                  <h2 className="text-2xl font-bold">Suggested Careers</h2>
                  <p className="text-white/80 mt-2">Based on your interests</p>
                </div>

                {/* Results */}
                <div className="p-6">
                  {suggestedCareers.length > 0 ? (
                    <div className="space-y-4">
                      {suggestedCareers.map((career) => {
                        const Icon = career.icon
                        return (
                          <Link
                            key={career.id}
                            href={`/careers/${career.slug}`}
                            onClick={() => setIsOpen(false)}
                            className={`block bg-gradient-to-br ${career.color} rounded-xl p-4 text-white group hover:shadow-lg smooth-transition transform hover:scale-102`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-4 flex-grow">
                                <Icon className="w-8 h-8 flex-shrink-0" />
                                <div>
                                  <h4 className="font-bold text-lg">{career.title}</h4>
                                  <p className="text-white/80 text-sm">{career.tagline}</p>
                                </div>
                              </div>
                              <ArrowRight size={20} className="flex-shrink-0 group-hover:translate-x-1 smooth-transition" />
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No careers found for your selection.</p>
                  )}
                </div>

                {/* Actions */}
                <div className="sticky bottom-0 p-6 bg-muted border-t border-border space-y-3">
                  <button
                    onClick={() => {
                      setShowResults(false)
                      setSelectedOptions([])
                      setSuggestedCareers([])
                    }}
                    className="w-full px-4 py-2 border border-border text-foreground rounded-lg hover:bg-background smooth-transition"
                  >
                    Try Again
                  </button>
                  <Link
                    href="/careers"
                    onClick={() => setIsOpen(false)}
                    className="w-full block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 smooth-transition text-center font-semibold"
                  >
                    Explore All Careers
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
