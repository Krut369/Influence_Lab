import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, MessageCircle, Heart } from "lucide-react";
import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveal for all footer blocks when entering the viewport
      gsap.fromTo(
        [".footer-cinematic-line", ".footer-header-divider", ".footer-header-sub", ".footer-credits-brand-wrap", ".footer-brand", ".footer-col", ".footer-bottom"],
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".footer",
            start: "top 85%",
            once: true
          }
        }
      );

      // Float background HUD shapes
      gsap.fromTo(
        ".footer-shape",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 0.35,
          scale: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer",
            start: "top 85%",
            once: true
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer">
      
      {/* Background spotlights */}
      <div className="footer-bg-lights">
        <div className="footer-aurora" />
        <div className="footer-aurora footer-aurora-2" />
      </div>

      {/* Floating background HUD shapes matching 'The Future' section */}
      <div className="footer-shapes">
        
        {/* HUD 1: Viewfinder Aperture Reticle (Left middle) */}
        <div className="footer-shape footer-shape-1">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="42" stroke="var(--primary-purple)" strokeWidth="0.75" strokeDasharray="4,4" fill="none" />
            <circle cx="50" cy="50" r="32" stroke="var(--light-purple)" strokeWidth="1.5" fill="none" opacity="0.8" />
            <line x1="50" y1="5" x2="50" y2="95" stroke="var(--primary-purple)" strokeWidth="0.5" strokeDasharray="2,3" opacity="0.4" />
            <line x1="5" y1="50" x2="95" y2="50" stroke="var(--primary-purple)" strokeWidth="0.5" strokeDasharray="2,3" opacity="0.4" />
            <rect x="46" y="46" width="8" height="8" stroke="var(--light-purple)" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        {/* HUD 2: Holographic core nodes (Right bottom) */}
        <div className="footer-shape footer-shape-2">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="28" stroke="var(--primary-purple)" strokeWidth="1" fill="none" />
            <circle cx="50" cy="50" r="8" fill="var(--light-purple)" />
            <line x1="50" y1="50" x2="50" y2="15" stroke="var(--primary-purple)" strokeWidth="1.25" strokeDasharray="3,3" />
            <line x1="50" y1="50" x2="80" y2="68" stroke="var(--primary-purple)" strokeWidth="1.25" strokeDasharray="3,3" />
            <line x1="50" y1="50" x2="20" y2="68" stroke="var(--primary-purple)" strokeWidth="1.25" strokeDasharray="3,3" />
            <circle cx="50" cy="15" r="4" fill="var(--primary-purple)" />
            <circle cx="80" cy="68" r="4" fill="var(--light-purple)" />
            <circle cx="20" cy="68" r="4" fill="var(--primary-purple)" />
          </svg>
        </div>

        {/* HUD 3: Frequency waveform (Right top) */}
        <div className="footer-shape footer-shape-3">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="44" stroke="var(--primary-purple)" strokeWidth="0.75" fill="none" opacity="0.25" />
            <path d="M 15 50 Q 32.5 15, 50 50 T 85 50" stroke="var(--light-purple)" strokeWidth="1.75" fill="none" />
            <path d="M 15 50 Q 32.5 85, 50 50 T 85 50" stroke="var(--soft-purple)" strokeWidth="1.25" fill="none" />
            <circle cx="50" cy="50" r="2.5" fill="var(--soft-purple)" />
          </svg>
        </div>

        {/* HUD 4: Cybernetic Orbit Grid (Left bottom) */}
        <div className="footer-shape footer-shape-4">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect x="24" y="24" width="52" height="52" rx="8" stroke="var(--primary-purple)" strokeWidth="1.25" fill="none" opacity="0.8" />
            <rect x="32" y="32" width="36" height="36" rx="6" stroke="var(--light-purple)" strokeWidth="1" strokeDasharray="3,2" fill="none" opacity="0.7" />
            <circle cx="50" cy="50" r="14" stroke="var(--primary-purple)" strokeWidth="1" fill="none" opacity="0.5" />
            <circle cx="50" cy="50" r="3" fill="var(--light-purple)" />
          </svg>
        </div>
      </div>

      <div className="container">
        
        {/* Giant Cinematic Text Block */}
        <div className="footer-cinematic-header">
          <h2 className="footer-cinematic-line">LET'S BUILD</h2>
          <h2 className="footer-cinematic-line">SOMETHING</h2>
          <h2 className="footer-cinematic-line headline-accent">EXTRAORDINARY</h2>
          
          {/* Visual divider line with diamond dot */}
          <div className="footer-header-divider">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>

          {/* Core short description */}
          <p className="footer-header-sub">
            Premium visual storytelling and media production company.
            <br />
            We transform ideas into powerful visual experiences that influence people.
          </p>

          {/* Sub signature credits */}
          <div className="footer-credits-brand-wrap">
            <span className="credits-brand-eyebrow">A PRODUCTION BY</span>
            <h4 className="credits-brand-name">• INFLUENCE LAB •</h4>
          </div>
        </div>

        {/* Multi-Column Footer Grid */}
        <div className="footer-grid">
          
          {/* Column 1: Brand details and social icons */}
          <div className="footer-brand">
            <p className="footer-brand-text">
              Premium visual storytelling and
              <br />
              media production company.
              <br />
              We transform ideas into powerful
              <br />
              visual experiences that
              <br />
              influence people.
            </p>
            <div className="footer-socials">
              {['IG', 'YT', 'LI', 'TW', 'FB'].map((social) => {
                const socialIcons: Record<string, React.ReactNode> = {
                  IG: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  ),
                  YT: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.388.511a3.002 3.002 0 0 0-2.11 2.107A30.12 30.12 0 0 0 0 12c0 2.217.164 4.443.486 5.837a3.002 3.002 0 0 0 2.11 2.107c1.883.511 9.388.511 9.388.511s7.505 0 9.388-.511a3.002 3.002 0 0 0 2.11-2.107A30.12 30.12 0 0 0 24 12a30.12 30.12 0 0 0-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  ),
                  LI: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                      <path d="M16 8a6 6 0 0 0-6 6v7h4v-7a2 2 0 0 1 2-2 2 2 0 0 1 2 2v7h-4v-7a6 6 0 0 0-6-6z"/>
                    </svg>
                  ),
                  TW: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  ),
                  FB: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.55.45-1 1-1h2V2h-3c-2.21 0-4 1.79-4 4v2z"/>
                    </svg>
                  ),
                }
                return (
                  <a key={social} href="#" className="footer-social" aria-label={social}>
                    {socialIcons[social] || social}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              {['About', 'Services', 'Work', 'Process', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Links */}
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {['Video Production', 'Photography', 'Live Broadcasting', 'Drone Cinematography', 'Motion Graphics', 'Branding'].map((s) => (
                <li key={s}>
                  <a href="#services" onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                  }}>{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact details with icons */}
          <div className="footer-col contact-col">
            <h4>Contact</h4>
            <ul>
              <li className="contact-item">
                <Mail className="contact-icon" />
                <a href="mailto:hello@influencelab.co">hello@influencelab.co</a>
              </li>
              <li className="contact-item">
                <Phone className="contact-icon" />
                <a href="tel:+918140003690">+91 81400 03690</a>
              </li>
              <li className="contact-item">
                <Phone className="contact-icon" />
                <a href="tel:+917359797979">+91 73597 97979</a>
              </li>
              <li className="contact-item">
                <MessageCircle className="contact-icon" />
                <a href="https://wa.me/918140003690" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
              </li>
              <li className="contact-item">
                <MapPin className="contact-icon" />
                <span className="contact-city">Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Credits Bar */}
        <div className="footer-bottom">
          <p>© {currentYear} Influence Lab. All rights reserved.</p>
          <p className="crafted-credits">
            Crafted with <Heart className="footer-heart-icon" /> for visual storytellers
          </p>
        </div>
      </div>
    </footer>
  );
}
