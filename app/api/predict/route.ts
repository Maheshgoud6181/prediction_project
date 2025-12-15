import { type NextRequest, NextResponse } from "next/server"

// Mock API endpoint for allergenicity prediction
export async function POST(request: NextRequest) {
  try {
    const { sequence, sequenceId } = await request.json()

    if (!sequence) {
      return NextResponse.json({ error: "Sequence is required" }, { status: 400 })
    }

    // Clean sequence (remove whitespace and non-IUPAC chars)
    const cleanedSequence = sequence.replace(/\s+/g, "").toUpperCase()

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Mock prediction logic: use sequence length and content to generate prediction
    const sequenceLength = cleanedSequence.length

    // Simulate model behavior based on sequence length and composition
    const hasAllergenMarkers = (seq: string) => {
      const markerPatterns = ["QR", "KR", "RR"]
      return markerPatterns.some((pattern) => seq.includes(pattern))
    }

    const markers = hasAllergenMarkers(cleanedSequence)
    const randomVariance = Math.random()

    // Determine prediction based on markers + variance
    const isAllergen = markers ? randomVariance > 0.3 : randomVariance > 0.7

    // Confidence increases with sequence length (more data = better prediction)
    const lengthFactor = Math.min(sequenceLength / 200, 1)
    const baseConfidence = 0.65 + lengthFactor * 0.3
    const confidence = baseConfidence + (randomVariance * 0.2 - 0.1)
    const finalConfidence = Math.max(0.5, Math.min(confidence, 0.95))

    return NextResponse.json({
      label: isAllergen ? "Likely Allergen" : "Likely Non-Allergen",
      confidence: Number(finalConfidence.toFixed(2)),
      sequenceLength,
      sequenceId: sequenceId || "Unknown",
    })
  } catch (error) {
    console.error("Prediction error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
