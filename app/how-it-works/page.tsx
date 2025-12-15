"use client"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import HowItWorksSection from "@/components/how-it-works-section"

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-background via-background to-muted pt-16">
        <HowItWorksSection />
      </div>
      <Footer />
    </>
  )
}
