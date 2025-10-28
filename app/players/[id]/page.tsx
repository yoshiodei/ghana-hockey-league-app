"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getPlayerById } from "@/lib/data"
import { useState } from "react"
import { useParams } from "next/navigation"

export default function PlayerDetailPage() {
  const { id }: {id: string} = useParams();
  const player = getPlayerById(Number.parseInt(id))
  const [activeTab, setActiveTab] = useState("stats")

  if (!player) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-foreground">Player not found</p>
        </section>
        <Footer />
      </main>
    )
  }

  const tabs = [
    { id: "stats", label: "Statistics" },
    { id: "bio", label: "Biography" },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Player Image */}
            <div className="md:col-span-1">
              <div className="w-full bg-secondary rounded-lg mb-4 flex items-center justify-center aspect-square">
                <img
                  src={`/.jpg?height=300&width=300&query=${encodeURIComponent(player.name)}`}
                  alt={player.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Player Info */}
            <div className="md:col-span-2">
              <h1 className="text-5xl font-bold text-foreground mb-2">{player.name}</h1>
              <p className="text-2xl text-primary font-semibold mb-6">
                #{player.number} - {player.position}
              </p>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Team</p>
                      <p className="text-lg font-semibold text-foreground">{player.team}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Height</p>
                      <p className="text-lg font-semibold text-foreground">{player.height}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Weight</p>
                      <p className="text-lg font-semibold text-foreground">{player.weight} lbs</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Birth Date</p>
                      <p className="text-lg font-semibold text-foreground">{player.birthDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Position</p>
                      <p className="text-lg font-semibold text-foreground">{player.position}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Games Played</p>
                      <p className="text-lg font-semibold text-primary">{player.games}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex gap-4 border-b border-border mb-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 font-medium transition ${
                    activeTab === tab.id
                      ? "text-primary border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Statistics Tab */}
            {activeTab === "stats" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Career Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-2">Goals</p>
                      <p className="text-4xl font-bold text-primary">{player.goals}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-2">Assists</p>
                      <p className="text-4xl font-bold text-primary">{player.assists}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-2">Games Played</p>
                      <p className="text-4xl font-bold text-primary">{player.games}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-2">Points</p>
                      <p className="text-4xl font-bold text-primary">{player.goals + player.assists}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Biography Tab */}
            {activeTab === "bio" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Biography</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Full Name</p>
                      <p className="text-foreground">{player.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Date of Birth</p>
                      <p className="text-foreground">{player.birthDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Position</p>
                      <p className="text-foreground">{player.position}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Current Team</p>
                      <p className="text-foreground">{player.team}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Physical Attributes</p>
                      <p className="text-foreground">
                        Height: {player.height}, Weight: {player.weight} lbs
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
