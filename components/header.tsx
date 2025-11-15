"use client"

import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="flex items-center justify-between px-6 md:px-16 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">BL</span>
          </div>
          <span className="text-xl font-bold text-foreground">BrainLern</span>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav
          className={`${isOpen ? "flex" : "hidden"} md:flex absolute md:relative top-16 md:top-0 left-0 right-0 md:left-auto md:right-auto flex-col md:flex-row gap-6 p-6 md:p-0 bg-background md:bg-transparent border-b md:border-b-0 border-border md:border-0`}
        >
          <a href="#explore" className="text-foreground hover:text-primary smooth-transition">
            Explore
          </a>
          <a href="#mentors" className="text-foreground hover:text-primary smooth-transition">
            Mentors
          </a>
          <a href="#roadmap" className="text-foreground hover:text-primary smooth-transition">
            Roadmap
          </a>
          <a href="#about" className="text-foreground hover:text-primary smooth-transition">
            About
          </a>
        </nav>

        <div className="hidden md:flex gap-4">
          <button className="px-6 py-2 text-primary font-semibold hover:bg-muted smooth-transition rounded-full">
            Sign In
          </button>
          <button className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg smooth-transition">
            Get Started
          </button>
        </div>
      </div>
    </header>
  )
}
