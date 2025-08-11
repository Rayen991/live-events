export type Event = {
    id: string
    title: string
    date: string
    category: string
    location: string
    description: string
    image: string
}

export const events: Event[] = [
    {
        id: "1",
        title: "Conférence Next.js 2025",
        date: "2025-09-15",
        category: "Tech",
        location: "Paris, France",
        description: "Une conférence internationale sur Next.js, React et l'écosystème JavaScript.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "2",
        title: "Festival de Jazz",
        date: "2025-08-20",
        category: "Musique",
        location: "Montreux, Suisse",
        description: "Le célèbre festival de jazz avec des artistes du monde entier.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "3",
        title: "Salon du Livre",
        date: "2025-10-05",
        category: "Culture",
        location: "Lyon, France",
        description: "Rencontrez vos auteurs préférés et découvrez les nouveautés littéraires.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "4",
        title: "Hackathon IA",
        date: "2025-09-01",
        category: "Tech",
        location: "Tunis, Tunisie",
        description: "Un hackathon intensif de 48h sur l'intelligence artificielle.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "5",
        title: "Exposition d'Art Moderne",
        date: "2025-08-12", // Today or very near future for 'today' filter testing
        category: "Culture",
        location: "Berlin, Allemagne",
        description: "Découvrez les œuvres des artistes contemporains les plus influents.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "6",
        title: "Marathon de Paris",
        date: "2025-09-28",
        category: "Sport",
        location: "Paris, France",
        description: "Participez ou assistez au célèbre marathon annuel de Paris.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "7",
        title: "Conférence sur le Changement Climatique",
        date: "2025-10-20",
        category: "Environnement",
        location: "Genève, Suisse",
        description: "Discussions et solutions pour faire face au changement climatique.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "8",
        title: "Atelier de Cuisine Végétalienne",
        date: "2025-08-18", // This week
        category: "Cuisine",
        location: "Bordeaux, France",
        description: "Apprenez à préparer des plats végétaliens délicieux et sains.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "9",
        title: "Festival du Film Indépendant",
        date: "2025-09-05",
        category: "Culture",
        location: "Marseille, France",
        description: "Projection de films indépendants et rencontres avec les réalisateurs.",
        image: "/placeholder.svg?height=400&width=800",
    },
    {
        id: "10",
        title: "Sommet de la Cybersécurité",
        date: "2025-10-10",
        category: "Tech",
        location: "Londres, Royaume-Uni",
        description: "Les dernières tendances et menaces en matière de cybersécurité.",
        image: "/placeholder.svg?height=400&width=800",
    },
]
