"use client"

import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CareersLibrary } from "@/components/careers-library"
import { CareerFinder } from "@/components/career-finder"

// Note: metadata export not allowed in client components, move to layout if needed

export default function CareersPage() {
  return (
    <>
      <Header />
      <CareersLibrary />
      <CareerFinder />
      <Footer />
    </>
  )
}
