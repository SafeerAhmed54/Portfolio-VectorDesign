import React, { useState } from 'react'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: "Studio Sunspell",
      subtitle: "Boho lifestyle photography portfolio",
      role: "Art Direction · Web Design · Front-end",
      summary: "A soft, immersive portfolio for a lifestyle photographer, designed to feel like golden hour on a Sunday. Gentle scroll reveals, layered textures, and a warm terracotta + cream palette.",
      details: [
        "Custom section transitions that mimic turning pages in a photo album.",
        "Grid-based galleries that reflow beautifully on mobile without losing hierarchy.",
        "Story-first layout: copy and imagery are woven together in short, breathable sections."
      ],
      palette: ["#fdf3ea", "#d18b5b", "#9baaa1", "#3f342a"],
      tags: ["Web", "Photography", "Boho"],
      category: "web ui",
      projectTag: "Case study — Web",
      badge: "Sun-drenched"
    },
    {
      id: 2,
      title: "Desert Bloom Studio",
      subtitle: "Branded UI for a ceramicist",
      role: "Brand · UI · Interaction",
      summary: "A tactile, ceramic-inspired interface for a small-batch pottery studio. Rounded shapes, clay glazes as gradients, and gentle microinteractions.",
      details: [
        "Custom cursor that changes based on hover states to mimic clay tools.",
        "Product gallery with 360° view functionality for ceramic pieces.",
        "Earthy color system derived from actual clay and glaze samples."
      ],
      palette: ["#f4ede4", "#c49b7a", "#8b6f47", "#2d2520"],
      tags: ["UI", "Brand", "Ceramics"],
      category: "ui brand",
      projectTag: "Case study — UI",
      badge: "Tactile"
    }
  ]

  const filters = ['all', 'web', 'ui', 'brand', 'illustration']

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => 
        project.category.includes(activeFilter)
      )

  return (
    <section id="projects" className="section-shell mb-9 md:mb-12">
      <div className="section-inner">
        <div className="section-title-wrap mb-4 md:mb-5">
          <div>
            <div className="section-kicker mb-2">Selected work</div>
            <h2 className="text-xl md:text-2xl">Sun-washed, interactive case studies.</h2>
          </div>
          <p className="max-w-xs text-[0.9rem] text-[color:var(--muted-ink)]">
            Filter by focus and click into a project to peek at the details.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-5">
          {filters.map(filter => (
            <button 
              key={filter}
              className={`chip ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-5">
          {filteredProjects.map(project => (
            <article key={project.id} className="project-card" data-category={project.category}>
              <div className="flex items-center justify-between mb-3">
                <span className="project-tag">{project.projectTag}</span>
                <span className="badge-soft">{project.badge}</span>
              </div>
              <div className="mb-3">
                <h3 className="text-lg mb-1">{project.title}</h3>
                <p className="text-[0.9rem] text-[color:var(--muted-ink)]">
                  {project.summary}
                </p>
              </div>
              <div className="project-thumb h-28 mb-3">
                <div className="thumb-pattern"></div>
                <div className="absolute inset-0 flex items-end justify-between px-3 py-2">
                  <div className="flex gap-2">
                    {project.palette.map((color, index) => (
                      <div 
                        key={index}
                        className="w-6 h-6 rounded-full border border-[rgba(63,52,42,0.12)]"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                  </div>
                  <div className="thumb-overlay"></div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[0.78rem] text-[color:var(--muted-ink)]">
                <div className="flex gap-1.5">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-label">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <span>View details</span>
                  <span>↗</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects