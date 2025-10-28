"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">GHL</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">Ghana Hockey League</span>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/players" className="text-foreground hover:text-primary transition">
              Players
            </Link>
            <Link href="/teams" className="text-foreground hover:text-primary transition">
              Teams
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition">
              Gallery
            </Link>
            <ThemeToggle />
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="text-foreground">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block text-foreground hover:text-primary py-2">
              Home
            </Link>
            <Link href="/players" className="block text-foreground hover:text-primary py-2">
              Players
            </Link>
            <Link href="/teams" className="block text-foreground hover:text-primary py-2">
              Teams
            </Link>
            <Link href="/gallery" className="block text-foreground hover:text-primary py-2">
              Gallery
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
