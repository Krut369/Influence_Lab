import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Timeline.css";

gsap.registerPlugin(ScrollTrigger);

interface Milestone {
  year: string;
  title: string;
  desc: string;
  color: string;
}

interface TimelineProps {
  milestones: Milestone[];
}

export default function Timeline({ milestones }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Duplicate milestones once to enable seamless infinite looping marquee
  const doubleMilestones = [...milestones, ...milestones];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // 1. Reveal entrance animations on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          once: true,
        },
      });

      // Animate horizontal axis line drawing
      tl.fromTo(
        ".timeline-axis-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power2.out", transformOrigin: "left center" }
      );

      // Animate connection lines
      tl.fromTo(
        ".timeline-connector",
        { scaleY: 0 },
        { scaleY: 1, duration: 0.5, ease: "power2.out", stagger: 0.05 },
        "-=0.6"
      );

      // Animate arrowhead scale
      tl.fromTo(
        ".timeline-arrow",
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)", stagger: 0.05 },
        "-=0.4"
      );

      // Animate concentric marker rings
      tl.fromTo(
        ".timeline-marker, .timeline-halo",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)", stagger: 0.04 },
        "-=0.5"
      );

      // Animate milestone circular cards revealing
      tl.fromTo(
        ".timeline-bubble-card",
        { opacity: 0, y: (i) => (i % 2 === 1 ? -40 : 40), scale: 0.7 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power4.out", stagger: 0.05 },
        "-=0.6"
      );

      // 2. Seamless infinite moving/marquee animation using GSAP
      const scrollContainer = container.querySelector(".timeline-horizontal-scroll") as HTMLElement;
      const track = container.querySelector(".timeline-track-container") as HTMLElement;

      if (scrollContainer && track) {
        // Loop distance is exactly half the total scrollable track width
        const trackWidth = track.scrollWidth;
        const loopDistance = trackWidth / 2;

        const loop = gsap.fromTo(track,
          { x: 0 },
          {
            x: -loopDistance,
            duration: 35, // Smooth slow pacing for horizontal movie reel effect
            ease: "none",
            repeat: -1,
          }
        );

        // Pause scroll animation on hover so the user can easily read card descriptions
        const onMouseEnter = () => loop.pause();
        const onMouseLeave = () => loop.play();

        scrollContainer.addEventListener("mouseenter", onMouseEnter);
        scrollContainer.addEventListener("mouseleave", onMouseLeave);

        return () => {
          loop.kill();
          scrollContainer.removeEventListener("mouseenter", onMouseEnter);
          scrollContainer.removeEventListener("mouseleave", onMouseLeave);
        };
      }
    }, container);

    return () => ctx.revert();
  }, [milestones]);

  return (
    <div className="timeline-section-wrapper" ref={containerRef}>
      {/* Title block matching the reference visual */}
      <div className="timeline-header-block">
        <h3 className="timeline-header-title">OUR JOURNEY</h3>
        <div className="timeline-header-color-bar">
          <div className="bar-segment segment-purple" />
          <div className="bar-segment segment-green" />
          <div className="bar-segment segment-blue" />
          <div className="bar-segment segment-teal" />
        </div>
      </div>

      {/* Horizontal Timeline Track */}
      <div className="timeline-horizontal-scroll">
        <div className="timeline-track-container">
          {/* Axis Line with Multi-stop Gradient */}
          <div className="timeline-axis-line">
            <div className="timeline-axis-glow-dot" />
          </div>

          {doubleMilestones.map((m, i) => {
            const isTop = i % 2 === 1;
            return (
              <div
                key={`${m.year}-${i}`}
                className="timeline-col"
                style={{ "--m-color": m.color } as React.CSSProperties}
              >
                {/* Concentric Outer Dashed Halo Ring */}
                <div className="timeline-halo" />

                {/* Concentric Inner Ring (Marker Dot on Axis) */}
                <div className="timeline-marker">
                  <div className="timeline-marker-inner" />
                </div>

                {/* Connector Line and Arrowhead */}
                {isTop ? (
                  <>
                    <div className="timeline-connector is-top" />
                    <div className="timeline-arrow is-top" />
                  </>
                ) : (
                  <>
                    <div className="timeline-connector is-bottom" />
                    <div className="timeline-arrow is-bottom" />
                  </>
                )}

                {/* Circular Card Bubble */}
                <div className={`timeline-bubble-card ${isTop ? "is-top" : "is-bottom"}`}>
                  <div className="timeline-card-year">{m.year}</div>
                  <h4 className="timeline-card-title">{m.title}</h4>
                  <p className="timeline-card-desc">{m.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Responsive Vertical Timeline for Mobile */}
      <div className="timeline-vertical-mobile">
        <div className="mobile-axis-line" />
        {milestones.map((m) => (
          <div
            key={m.year}
            className="mobile-node"
            style={{ "--m-color": m.color } as React.CSSProperties}
          >
            {/* Left Dot Indicator */}
            <div className="mobile-marker-wrap">
              <div className="mobile-halo" />
              <div className="mobile-marker">
                <div className="mobile-marker-inner" />
              </div>
            </div>
            
            {/* Content Card */}
            <div className="mobile-card">
              <div className="mobile-card-year">{m.year}</div>
              <h4 className="mobile-card-title">{m.title}</h4>
              <p className="mobile-card-desc">{m.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

