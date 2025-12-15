import { Card } from "@/components/ui/card"

export default function AboutSection() {
  const references = [
    {
      title: "Allergen Immunology Database",
      url: "#",
    },
    {
      title: "Structural Protein Analysis",
      url: "#",
    },
    {
      title: "Machine Learning in Bioinformatics",
      url: "#",
    },
    {
      title: "Cross-reactivity Prediction",
      url: "#",
    },
  ]

  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-8">About AllerStack Predictor</h2>

        <div className="space-y-6">
          <Card className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Overview</h3>
            <p className="text-muted-foreground leading-relaxed">
              AllerStack Predictor is inspired by academic work on allergenic protein prediction and immunoinformatics.
              It combines classical machine learning approaches with modern bioinformatics to predict potential
              allergenicity of protein sequences. This tool is designed for researchers, computational biologists, and
              allergen specialists working in food science, pharmaceutical development, and environmental monitoring.
            </p>
          </Card>

          <Card className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Team & Institution</h3>
            <p className="text-muted-foreground mb-4">
              Developed by the Computational Immunology and Bioinformatics Group at the Institute of Protein Research.
              Our team brings expertise in machine learning, structural biology, and immunology to advance allergen
              prediction methodologies.
            </p>
            <p className="text-sm text-muted-foreground">
              Contact: research@allerstack.lab | Institute of Protein Research, Molecular Biology Division
            </p>
          </Card>

          <Card className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">References & Links</h3>
            <ul className="space-y-3">
              {references.map((ref, idx) => (
                <li key={idx}>
                  <a href={ref.url} className="text-primary hover:text-primary/80 font-medium transition-colors">
                    {ref.title} →
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
