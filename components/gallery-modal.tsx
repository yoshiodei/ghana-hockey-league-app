"use client"

import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface GalleryModalProps {
  images: Array<{ id: number; title: string; description: string }>
  currentIndex: number
  onClose: () => void
  onNext: () => void
  onPrev: () => void
}

export default function GalleryModal({ images, currentIndex, onClose, onNext, onPrev }: GalleryModalProps) {
  const currentImage = images[currentIndex]

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-primary transition"
          aria-label="Close modal"
        >
          <X size={32} />
        </button>

        {/* Image container */}
        <div className="relative bg-black rounded-lg overflow-hidden">
          <img
            src={`/.jpg?height=600&width=800&query=${encodeURIComponent(currentImage.title)}`}
            alt={currentImage.title}
            className="w-full h-auto object-cover"
          />

          {/* Image info overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
            <h3 className="text-white text-2xl font-bold mb-2">{currentImage.title}</h3>
            <p className="text-white/80 text-lg">{currentImage.description}</p>
          </div>

          {/* Counter */}
          <div className="absolute top-4 right-4 bg-black/60 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={onPrev}
            className="p-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="flex gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  // Navigate to specific image
                  const diff = idx - currentIndex
                  if (diff > 0) {
                    for (let i = 0; i < diff; i++) onNext()
                  } else if (diff < 0) {
                    for (let i = 0; i < Math.abs(diff); i++) onPrev()
                  }
                }}
                className={`w-2 h-2 rounded-full transition ${
                  idx === currentIndex ? "bg-primary w-8" : "bg-white/40 hover:bg-white/60"
                }`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={onNext}
            className="p-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>
    </div>
  )
}
