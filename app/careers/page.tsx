import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CareersLibrary } from "@/components/careers-library"

export const metadata: Metadata = {
  title: "Career Library - BrainLern",
  description: "Explore 16+ diverse careers across medical, engineering, commerce, arts, science, design, and business fields. Find your perfect career path with detailed roadmaps.",
}

export default function CareersPage() {
  return (
    <>
      <Header />
      <CareersLibrary />
      <Footer />
    </>
  )
}
