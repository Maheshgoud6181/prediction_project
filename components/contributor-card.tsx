interface ContributorCardProps {
  name: string
  affiliation: string
  email: string
  image: string
}

export default function ContributorCard({ name, affiliation, email, image }: ContributorCardProps) {
  return (
    <div className="flex gap-3 p-5 bg-white rounded-lg shadow-md border border-border hover:shadow-lg transition-shadow">
      <div className="flex-shrink-0">
        <img src={image || "/placeholder.svg"} alt={name} className="w-32 h-32 rounded-md object-cover bg-muted" />
      </div>

      <div className="flex flex-col justify-center flex-1">
        <h3 className="text-lg font-semibold text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground mb-1">{affiliation}</p>
        <a href={`mailto:${email}`} className="text-sm text-primary hover:underline">
          {email}
        </a>
      </div>
    </div>
  )
}
