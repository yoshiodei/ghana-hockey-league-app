"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const galleryImages = [
  { id: 1, title: "Championship Match", description: "Intense moment during the championship final" },
  { id: 2, title: "Team Celebration", description: "Hawks celebrate their victory" },
  { id: 3, title: "Player Action", description: "Dynamic play during league match" },
  { id: 4, title: "Crowd Energy", description: "Fans cheering at the arena" },
  { id: 5, title: "Training Session", description: "Team training at the facility" },
  { id: 6, title: "Trophy Moment", description: "Champions with the league trophy" },
]

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-card/50">
      <h2 className="text-4xl font-bold text-foreground mb-8">Gallery</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {galleryImages.map((image, idx) => (
          <div
            key={image.id}
            className={`relative h-64 bg-secondary rounded-lg overflow-hidden cursor-pointer transition transform hover:scale-105 ${
              idx === currentIndex ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => setCurrentIndex(idx)}
          >
            <img
              src={`/.jpg?height=256&width=400&query=${encodeURIComponent(image.title)}`}
              alt={image.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
              <h3 className="text-white font-semibold">{image.title}</h3>
              <p className="text-white/80 text-sm">{image.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={prevSlide}
          className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  )
}
