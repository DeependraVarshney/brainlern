"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { CareerStreams } from "@/components/career-streams"
import { CareerPreview } from "@/components/career-preview"
import { Mentors } from "@/components/mentors"
import { Roadmap } from "@/components/roadmap"
import { Testimonials } from "@/components/testimonials"
import { CareerFinder } from "@/components/career-finder"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <CareerStreams />
      <CareerPreview />
      <Mentors />
      <Roadmap />
      <Testimonials />
      <CareerFinder />
      <Footer />
    </main>
  )
}
