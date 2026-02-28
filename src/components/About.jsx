import React from 'react'

const About = () => {
  return (
    <section id="about" className="section-shell mb-9 md:mb-12">
      <div className="section-inner">
        <div className="section-title-wrap mb-5 md:mb-6">
          <div>
            <div className="section-kicker mb-2">About the studio</div>
            <h2 className="text-xl md:text-2xl">Soft edges, clear structure, your story at the center.</h2>
          </div>
          <p className="hidden md:block max-w-sm text-[0.9rem] text-[color:var(--muted-ink)]">
            This portfolio template balances earthy, bohemian warmth with minimal, thoughtful layout decisions—ready to become uniquely yours.
          </p>
        </div>

        <div className="grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-6 md:gap-8">
          <div className="space-y-4 text-[0.95rem] text-[color:var(--muted-ink)]">
            <p>
              Think of this space as a sunlit studio corner: clean lines, natural tones, and just enough texture to feel human.
              Every section is intentional, giving your work room to breathe without feeling empty.
            </p>
            <p>
              Sections are fully reusable—swap in your own images, projects, or copy without losing the overall calm, cohesive mood.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="skill-pill">Single-page portfolio</span>
              <span className="skill-pill">Boho color palette</span>
              <span className="skill-pill">Responsive & interactive</span>
            </div>
          </div>

          <div className="space-y-3 md:space-y-4">
            <div className="rounded-2xl border border-[rgba(63,52,42,0.12)] bg-[rgba(253,248,244,0.97)] px-3.5 py-3 md:px-4 md:py-3.5">
              <div className="text-[0.78rem] uppercase tracking-[0.18em] text-[color:var(--muted-ink)] mb-1.5">Perfect for</div>
              <ul className="space-y-1.5 text-[0.9rem] text-[color:var(--ink)]">
                <li>• Creatives wanting a calm, bohemian aesthetic</li>
                <li>• Minimalist portfolios with personality</li>
                <li>• Personal brands with warm, earthy tones</li>
              </ul>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[rgba(63,52,42,0.1)] bg-[rgba(250,239,230,0.95)] px-3.5 py-2.5 md:px-4">
              <div className="text-[0.85rem] text-[color:var(--ink)]">
                <div className="uppercase tracking-[0.23em] text-[0.7rem] mb-0.5">Interaction</div>
                <div>Hover, filter, and explore—this layout invites quiet play.</div>
              </div>
              <div className="flex flex-col items-end text-[0.7rem] text-[color:var(--muted-ink)]">
                <span>Scroll to "Work"</span>
                <span className="text-base leading-none">↓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About