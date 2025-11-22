"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ArrowRight, Search, Filter } from "lucide-react"
import { careersData, getAllCategories } from "@/lib/careers-data"

export function CareersLibrary() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "All")
  const [searchQuery, setSearchQuery] = useState("")
  const categories = ["All", ...getAllCategories()]

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam)
    }
  }, [categoryParam])

  const filteredCareers = useMemo(() => {
    return careersData.filter((career) => {
      const matchesCategory = selectedCategory === "All" || career.category === selectedCategory
      const matchesSearch =
        career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        career.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        career.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-16 md:py-24 px-6 md:px-16">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Explore Your Career Path</h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover 16+ diverse careers across Medical, Engineering, Commerce, Arts, Science, Design, Business, and Public Service fields. Find detailed roadmaps to guide your journey.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="px-6 md:px-16 py-12 bg-background border-b border-border sticky top-16 z-40">
        <div className="max-w-6xl mx-auto">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search careers by name, skills, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-background text-foreground"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <h3 className="font-semibold text-foreground">Filter by Stream</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium smooth-transition ${
                    selectedCategory === category
                      ? "bg-blue-500 text-white"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Count */}
      <section className="px-6 md:px-16 py-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredCareers.length}</span> career{filteredCareers.length !== 1 ? "s" : ""}
          </p>
        </div>
      </section>

      {/* Careers Grid */}
      <section className="px-6 md:px-16 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          {filteredCareers.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCareers.map((career) => {
                const Icon = career.icon
                return (
                  <Link
                    key={career.id}
                    href={`/careers/${career.slug}`}
                    className={`bg-gradient-to-br ${career.color} rounded-2xl p-8 text-white group hover:shadow-2xl smooth-transition transform hover:scale-105 flex flex-col h-full`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <Icon className="w-12 h-12 group-hover:scale-110 smooth-transition" />
                      <span className="text-xs font-bold px-3 py-1 bg-white/20 rounded-full">{career.category}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{career.title}</h3>
                    <p className="text-white/80 text-sm mb-4 flex-grow">{career.tagline}</p>

                    {/* Career Info */}
                    <div className="space-y-2 mb-6 text-sm text-white/80 text-xs">
                      <p>📚 <span className="font-semibold">{career.required_education.length}</span> education steps</p>
                      <p>💼 <span className="font-semibold">{career.opportunities.length}</span> career opportunities</p>
                      <p>👨‍🏫 <span className="font-semibold">{career.mentors_count}</span> expert mentors</p>
                    </div>

                    <span className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-3 smooth-transition mt-auto">
                      View Roadmap
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground mb-4">No careers found matching your search.</p>
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All")
                }}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 smooth-transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 md:px-16 py-16 md:py-24 bg-muted">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Why BrainLern's Career Library?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-500 mb-3">16+</div>
              <p className="text-foreground font-semibold">Diverse Careers</p>
              <p className="text-muted-foreground text-sm mt-2">Across all major streams</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-500 mb-3">8</div>
              <p className="text-foreground font-semibold">Career Streams</p>
              <p className="text-muted-foreground text-sm mt-2">Medical to Public Service</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-500 mb-3">5+</div>
              <p className="text-foreground font-semibold">Roadmap Steps</p>
              <p className="text-muted-foreground text-sm mt-2">For each career path</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-3">300+</div>
              <p className="text-foreground font-semibold">Expert Mentors</p>
              <p className="text-muted-foreground text-sm mt-2">To guide your journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-16 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Choose a career above and explore the detailed roadmap. Connect with mentors to guide your journey.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg smooth-transition">
            Connect with Mentors
          </button>
        </div>
      </section>
    </main>
  )
}
