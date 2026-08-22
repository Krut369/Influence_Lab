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
  const isHovered = useRef(false);

  const updateCarousel = () => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0) return;

    const N = clientTestimonials.length;

    cards.forEach((card, i) => {
      // Calculate shortest path offset in a wrapping infinite loop
      let offset = i - activeIndex;
      while (offset > N / 2) offset -= N;
      while (offset < -N / 2) offset += N;

      const cardWidth = 295; // width (270px) + gap (25px)
      const x = offset * cardWidth;
      const scale = offset === 0 ? 1.0 : 0.9;
      const opacity = Math.abs(offset) <= 2 ? (offset === 0 ? 1 : 0.75) : 0.25;
      const zIndex = offset === 0 ? 10 : 5;

      gsap.to(card, {
        x: x,
        z: offset === 0 ? 0 : -80, // slightly back for 3D depth
        scale: scale,
        rotationY: offset * -15, // slight angle curved side-by-side design
        opacity: opacity,
        pointerEvents: offset === 0 ? "auto" : "none",
        zIndex: zIndex,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto"
      });
    });
  };

  const centerCard = (i: number) => {
    setActiveIndex(i);
  };

  // Trigger positions update when activeIndex changes
  useEffect(() => {
    updateCarousel();
  }, [activeIndex]);

  useEffect(() => {
    // Reveal container entrance animation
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

    // Initial positions setup
    updateCarousel();

    // Auto play interval
    const interval = setInterval(() => {
      if (!isHovered.current) {
        setActiveIndex((prev) => (prev + 1) % clientTestimonials.length);
      }
    }, 4500);

    const track = document.querySelector(".testimonials-cards-slider");
    const onMouseEnter = () => { isHovered.current = true; };
    const onMouseLeave = () => { isHovered.current = false; };

    track?.addEventListener("mouseenter", onMouseEnter);
    track?.addEventListener("mouseleave", onMouseLeave);

    return () => {
      clearInterval(interval);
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
          <h2>
            What our Clients <span className="headline-accent">say!</span>
          </h2>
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
