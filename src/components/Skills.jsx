import React, { useState } from 'react'

const Skills = () => {
  const [openSkill, setOpenSkill] = useState(null)

  const skillCategories = [
    {
      id: 1,
      title: "Design & Art Direction",
      skills: ["Visual Identity", "Typography", "Color Theory", "Layout Design", "Brand Strategy", "Art Direction"]
    },
    {
      id: 2,
      title: "Web Development",
      skills: ["React", "JavaScript", "CSS/SCSS", "HTML5", "Responsive Design", "Performance Optimization"]
    },
    {
      id: 3,
      title: "Tools & Workflow",
      skills: ["Figma", "Adobe Creative Suite", "Git", "Vite", "Tailwind CSS", "Framer Motion"]
    }
  ]

  const toggleSkill = (skillId) => {
    setOpenSkill(openSkill === skillId ? null : skillId)
  }

  return (
    <section id="skills" className="section-shell mb-9 md:mb-12">
      <div className="section-inner">
        <div className="section-title-wrap mb-5 md:mb-6">
          <div>
            <div className="section-kicker mb-2">Skills & expertise</div>
            <h2 className="text-xl md:text-2xl">A blend of design intuition and technical craft.</h2>
          </div>
          <p className="max-w-sm text-[0.9rem] text-[color:var(--muted-ink)]">
            Click to explore the tools and techniques that bring these boho-minimal experiences to life.
          </p>
        </div>

        <div className="space-y-3">
          {skillCategories.map(category => (
            <div 
              key={category.id}
              className="skills-row"
              data-open={openSkill === category.id}
              onClick={() => toggleSkill(category.id)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-[color:var(--ink)]">{category.title}</h3>
                <span className="text-[color:var(--muted-ink)] text-sm">
                  {openSkill === category.id ? '−' : '+'}
                </span>
              </div>
              
              {openSkill === category.id && (
                <div className="skills-grid">
                  {category.skills.map(skill => (
                    <div key={skill} className="skill-pill">
                      {skill}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills