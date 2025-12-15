"use client"

import { useState, useRef } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import PredictSection from "@/components/predict-section"
import ResultsCard from "@/components/results-card"

export default function PredictPage() {
  const [sequence, setSequence] = useState("")
  const [sequenceId, setSequenceId] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<{
    label: string
    confidence: number
    sequenceLength: number
  } | null>(null)
  const [error, setError] = useState("")

  const resultsRef = useRef<HTMLDivElement>(null)

  const handlePredict = async () => {
    setError("")
    setResult(null)

    if (!sequence.trim()) {
      setError("Please enter a protein sequence")
      return
    }

    const validChars = /^[ACDEFGHIKLMNPQRSTVWY\s]+$/i
    if (!validChars.test(sequence)) {
      setError("Invalid characters detected. Allowed: A, C, D, E, F, G, H, I, K, L, M, N, P, Q, R, S, T, V, W, Y")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sequence: sequence.toUpperCase(), sequenceId }),
      })

      if (!response.ok) throw new Error("API request failed")

      const data = await response.json()
      setResult(data)
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth" }), 100)
    } catch (err) {
      setError("Something went wrong while predicting. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setSequence("")
    setSequenceId("")
    setResult(null)
    setError("")
  }

  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-background via-background to-muted pt-16">
        <PredictSection
          sequence={sequence}
          setSequence={setSequence}
          sequenceId={sequenceId}
          setSequenceId={setSequenceId}
          isLoading={isLoading}
          onPredict={handlePredict}
          onClear={handleClear}
          error={error}
        />

        <div ref={resultsRef}>{result && <ResultsCard result={result} sequenceId={sequenceId} />}</div>
      </div>
      <Footer />
    </>
  )
}
