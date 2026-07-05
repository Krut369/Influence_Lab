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
    text: "I believe I was going to get a great service, but they went above and beyond my expectations."
  },
  {
    name: "Ava Walter",
    company: "TaskFlow Inc.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&fit=crop&q=80",
    text: "This is the best place I've been around for my small business. They're beyond the expectations of a normal company in no time."
  },
  {
    name: "Zahid Miles",
    company: "Alpha Innovations",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&fit=crop&q=80",
    text: "They are great. They did exactly what I needed. The final result was exceptional in every aspect. Loved working with them."
  },
  {
    name: "Casper Lurigh",
    company: "Pinnacle Creations",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&fit=crop&q=80",
    text: "Awesome service. I am really happy to be here because of their services. I will purchase more in the future."
  },
  {
    name: "Cian R",
    company: "SevenSight Studio",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&fit=crop&q=80",
    text: "By far the best team I've worked with. The matter is everything related to detail is outstanding."
  }
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(2); // Zahid Miles is active by default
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

      const cardWidth = 320; // card width + gap spacing
      const x = offset * cardWidth;
      const scale = offset === 0 ? 1.06 : 0.94;
      const opacity = Math.abs(offset) <= 2 ? (offset === 0 ? 1 : 0.65) : 0;
      const zIndex = offset === 0 ? 10 : 5;

      gsap.to(card, {
        x: x,
        scale: scale,
        opacity: opacity,
        pointerEvents: offset === 0 ? "auto" : "none",
        zIndex: zIndex,
        duration: 0.7,
        ease: "power3.out",
        overwrite: "auto"
      });
    });
  };

  const centerCard = (i: number) => {
    setActiveIndex(i);
  };

  useEffect(() => {
    updateCarousel();
  }, [activeIndex]);

  useEffect(() => {
    // Reveal container entrance animation
    gsap.fromTo(
      ".testimonials-header-block, .testimonials-cards-slider",
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testimonials-cards-slider",
          start: "top 80%",
          once: true
        }
      }
    );

    // Initial positioning setup
    updateCarousel();

    // Auto play interval
    const interval = setInterval(() => {
      if (!isHovered.current) {
        setActiveIndex((prev) => (prev + 1) % clientTestimonials.length);
      }
    }, 5000);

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
      
      {/* Background Concentric Circles on the left */}
      <div className="testimonials-bg-circles">
        <div className="testimonials-circle circle-1" />
        <div className="testimonials-circle circle-2" />
        <div className="testimonials-circle circle-3" />
        <div className="testimonials-circle circle-4" />
      </div>

      {/* Dot matrix decorative asset on the right */}
      <div className="testimonials-dot-matrix" />

      {/* Giant quotation mark in header */}
      <div className="testimonials-giant-quote-header">“</div>

      <div className="testimonials-container">
        
        {/* Header Block directly on background */}
        <div className="testimonials-header-block">
          <div className="testimonials-header-eyebrow-wrap">
            <span className="eyebrow-line" />
            <h3 className="testimonials-header-eyebrow">CLIENT TESTIMONIALS</h3>
            <span className="eyebrow-line" />
          </div>
          <h2 className="testimonials-main-heading">
            What our <span className="title-accent-wrapper">Clients<span className="accent-underline"></span></span> say!
          </h2>
        </div>

        {/* Testimonial Cards Slider */}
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
                {/* Star rating */}
                <div className="testimonial-card-rating">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="star-icon">★</span>
                  ))}
                </div>
                
                {/* Quote wrap with inline marks */}
                <div className="testimonial-card-quote-wrap">
                  <span className="testimonial-card-quote-mark open">“</span>
                  <p className="testimonial-card-text">{t.text}</p>
                  <span className="testimonial-card-quote-mark close">”</span>
                </div>

                {/* Author block */}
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

        {/* Carousel Pagination Dots */}
        <div className="testimonials-dots-nav">
          {clientTestimonials.map((_, idx) => (
            <button
              key={idx}
              className={`testimonials-dot ${idx === activeIndex ? "is-active" : ""}`}
              onClick={() => centerCard(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>

        {/* Join our clients CTA */}
        <div className="testimonials-footer-cta reveal">
          <a
            href="#contact"
            className="btn btn-outline hero-cta-magnetic"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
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
