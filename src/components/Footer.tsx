import { FaInstagram, FaYoutube, FaXTwitter, FaLinkedinIn, FaFacebookF } from 'react-icons/fa6'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socials = [
    { name: 'Instagram', icon: <FaInstagram size={18} /> },
    { name: 'YouTube', icon: <FaYoutube size={18} /> },
    { name: 'LinkedIn', icon: <FaLinkedinIn size={18} /> },
    { name: 'Twitter', icon: <FaXTwitter size={18} /> },
    { name: 'Facebook', icon: <FaFacebookF size={18} /> },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/logo.png" alt="Influence Lab" className="footer-logo-img" />
            </div>
            <p>
              Premium visual storytelling and media production company. We transform
              ideas into powerful visual experiences that influence people.
            </p>
            <div className="footer-socials">
              {socials.map((social) => (
                <a key={social.name} href="#" className="footer-social" aria-label={social.name}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              {['About', 'Services', 'Work', 'Process', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}><a href={`#${link.toLowerCase()}`}>{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {['Video Production', 'Photography', 'Live Broadcasting', 'Drone Cinematography', 'Motion Graphics', 'Branding'].map((s) => (
                <li key={s}><a href="#services">{s}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@influencelab.co">hello@influencelab.co</a></li>
              <li><a href="tel:+919876543210">+91 98765 43210</a></li>
              <li><a href="#">WhatsApp Us</a></li>
              <li style={{ marginTop: 'var(--space-md)', color: 'rgba(255,255,255,0.4)', fontSize: 'var(--text-xs)' }}>
                Mumbai, India
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Influence Lab. All rights reserved.</p>
          <p>Crafted with ✦ for visual storytellers</p>
        </div>
      </div>
    </footer>
  )
}
