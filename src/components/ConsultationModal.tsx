import { useState, useEffect, useRef } from 'react'

interface ConsultationModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [name, setName] = useState('')
  const [number, setNumber] = useState('')
  const [email, setEmail] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const dropdownRef = useRef<HTMLDivElement>(null)

  const categories = [
    'Cinematic Video Editing',
    'Film & Commercial Production',
    'Photography',
    'Live Broadcasting',
    'Drone Cinematography',
    'Motion Graphics',
    'Branding & Design',
    'Social Media Content',
    'Digital Marketing'
  ]

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setName('')
      setNumber('')
      setEmail('')
      setSelectedCategories([])
      setMessage('')
      setSubmitStatus('idle')
      setErrorMessage('')
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const toggleCategory = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(item => item !== cat))
    } else {
      setSelectedCategories([...selectedCategories, cat])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          number,
          email,
          categories: selectedCategories,
          message
        })
      })

      const result = await res.json()
      if (res.ok && result.success) {
        setSubmitStatus('success')
      } else {
        setSubmitStatus('error')
        setErrorMessage(result.error || 'Failed to submit request. Please try again.')
      }
    } catch (err: any) {
      setSubmitStatus('error')
      setErrorMessage('Network error. Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="consultation-modal-overlay">
      <div className="consultation-modal-card" data-lenis-prevent>
        <button className="consultation-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        {submitStatus === 'success' ? (
          <div className="consultation-modal-success">
            <div className="success-icon">✓</div>
            <h3>Consultation Booked!</h3>
            <p>Thank you for reaching out. Our team will get back to you shortly.</p>
            <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '1.5rem', width: '100%' }}>
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="consultation-form">
            <h3>Book A Consultation</h3>
            <p className="form-subtitle">Let’s discuss how we can bring your creative vision to life.</p>

            <div className="form-group">
              <label>Full Name *</label>
              <input 
                type="text" 
                required 
                placeholder="Enter your name" 
                value={name} 
                onChange={e => setName(e.target.value)} 
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input 
                  type="tel" 
                  required 
                  placeholder="Enter your contact number" 
                  value={number} 
                  onChange={e => setNumber(e.target.value)} 
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input 
                  type="email" 
                  required 
                  placeholder="Enter your email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                />
              </div>
            </div>

            <div className="form-group" ref={dropdownRef}>
              <label>Select Services Needed *</label>
              <div 
                className={`custom-select-trigger ${dropdownOpen ? 'open' : ''}`} 
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span className="selected-text">
                  {selectedCategories.length === 0 
                    ? 'Choose services (Select Multiple)' 
                    : `${selectedCategories.length} selected: ${selectedCategories.join(', ')}`}
                </span>
                <span className="arrow-icon">▼</span>
              </div>
              {dropdownOpen && (
                <div className="custom-select-options" data-lenis-prevent>
                  {categories.map(cat => {
                    const isChecked = selectedCategories.includes(cat)
                    return (
                      <div 
                        key={cat} 
                        className={`custom-select-option ${isChecked ? 'selected' : ''}`}
                        onClick={() => toggleCategory(cat)}
                      >
                        <div className="checkbox-box">
                          {isChecked && <span className="checkmark">✓</span>}
                        </div>
                        <span>{cat}</span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Additional Project Details</label>
              <textarea 
                rows={4} 
                placeholder="Tell us a bit about your project goals, timelines, or requirements..."
                value={message} 
                onChange={e => setMessage(e.target.value)}
              />
            </div>

            {submitStatus === 'error' && (
              <div className="form-error-msg">
                ⚠️ {errorMessage}
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary form-submit-btn" 
              disabled={isSubmitting || selectedCategories.length === 0}
            >
              {isSubmitting ? 'Sending Request...' : 'Submit Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
