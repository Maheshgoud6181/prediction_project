"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Brain, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section id="hero" className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Predict Allergenic Proteins
              </span>
              <br />
              <span className="text-foreground">Instantly</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Paste a protein sequence and get an allergenicity prediction using a stacked ensemble ML model.
              Research-grade accuracy for scientific discovery.
            </p>

            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
              <Link href="/predict">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Right Side - Stats Cards */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Real-time Prediction</h3>
                    <p className="text-sm text-muted-foreground mt-1">Get instant results in milliseconds</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <Brain className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Stacked Ensemble</h3>
                    <p className="text-sm text-muted-foreground mt-1">Multiple ML models for accuracy</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Research-Grade</h3>
                    <p className="text-sm text-muted-foreground mt-1">Validated methodology and metrics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
