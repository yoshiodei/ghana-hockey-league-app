"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import GalleryModal from "@/components/gallery-modal"

const galleryImages = [
  { id: 1, title: "Championship Match", description: "Intense moment during the championship final" },
  { id: 2, title: "Team Celebration", description: "Hawks celebrate their victory" },
  { id: 3, title: "Player Action", description: "Dynamic play during league match" },
  { id: 4, title: "Crowd Energy", description: "Fans cheering at the arena" },
  { id: 5, title: "Training Session", description: "Team training at the facility" },
  { id: 6, title: "Trophy Moment", description: "Champions with the league trophy" },
  { id: 7, title: "Opening Ceremony", description: "League opening ceremony spectacle" },
  { id: 8, title: "Player Interview", description: "Post-match player interview" },
  { id: 9, title: "Fan Zone", description: "Fans enjoying the fan zone" },
]

export default function GalleryPage() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null)

  const handleNext = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev + 1) % galleryImages.length)
    }
  }

  const handlePrev = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold text-foreground mb-4">Gallery</h1>
        <p className="text-xl text-muted-foreground mb-12">Moments from the Ghana Hockey League</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, idx) => (
            <div
              key={image.id}
              onClick={() => setSelectedImageIndex(idx)}
              className="relative h-64 bg-secondary rounded-lg overflow-hidden hover:shadow-lg transition transform hover:scale-105 cursor-pointer"
            >
              <img
                src={`/.jpg?height=256&width=400&query=${encodeURIComponent(image.title)}`}
                alt={image.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 opacity-0 hover:opacity-100 transition">
                <h3 className="text-white font-semibold text-lg">{image.title}</h3>
                <p className="text-white/90 text-sm">{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedImageIndex !== null && (
        <GalleryModal
          images={galleryImages}
          currentIndex={selectedImageIndex}
          onClose={() => setSelectedImageIndex(null)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}

      <Footer />
    </main>
  )
}
