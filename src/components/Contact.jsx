import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="section-shell mb-9 md:mb-12">
      <div className="section-inner">
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-8 md:gap-10">
          <div>
            <div className="section-kicker mb-2">Let's connect</div>
            <h2 className="text-xl md:text-2xl mb-4">Ready to create something beautiful together?</h2>
            <p className="text-[0.95rem] text-[color:var(--muted-ink)] mb-6">
              Whether you're looking for a complete portfolio redesign or just want to chat about boho-minimal aesthetics, 
              I'd love to hear from you.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[0.9rem] text-[color:var(--muted-ink)]">
                <span className="w-8 h-8 rounded-full bg-[rgba(228,211,193,0.6)] flex items-center justify-center text-sm">✉</span>
                <span>hello@bohostudio.com</span>
              </div>
              <div className="flex items-center gap-3 text-[0.9rem] text-[color:var(--muted-ink)]">
                <span className="w-8 h-8 rounded-full bg-[rgba(155,170,161,0.4)] flex items-center justify-center text-sm">◐</span>
                <span>Usually responds within 24 hours</span>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <a href="#" className="pill-link bg-[rgba(253,248,244,0.9)] border-[rgba(63,52,42,0.2)] text-[color:var(--ink)]">
                Instagram
                <span className="text-xs">↗</span>
              </a>
              <a href="#" className="pill-link bg-[rgba(253,248,244,0.9)] border-[rgba(63,52,42,0.2)] text-[color:var(--ink)]">
                Dribbble
                <span className="text-xs">↗</span>
              </a>
            </div>
          </div>

          <div className="contact-card p-6 md:p-8">
            <div className="contact-inner">
              <h3 className="text-lg mb-4 text-[#fdf8f4]">Send a message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="input-field"
                    rows="4"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="primary-btn w-full justify-center">
                  Send message
                  <span className="text-sm">→</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact