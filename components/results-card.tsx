import { Card } from "@/components/ui/card"
import { CheckCircle2, AlertCircle } from "lucide-react"

interface ResultsCardProps {
  result: {
    label: string
    confidence: number
    sequenceLength: number
  }
  sequenceId: string
}

export default function ResultsCard({ result, sequenceId }: ResultsCardProps) {
  const isAllergen = result.label === "Likely Allergen"

  return (
    <section id="results" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-card border border-border rounded-lg shadow-lg p-8">
          <div className="space-y-8">
            {/* Header with Badge */}
            <div className="flex items-center gap-4">
              {isAllergen ? (
                <div className="p-3 bg-destructive/10 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-destructive" />
                </div>
              ) : (
                <div className="p-3 bg-success/10 rounded-lg">
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
              )}
              <div>
                <h2 className="text-3xl font-bold text-foreground">Prediction Results</h2>
                <p className="text-muted-foreground mt-1">Analysis complete</p>
              </div>
            </div>

            {/* Result Badge and Confidence */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <span
                    className={`inline-flex items-center px-4 py-2 rounded-full font-semibold text-sm ${
                      isAllergen ? "bg-destructive/20 text-destructive" : "bg-success/20 text-success"
                    }`}
                  >
                    {result.label}
                  </span>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Confidence</label>
                  <div className="mt-2">
                    <p className="text-4xl font-bold text-primary">{(result.confidence * 100).toFixed(1)}%</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden mt-4">
                  <div
                    className={`h-full transition-all ${isAllergen ? "bg-destructive" : "bg-success"}`}
                    style={{ width: `${result.confidence * 100}%` }}
                  />
                </div>
              </div>

              {/* Details Table */}
              <div>
                <div className="bg-background rounded-lg p-6 space-y-4 border border-border">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Sequence ID</p>
                    <p className="text-lg font-semibold text-foreground mt-1">{sequenceId || "Unnamed"}</p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Sequence Length</p>
                    <p className="text-lg font-semibold text-foreground mt-1">{result.sequenceLength} aa</p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Predicted Label</p>
                    <p className="text-lg font-semibold text-foreground mt-1">{result.label}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Model Notes */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <p className="text-sm text-foreground">
                <span className="font-semibold">Model Notes:</span> This is a research tool; predictions are
                probabilistic and should be validated through experimental methods.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
