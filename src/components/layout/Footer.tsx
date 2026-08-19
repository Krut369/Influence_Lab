import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveal for all footer blocks when entering the viewport
      gsap.fromTo(
        [".footer-cinematic-line", ".footer-credits-header", ".footer-brand", ".footer-col", ".footer-bottom"],
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".footer",
            start: "top 90%", // Reveal when top of footer reaches 90% of screen height
            once: true
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer">
      <div className="container">
        {/* Giant Cinematic Text */}
        <div className="footer-cinematic-header">
          <h2 className="footer-cinematic-line">LET'S BUILD</h2>
          <h2 className="footer-cinematic-line">SOMETHING</h2>
          <h2 className="footer-cinematic-line headline-accent">EXTRAORDINARY</h2>
        </div>

        {/* Top Signature Credits Header */}
        <div className="footer-credits-header">
          <span className="footer-credits-label">A Production By</span>
          <div className="footer-logo">
            <span className="footer-logo-dot" />
            INFLUENCE LAB
          </div>
        </div>

        {/* 4-Column Footer Grid */}
        <div className="footer-grid">
          <div className="footer-brand">
            <p>
              Premium visual storytelling and media production company. We transform
              ideas into powerful visual experiences that influence people.
            </p>
            <div className="footer-socials">
              {['IG', 'YT', 'LI', 'TW', 'FB'].map((social) => {
                const socialIcons: Record<string, React.ReactNode> = {
                  IG: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  ),
                  YT: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.388.511a3.002 3.002 0 0 0-2.11 2.107A30.12 30.12 0 0 0 0 12c0 2.217.164 4.443.486 5.837a3.002 3.002 0 0 0 2.11 2.107c1.883.511 9.388.511 9.388.511s7.505 0 9.388-.511a3.002 3.002 0 0 0 2.11-2.107A30.12 30.12 0 0 0 24 12a30.12 30.12 0 0 0-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  ),
                  LI: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                      <path d="M16 8a6 6 0 0 0-6 6v7h4v-7a2 2 0 0 1 2-2 2 2 0 0 1 2 2v7h-4v-7a6 6 0 0 0-6-6z" />
                    </svg>
                  ),
                  TW: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                  FB: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.55.45-1 1-1h2V2h-3c-2.21 0-4 1.79-4 4v2z" />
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
                <li key={link}><a href={`#${link.toLowerCase()}`}>{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Links */}
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {['Video Production', 'Photography', 'Live Broadcasting', 'Drone Cinematography', 'Motion Graphics', 'Branding'].map((s) => (
                <li key={s}><a href="#services">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact links */}
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:Influence.lab36@gmail.com">Influence.lab36@gmail.com</a></li>
              <li><a href="tel:+918140003690">+91 81400 03690</a></li>
              {/* <li><a href="tel:+917359799779">+91 73597 99779</a></li> */}
              <li><a href="https://wa.me/918140003690" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></li>
              <li className="contact-city">Anand, Gujarat, India</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <p>© {currentYear} Influence Lab. All rights reserved.</p>
          <p>Crafted with ✦ for visual storytellers</p>
        </div>
      </div>
    </footer>
  );
}
