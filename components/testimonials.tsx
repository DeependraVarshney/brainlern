"use client"

import type React from "react"

import { useState } from "react"

export function Testimonials() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [success, setSuccess] = useState(false)
  const [submitted, setSubmitted] = useState<{ name: string; email: string; phone: string; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message })
      })
      const result = await res.json()
      if (result.success) {
        setSubmitted({ name, email, phone, message })
        setEmail("")
        setName("")
        setPhone("")
        setMessage("")
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } catch (err) {
      alert('Failed to submit. Please try again.')
    }
  }

  return (
    <section className="px-6 md:px-16 py-20 md:py-32 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">What Students Say</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            "BrainLern helped me discover my passion for designing and gave me a clear roadmap to follow. The mentorship
            I received was invaluable in shaping my career direction. I'm now confident about my future!"
          </p>
          <div className="mt-6 flex gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-5 h-5 bg-yellow-400 rounded-full" />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-foreground mb-6">Join BrainLern</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {success && (
              <div className="text-green-600 font-semibold mb-2">Thank you for joining!</div>
            )}
            <div>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary smooth-transition"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary smooth-transition"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary smooth-transition"
              />
            </div>
            <div>
              <textarea
                placeholder="Your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary smooth-transition"
                rows={3}
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg hover:shadow-lg smooth-transition"
            >
              Join Now
            </button>
          </form>
          {submitted && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border text-sm text-gray-700">
              <div><strong>Name:</strong> {submitted.name}</div>
              <div><strong>Email:</strong> {submitted.email}</div>
              <div><strong>Phone:</strong> {submitted.phone}</div>
              <div><strong>Message:</strong> {submitted.message}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
