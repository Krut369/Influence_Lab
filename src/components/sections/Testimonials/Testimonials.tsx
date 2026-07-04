import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Testimonials.css";

gsap.registerPlugin(ScrollTrigger);

const clientTestimonials = [
  {
    name: "John Doe",
    company: "Vanguard Media",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&fit=crop&q=80",
    text: "I knew I was going to get great service, but this went above and beyond my expectations."
  },
  {
    name: "Asa Walter",
    company: "TechFlow Inc.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&fit=crop&q=80",
    text: "This is the best thing that happened to my small business. They re-branded, re-organized and re-vamped my company in no time."
  },
  {
    name: "Zahid Miles",
    company: "Apex Innovations",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&fit=crop&q=80",
    text: "They are great. They did exactly what I needed. The friendly chaps are a real problem solvers. Loved working with them."
  },
  {
    name: "Casper Leigh",
    company: "Pinnacle Creative",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&fit=crop&q=80",
    text: "Awesome services. I am really happy to be here because of their services. I will continue to use their services in the future."
  },
  {
    name: "Cian R",
    company: "Sovereign Studio",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&fit=crop&q=80",
    text: "By far the best team I've worked with. Their efficiency and attention to detail is outstanding."
  }
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(2); // Highlighted active card index
  
  const rotationObj = useRef({ angle: 0 });
  const scrollAngleOffset = useRef<number>(0);
  const animRef = useRef<gsap.core.Tween | null>(null);

  // Configuration for fanning ALL 5 cards side-by-side in the front arc
  const spacing = 0.58; // Spacing in radians (~33 degrees)
  const span = 5 * spacing; // Total span for 5 cards (~2.9 radians / 166 degrees)
  const halfSpan = span / 2;

  const updateCarousel = () => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0) return;

    const R = 420; // Radius (wider spacing to push fanned cards side-by-side across the screen)
    const currentAngle = rotationObj.current.angle + scrollAngleOffset.current;

    cards.forEach((card, i) => {
      // Calculate wrapped loop angle
      let cardAngle = (i * spacing) + currentAngle;
      cardAngle = ((cardAngle + halfSpan) % span + span) % span - halfSpan;

      // Calculate 3D coordinates
      const x = Math.sin(cardAngle) * R;
      const z = (Math.cos(cardAngle) - 1) * R;
      const rotY = cardAngle * (180 / Math.PI);
      const cosVal = Math.cos(cardAngle);

      // We boost the card opacity so all 5 cards in the front arc remain highly visible
      const opacity = cosVal > 0 ? Math.min(1, cosVal * 1.6) : 0;
      const scale = cosVal > 0 ? 0.85 + (cosVal * 0.15) : 0.85;

      gsap.set(card, {
        x: x,
        z: z,
        scale: scale,
        rotationY: rotY,
        opacity: opacity,
        pointerEvents: cosVal > 0.3 ? "auto" : "none",
        zIndex: Math.round((cosVal + 1) * 10)
      });
    });
  };

  const centerCard = (i: number) => {
    setActiveIndex(i);
    animRef.current?.pause();

    // Kill active tweens of rotationObj to prevent animations stack-up
    gsap.killTweensOf(rotationObj.current);

    // Calculate shortest path target angle to center card i
    let targetAngle = -i * spacing;
    const current = rotationObj.current.angle;
    const diff = ((targetAngle - current) + halfSpan) % span - halfSpan;
    targetAngle = current + diff;

    // Smoothly transition carousel to center the selected card
    gsap.to(rotationObj.current, {
      angle: targetAngle,
      duration: 1.2,
      ease: "power3.out",
      onUpdate: updateCarousel,
      onComplete: () => {
        rotationObj.current.angle = targetAngle % span;
        // Delay auto-rotate resumption
        gsap.delayedCall(3.5, () => {
          animRef.current?.play();
        });
      }
    });
  };

  useEffect(() => {
    // Reveal container
    gsap.fromTo(
      ".testimonials-main-card",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".testimonials-main-card",
          start: "top 85%",
          once: true
        }
      }
    );

    // Setup initial positions
    updateCarousel();

    // Infinite slow rotation tween
    animRef.current = gsap.to(rotationObj.current, {
      angle: span, // Rotate by one full span loop
      duration: 35, // Speed of loop rotation
      ease: "none",
      repeat: -1,
      onUpdate: updateCarousel
    });

    // Scroll trigger for scroll-linked sway rotation
    const scrollTrigger = ScrollTrigger.create({
      trigger: ".testimonials-cards-slider",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.5,
      onUpdate: (self) => {
        // Dynamic sway offset linked to viewport scroll
        scrollAngleOffset.current = self.progress * (Math.PI / 2.5);
        updateCarousel();
      }
    });

    // Pause auto-rotation on mouse hover
    const track = document.querySelector(".testimonials-cards-slider");
    const onMouseEnter = () => animRef.current?.pause();
    const onMouseLeave = () => {
      if (!gsap.isTweening(rotationObj.current)) {
        animRef.current?.play();
      }
    };

    track?.addEventListener("mouseenter", onMouseEnter);
    track?.addEventListener("mouseleave", onMouseLeave);

    return () => {
      animRef.current?.kill();
      scrollTrigger.kill();
      track?.removeEventListener("mouseenter", onMouseEnter);
      track?.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <section className="testimonials-section" id="testimonials" ref={sectionRef}>
      <div className="testimonials-container">
        {/* White container block */}
        <div className="testimonials-main-card">
          <div className="testimonials-giant-quote">“</div>
          <h2>What our Clients say!</h2>
          <div className="testimonials-underline" />
        </div>

        {/* Testimonial Cards Overlay Track */}
        <div className="testimonials-cards-slider">
          {clientTestimonials.map((t, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={t.name}
                ref={(el) => { cardsRef.current[idx] = el }}
                className={`testimonial-card ${isActive ? "is-active" : ""}`}
                onClick={() => centerCard(idx)}
              >
                <div className="testimonial-card-rating">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="star-icon">★</span>
                  ))}
                </div>
                
                <div className="testimonial-card-quote-wrap">
                  <span className="testimonial-card-quote-mark open">“</span>
                  <p className="testimonial-card-text">{t.text}</p>
                  <span className="testimonial-card-quote-mark close">”</span>
                </div>

                <div className="testimonial-card-author">
                  <img
                    className="testimonial-card-avatar"
                    src={t.avatar}
                    alt={t.name}
                    loading="lazy"
                  />
                  <div className="testimonial-author-meta">
                    <h4>{t.name}</h4>
                    <span className="testimonial-company">{t.company}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered CTA line */}
        <div className="testimonials-footer-cta reveal" style={{ textAlign: 'center', marginTop: '6rem' }}>
          <a
            href="#contact"
            className="btn btn-outline hero-cta-magnetic"
            onClick={(e) => {
              e.preventDefault()
              document
                .querySelector('#contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span className="btn-text">Join our clients</span>
            <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
