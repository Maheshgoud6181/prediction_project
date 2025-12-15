"use client"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ContributorsSection from "@/components/contributors-section"

export default function ContributorsPage() {
  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-background via-background to-muted pt-16">
        <ContributorsSection />
      </div>
      <Footer />
    </>
  )
}
