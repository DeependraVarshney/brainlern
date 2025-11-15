"use client"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
        <p className="mb-4 font-semibold">© 2025 BrainLern. All rights reserved.</p>
        <div className="flex justify-center gap-6 text-sm">
          <a href="#" className="hover:underline smooth-transition">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="#" className="hover:underline smooth-transition">
            Terms
          </a>
          <span>|</span>
          <a href="#" className="hover:underline smooth-transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
