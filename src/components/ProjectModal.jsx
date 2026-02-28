import React, { useState } from 'react'

const ProjectModal = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  // This would be connected to the Projects component in a full implementation
  const closeModal = () => {
    setIsOpen(false)
    setSelectedProject(null)
  }

  if (!isOpen) return null

  return (
    <div className={`modal-backdrop ${isOpen ? 'open' : ''}`} onClick={closeModal}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-display">Project Details</h3>
            <button 
              onClick={closeModal}
              className="w-8 h-8 rounded-full bg-[rgba(63,52,42,0.1)] flex items-center justify-center hover:bg-[rgba(63,52,42,0.2)] transition-colors"
            >
              ×
            </button>
          </div>
          
          {selectedProject && (
            <div>
              <h4 className="text-lg mb-2">{selectedProject.title}</h4>
              <p className="text-[color:var(--muted-ink)] mb-4">{selectedProject.summary}</p>
              
              <div className="space-y-2">
                {selectedProject.details?.map((detail, index) => (
                  <p key={index} className="text-sm text-[color:var(--muted-ink)]">• {detail}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectModal