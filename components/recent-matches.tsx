"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { matches } from "@/lib/data"

export default function RecentMatches() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const itemsPerView = {
    mobile: 1,
    tablet: 2,
    desktop: 3,
    wide: 4,
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % matches.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + matches.length) % matches.length)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-4xl font-bold text-foreground mb-8">Recent Matches</h2>

      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {matches.map((match) => (
            <Link key={match.id} href={`/matches/${match.id}`}>
              <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition cursor-pointer h-full">
                <CardHeader>
                  <CardTitle className="text-sm text-muted-foreground">{match.date}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground text-sm">{match.homeTeam}</span>
                      <span className="text-2xl font-bold text-primary">{match.homeScore}</span>
                    </div>
                    <div className="text-center text-muted-foreground text-xs">vs</div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground text-sm">{match.awayTeam}</span>
                      <span className="text-2xl font-bold text-primary">{match.awayScore}</span>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground">{match.venue}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Navigation controls */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={prevSlide}
            className="p-2 rounded-lg bg-primary hover:bg-primary/90 transition text-primary-foreground"
            aria-label="Previous match"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex gap-2">
            {matches.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition ${index === currentIndex ? "bg-primary" : "bg-border"}`}
                aria-label={`Go to match ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-2 rounded-lg bg-primary hover:bg-primary/90 transition text-primary-foreground"
            aria-label="Next match"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}
