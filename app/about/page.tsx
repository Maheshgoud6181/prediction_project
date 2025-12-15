"use client"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import AboutSection from "@/components/about-section"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-background via-background to-muted pt-16">
        <AboutSection />
      </div>
      <Footer />
    </>
  )
}
