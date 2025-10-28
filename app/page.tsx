import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import RecentMatches from "@/components/recent-matches"
import LeagueTable from "@/components/league-table"
import UpcomingEvents from "@/components/upcoming-events"
import Gallery from "@/components/gallery"
import SuggestionForm from "@/components/suggestion-form"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <RecentMatches />
      <LeagueTable />
      <UpcomingEvents />
      <Gallery />
      <SuggestionForm />
      <Footer />
    </main>
  )
}
