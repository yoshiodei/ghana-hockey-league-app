import { Card, CardContent } from "@/components/ui/card"

const leagueData = [
  { rank: 1, team: "Accra Hawks", played: 12, wins: 10, draws: 1, losses: 1, points: 21 },
  { rank: 2, team: "Tema Titans", played: 12, wins: 9, draws: 2, losses: 1, points: 20 },
  { rank: 3, team: "Kumasi Kings", played: 12, wins: 8, draws: 1, losses: 3, points: 17 },
  { rank: 4, team: "Takoradi Tigers", played: 12, wins: 6, draws: 3, losses: 3, points: 15 },
  { rank: 5, team: "Cape Coast Comets", played: 12, wins: 5, draws: 2, losses: 5, points: 12 },
  { rank: 6, team: "Sekondi Strikers", played: 12, wins: 3, draws: 1, losses: 8, points: 7 },
]

export default function LeagueTable() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-card/50">
      <h2 className="text-4xl font-bold text-foreground mb-8">League Table</h2>

      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">Team</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">P</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">W</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">D</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">L</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-primary">Pts</th>
                </tr>
              </thead>
              <tbody>
                {leagueData.map((row, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-secondary/20 transition">
                    <td className="px-6 py-4 text-foreground font-bold">{row.rank}</td>
                    <td className="px-6 py-4 text-foreground font-semibold">{row.team}</td>
                    <td className="px-6 py-4 text-center text-foreground">{row.played}</td>
                    <td className="px-6 py-4 text-center text-foreground">{row.wins}</td>
                    <td className="px-6 py-4 text-center text-foreground">{row.draws}</td>
                    <td className="px-6 py-4 text-center text-foreground">{row.losses}</td>
                    <td className="px-6 py-4 text-center text-primary font-bold">{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
