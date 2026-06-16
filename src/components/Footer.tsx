export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="nav-logo-dot" />
              INFLUENCE LAB
            </div>
            <p>
              Premium visual storytelling and media production company. We transform
              ideas into powerful visual experiences that influence people.
            </p>
            <div className="footer-socials">
              {['IG', 'YT', 'LI', 'TW', 'FB'].map((social) => (
                <a key={social} href="#" className="footer-social" aria-label={social}>
                  {social}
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
              <li><a href="tel:+918140003690">+91 81400 03690</a></li>
              <li><a href="tel:+917359799779">+91 73597 99779</a></li>
              <li><a href="https://wa.me/918140003690" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></li>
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
