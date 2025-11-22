import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CareerDetail } from "@/components/career-detail"
import { getCareerBySlug, getAllCareerSlugs } from "@/lib/careers-data"

interface CareerPageProps {
  params: Promise<{
    career: string
  }>
}

export async function generateStaticParams() {
  return getAllCareerSlugs().map((slug) => ({
    career: slug,
  }))
}

export async function generateMetadata({ params }: CareerPageProps): Promise<Metadata> {
  const { career: careerSlug } = await params
  const career = getCareerBySlug(careerSlug)

  if (!career) {
    return {
      title: "Career Not Found",
    }
  }

  return {
    title: `${career.title} Career Path - BrainLern`,
    description: `Explore the ${career.title} career path with detailed roadmaps, skills, opportunities, and mentorship guidance from BrainLern.`,
  }
}

export default async function CareerPage({ params }: CareerPageProps) {
  const { career: careerSlug } = await params
  const career = getCareerBySlug(careerSlug)

  if (!career) {
    notFound()
  }

  return (
    <>
      <Header />
      <CareerDetail career={career} />
      <Footer />
    </>
  )
}
