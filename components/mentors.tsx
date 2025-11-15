"use client"

export function Mentors() {
  return (
    <section id="mentors" className="px-6 md:px-16 py-20 md:py-32 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Connect with Mentors</h2>
        <p className="text-lg text-muted-foreground mb-8">Learn directly from those who've been there.</p>

        <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-full hover:shadow-lg smooth-transition mb-12 inline-block">
          Connect Now
        </button>

        <div className="flex justify-center items-end gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`flex flex-col items-center ${i === 2 ? "scale-110" : ""}`}>
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center mb-2 shadow-lg">
                <span className="text-white text-2xl font-bold">M{i}</span>
              </div>
              <p className="text-sm font-semibold text-foreground">Mentor {i}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
