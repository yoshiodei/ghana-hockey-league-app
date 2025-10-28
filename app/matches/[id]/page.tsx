"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getMatchById, getTeamById, getTeamPlayers } from "@/lib/data"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function MatchDetailPage() {
  const { id }: {id: string} = useParams()
  const match = getMatchById(Number.parseInt(id))
 
  console.log("match is", match);
  
  const [activeTab, setActiveTab] = useState("overview")

  if (!match) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-foreground">Match not found</p>
        </section>
        <Footer />
      </main>
    )
  }

  const homeTeam = getTeamById(match.homeTeamId)
  const awayTeam = getTeamById(match.awayTeamId)
  const homeTeamPlayers = getTeamPlayers(match.homeTeamId)
  const awayTeamPlayers = getTeamPlayers(match.awayTeamId)

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "home-roster", label: `${match.homeTeam} Roster` },
    { id: "away-roster", label: `${match.awayTeam} Roster` },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-8">
            {/* Home Team */}
            <div className="text-center">
              <div className="w-32 h-32 mx-auto bg-secondary rounded-lg mb-4 flex items-center justify-center">
                <img
                  src={`/.jpg?height=128&width=128&query=${encodeURIComponent(match.homeTeam + " logo")}`}
                  alt={match.homeTeam}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{match.homeTeam}</h2>
            </div>

            {/* Score */}
            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-4">
                {match.homeScore} - {match.awayScore}
              </div>
              <p className="text-muted-foreground">{match.period}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {match.date} at {match.time}
              </p>
            </div>

            {/* Away Team */}
            <div className="text-center">
              <div className="w-32 h-32 mx-auto bg-secondary rounded-lg mb-4 flex items-center justify-center">
                <img
                  src={`/.jpg?height=128&width=128&query=${encodeURIComponent(match.awayTeam + " logo")}`}
                  alt={match.awayTeam}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{match.awayTeam}</h2>
            </div>
          </div>

          {/* Match Info */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Venue</p>
                  <p className="text-lg font-semibold text-foreground">{match.venue}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Date</p>
                  <p className="text-lg font-semibold text-foreground">{match.date}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Time</p>
                  <p className="text-lg font-semibold text-foreground">{match.time}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <div className="flex gap-4 border-b border-border mb-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 font-medium transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>{match.homeTeam} Goal Scorers</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {match.homeGoalScorers.map((scorer, idx) => (
                      <li key={idx} className="text-foreground flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                          {idx + 1}
                        </span>
                        {scorer}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>{match.awayTeam} Goal Scorers</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {match.awayGoalScorers.map((scorer, idx) => (
                      <li key={idx} className="text-foreground flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                          {idx + 1}
                        </span>
                        {scorer}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Home Team Roster Tab */}
          {activeTab === "home-roster" && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>{match.homeTeam} Roster</CardTitle>
                {homeTeam && <p className="text-sm text-muted-foreground mt-2">Coach: {homeTeam.coach}</p>}
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-4 text-muted-foreground">#</th>
                        <th className="text-left py-2 px-4 text-muted-foreground">Name</th>
                        <th className="text-left py-2 px-4 text-muted-foreground">Position</th>
                        <th className="text-left py-2 px-4 text-muted-foreground">Goals</th>
                      </tr>
                    </thead>
                    <tbody>
                      {homeTeamPlayers.map((player) => (
                        <tr key={player.id} className="border-b border-border hover:bg-secondary/50 transition">
                          <td className="py-2 px-4 text-foreground">{player.number}</td>
                          <td className="py-2 px-4">
                            <Link href={`/players/${player.id}`} className="text-primary hover:underline">
                              {player.name}
                            </Link>
                          </td>
                          <td className="py-2 px-4 text-foreground">{player.position}</td>
                          <td className="py-2 px-4 text-primary font-bold">{player.goals}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Away Team Roster Tab */}
          {activeTab === "away-roster" && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>{match.awayTeam} Roster</CardTitle>
                {awayTeam && <p className="text-sm text-muted-foreground mt-2">Coach: {awayTeam.coach}</p>}
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-4 text-muted-foreground">#</th>
                        <th className="text-left py-2 px-4 text-muted-foreground">Name</th>
                        <th className="text-left py-2 px-4 text-muted-foreground">Position</th>
                        <th className="text-left py-2 px-4 text-muted-foreground">Goals</th>
                      </tr>
                    </thead>
                    <tbody>
                      {awayTeamPlayers.map((player) => (
                        <tr key={player.id} className="border-b border-border hover:bg-secondary/50 transition">
                          <td className="py-2 px-4 text-foreground">{player.number}</td>
                          <td className="py-2 px-4">
                            <Link href={`/players/${player.id}`} className="text-primary hover:underline">
                              {player.name}
                            </Link>
                          </td>
                          <td className="py-2 px-4 text-foreground">{player.position}</td>
                          <td className="py-2 px-4 text-primary font-bold">{player.goals}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
