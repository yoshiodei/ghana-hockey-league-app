import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { players } from "@/lib/data"

export default function PlayersPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold text-foreground mb-4">Players</h1>
        <p className="text-xl text-muted-foreground mb-12">Meet the talented athletes of the Ghana Hockey League</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {players.map((player) => (
            <Link key={player.id} href={`/players/${player.id}`}>
              <Card className="bg-card border-border hover:border-primary transition cursor-pointer h-full">
                <CardContent className="p-6">
                  <div className="w-full h-40 bg-secondary rounded-lg mb-4 flex items-center justify-center">
                    <img
                      src={`/.jpg?height=160&width=160&query=${encodeURIComponent(player.name)}`}
                      alt={player.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-primary hover:underline">{player.name}</h3>
                  <p className="text-sm text-muted-foreground">{player.position}</p>
                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Team:</span>
                      <span className="text-foreground font-medium">{player.team}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Number:</span>
                      <span className="text-foreground font-medium">{player.number}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Goals:</span>
                      <span className="text-primary font-bold">{player.goals}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
