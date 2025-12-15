"use client"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader } from "lucide-react"

interface PredictSectionProps {
  sequence: string
  setSequence: (value: string) => void
  sequenceId: string
  setSequenceId: (value: string) => void
  isLoading: boolean
  onPredict: () => void
  onClear: () => void
  error: string
}

export default function PredictSection({
  sequence,
  setSequence,
  sequenceId,
  setSequenceId,
  isLoading,
  onPredict,
  onClear,
  error,
}: PredictSectionProps) {
  return (
    <section id="predict" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card border border-border rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Protein Allergenicity Predictor</h1>
          <p className="text-muted-foreground mb-8 text-lg">
            Enter your protein sequence to analyze its allergenic potential using our advanced ML model
          </p>

          <div className="space-y-6">
            {/* Sequence ID */}
            <div>
              <label htmlFor="seqId" className="block text-sm font-medium text-foreground mb-2">
                Sequence ID / Name (Optional)
              </label>
              <input
                id="seqId"
                type="text"
                value={sequenceId}
                onChange={(e) => setSequenceId(e.target.value)}
                placeholder="e.g., Protein_A_Variant_1"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* Sequence Textarea */}
            <div>
              <label htmlFor="sequence" className="block text-sm font-medium text-foreground mb-2">
                Protein Sequence
              </label>
              <textarea
                id="sequence"
                value={sequence}
                onChange={(e) => setSequence(e.target.value)}
                placeholder={`>Sample_Protein
MKTAYIAKQRQISFVKSHFSRQLEERLGLIEVQAPILSRVGDGTQDNL`}
                rows={10}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Allowed characters: A, C, D, E, F, G, H, I, K, L, M, N, P, Q, R, S, T, V, W, Y
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={onPredict}
                disabled={isLoading || !sequence.trim()}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader className="animate-spin mr-2 w-4 h-4" />
                    Predicting...
                  </>
                ) : (
                  "Run Prediction"
                )}
              </Button>
              <Button
                onClick={onClear}
                variant="outline"
                className="flex-1 border-border text-foreground hover:bg-muted bg-transparent"
              >
                Clear
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
