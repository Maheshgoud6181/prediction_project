"use client"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import HeroSection from "@/components/hero-section"

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-background via-background to-muted pt-16">
        <HeroSection />
      </div>
      <Footer />
    </>
  )
}
