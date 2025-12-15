import ContributorCard from "./contributor-card"

const contributors = [
  {
    name: "Prof. Michael Chen",
    affiliation: "Molecular Biology, Tech University",
    email: "m.chen@techuni.edu",
    image: "/profilepng.png",
  },
  {
    name: "Dr. Emily Rodriguez",
    affiliation: "Immunology Specialist, Health Center",
    email: "emily.r@healthcenter.org",
    image: "/profilepng.png",
  },
  {
    name: "Prof. David Kim",
    affiliation: "Bioinformatics, Science Lab",
    email: "david.kim@sciencelab.org",
    image: "/profilepng.png",
  },
  {
    name: "Prof. James Wilson",
    affiliation: "Director of Research, AllerStack Institute",
    email: "james.wilson@allerstack.com",
    image: "/profilepng.png",
  },
]

export default function ContributorsSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h2 className="text-4xl font-bold text-foreground mb-2">Contributors</h2>
        <p className="text-muted-foreground text-lg">Meet the dedicated team behind AllerStack Predictor</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contributors.map((contributor) => (
          <ContributorCard key={contributor.email} {...contributor} />
        ))}
      </div>
    </section>
  )
}
