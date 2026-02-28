import React from 'react'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="mb-10 md:mb-14">
      <div className="hero-card px-5 pt-5 pb-6 md:px-7 md:pt-7 md:pb-8 fade-in-up">
        <div className="boho-ring ring-1"></div>
        <div className="boho-ring ring-2"></div>
        <div className="boho-sun"></div>

        <div className="flex flex-col md:grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.05fr)] gap-8 md:gap-10 items-start relative z-[1]">
          <div className="space-y-5 md:space-y-6">
            <div className="flex items-center gap-3">
              <span className="tag-pill">
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent-terracotta)]"></span>
                boho & minimal
              </span>
              <span className="hidden sm:inline-flex text-[0.78rem] text-[color:var(--muted-ink)]">
                Portfolios that feel like a slow Sunday morning.
              </span>
            </div>
            <div>
              <h1 className="text-[2.15rem] sm:text-[2.6rem] md:text-[2.85rem] leading-tight md:leading-[1.05] mb-2">
                A soft, boho space<br className="hidden sm:block" />
                for your digital story.
              </h1>
              <p className="max-w-xl text-[0.98rem] text-[color:var(--muted-ink)]">
                I design quietly intentional portfolios that mix clean layouts with sun‑washed, bohemian warmth. Minimal. Soulful. A little bit magic.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              <button className="primary-btn" onClick={() => scrollToSection('projects')}>
                View selected work
                <span className="text-sm">↳</span>
              </button>
              <button className="ghost-btn" onClick={() => scrollToSection('about')}>
                About this studio
                <span className="text-xs">◎</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-4 pt-1 text-[0.8rem] text-[color:var(--muted-ink)]">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[rgba(228,211,193,0.7)] flex items-center justify-center text-xs">∞</span>
                <span>One-of-a-kind layouts</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full border border-[rgba(63,52,42,0.2)] flex items-center justify-center text-xs">✶</span>
                <span>Handpicked textures & palettes</span>
              </div>
            </div>
          </div>

          <div className="w-full space-y-4 md:space-y-5 delay-1 fade-in-up">
            <div className="project-thumb h-40 sm:h-48 md:h-56">
              <div className="thumb-pattern"></div>
              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <div className="flex items-center justify-between">
                  <span className="project-label">
                    <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent-sage)]"></span>
                    Featured concept
                  </span>
                  <span className="badge-soft">Boho Case Study</span>
                </div>
                <div className="backdrop-blur-sm bg-[rgba(63,52,42,0.58)] text-[0.78rem] text-[color:#fdf8f4] px-3 py-2.5 rounded-2xl max-w-[260px] shadow-lg">
                  <div className="uppercase tracking-[0.24em] text-[0.68rem] mb-0.5">Studio Sunspell</div>
                  Slow, earthy storytelling for a lifestyle photographer. Creamy typography, terracotta gradients, and gentle scroll reveals.
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-[0.8rem] text-[color:var(--muted-ink)]">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[color:var(--accent-terracotta-soft)]"></span>
                <span>Based in your browser, working everywhere</span>
              </div>
              <div className="flex gap-2">
                <span className="skill-pill bg-[rgba(228,211,193,0.55)]">Web Design</span>
                <span className="skill-pill bg-[rgba(155,170,161,0.4)]">Art Direction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero