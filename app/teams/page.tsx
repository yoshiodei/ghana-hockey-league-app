import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

const teams = [
  { id: 1, name: "Accra Hawks", city: "Accra", founded: 2015, players: 22, wins: 10 },
  { id: 2, name: "Tema Titans", city: "Tema", founded: 2016, players: 21, wins: 9 },
  { id: 3, name: "Kumasi Kings", city: "Kumasi", founded: 2014, players: 20, wins: 8 },
  { id: 4, name: "Takoradi Tigers", city: "Takoradi", founded: 2017, players: 19, wins: 6 },
  { id: 5, name: "Cape Coast Comets", city: "Cape Coast", founded: 2018, players: 20, wins: 5 },
  { id: 6, name: "Sekondi Strikers", city: "Sekondi", founded: 2019, players: 18, wins: 3 },
]

export default function TeamsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold text-foreground mb-4">Teams</h1>
        <p className="text-xl text-muted-foreground mb-12">Explore all teams in the Ghana Hockey League</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => (
            <Card key={team.id} className="bg-card border-border hover:border-primary transition">
              <CardContent className="p-6">
                <div className="w-full h-40 bg-secondary rounded-lg mb-4 flex items-center justify-center">
                  <img
                    src={`/.jpg?height=160&width=160&query=${encodeURIComponent(team.name + " logo")}`}
                    alt={team.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">{team.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{team.city}</p>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Founded:</span>
                    <span className="text-foreground font-medium">{team.founded}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Players:</span>
                    <span className="text-foreground font-medium">{team.players}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Season Wins:</span>
                    <span className="text-primary font-bold">{team.wins}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
