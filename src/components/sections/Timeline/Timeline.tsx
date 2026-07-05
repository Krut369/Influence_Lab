import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lightbulb, Flag, TrendingUp, Rocket } from "lucide-react";
import "./Timeline.css";

gsap.registerPlugin(ScrollTrigger);

interface Milestone {
  year: string;
  title: string;
  desc: string;
  color: string;
  icon?: string;
}

interface TimelineProps {
  milestones: Milestone[];
}

function getIcon(iconName?: string) {
  switch (iconName) {
    case "lightbulb":
      return <Lightbulb className="timeline-icon-svg" />;
    case "flag":
      return <Flag className="timeline-icon-svg" />;
    case "chart":
      return <TrendingUp className="timeline-icon-svg" />;
    case "rocket":
      return <Rocket className="timeline-icon-svg" />;
    default:
      return <Lightbulb className="timeline-icon-svg" />;
  }
}

export default function Timeline({ milestones }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Reveal entrance animations on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          once: true,
        },
      });

      // Animate camera wrap
      tl.fromTo(
        ".timeline-camera-wrap",
        { opacity: 0, x: -40, scale: 0.95 },
        { opacity: 0.9, x: 0, scale: 1, duration: 1.2, ease: "power3.out" }
      );

      // Animate concentric rings
      tl.fromTo(
        ".concentric-circle",
        { scale: 0.3, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4, ease: "power2.out", stagger: 0.08 },
        "-=0.9"
      );

      // Animate horizontal axis line drawing
      tl.fromTo(
        ".timeline-axis-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power2.out", transformOrigin: "left center" },
        "-=1.0"
      );

      // Animate connection lines
      tl.fromTo(
        ".timeline-connector",
        { scaleY: 0 },
        { scaleY: 1, duration: 0.6, ease: "power2.out", stagger: 0.08 },
        "-=0.7"
      );

      // Animate concentric marker rings
      tl.fromTo(
        ".timeline-marker, .timeline-halo",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.06 },
        "-=0.6"
      );

      // Animate milestone circular cards revealing
      tl.fromTo(
        ".timeline-bubble-card",
        { opacity: 0, y: (i) => (i % 2 === 0 ? -40 : 40), scale: 0.75 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out", stagger: 0.08 },
        "-=0.7"
      );
    }, container);

    return () => ctx.revert();
  }, [milestones]);

  return (
    <div className="timeline-section-wrapper" ref={containerRef}>
      {/* Title block matching the reference visual */}
      <div className="timeline-header-block">
        <h3 className="timeline-header-eyebrow">OUR JOURNEY</h3>
        <div className="timeline-header-divider">
          <div className="divider-line" />
          <div className="divider-dot" />
          <div className="divider-line" />
        </div>
        <h2 className="timeline-main-heading">
          A Journey Built on Vision,<br />
          <span className="serif-italic-accent">Driven by Impact.</span>
        </h2>
        <p className="timeline-subheading">
          From a simple idea to a creative force, our journey has been about
          pushing boundaries, telling powerful stories, and making a real difference
          for brands and audiences around the world.
        </p>
      </div>

      {/* Horizontal Timeline Track Container */}
      <div className="timeline-horizontal-scroll">
        <div className="timeline-track-container">
          
          {/* Concentric Circles radiating from the camera lens */}
          <div className="timeline-concentric-circles">
            <div className="concentric-circle circle-1" />
            <div className="concentric-circle circle-2" />
            <div className="concentric-circle circle-3" />
            <div className="concentric-circle circle-4" />
            <div className="concentric-circle circle-5" />
            <div className="concentric-circle circle-6" />
            <div className="concentric-circle circle-7" />
            <div className="concentric-circle circle-8" />
          </div>

          {/* Camera Tripod Silhouette Overlay on the left */}
          <div className="timeline-camera-wrap">
            <svg viewBox="0 0 160 300" className="camera-tripod-svg" xmlns="http://www.w3.org/2000/svg">
              <path d="M30,85 L65,85 L65,95 L95,95 L105,100 L105,125 L95,130 L65,130 L65,140 L30,140 Z" fill="currentColor" opacity="0.85" />
              <rect x="65" y="105" width="20" height="15" fill="currentColor" opacity="0.9" />
              <line x1="75" y1="105" x2="75" y2="120" stroke="var(--bg-start)" strokeWidth="1.5" />
              <path d="M20,65 L30,85 L30,140 L20,160 Z" fill="currentColor" opacity="0.75" />
              <rect x="75" y="60" width="25" height="18" rx="2" fill="currentColor" opacity="0.85" />
              <path d="M82,78 L82,85 L88,85 L88,78" fill="currentColor" />
              <path d="M50,85 L50,72 L85,72 L85,85" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.85" />
              <rect x="40" y="143" width="55" height="5" rx="1" fill="currentColor" opacity="0.9" />
              <path d="M55,148 L85,148 L80,165 L60,165 Z" fill="currentColor" opacity="0.95" />
              <path d="M80,155 L125,175" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85" />
              <path d="M63,165 L25,290" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
              <path d="M77,165 L115,290" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
              <path d="M70,165 L70,290" stroke="currentColor" strokeWidth="3" opacity="0.8" />
              <path d="M43,225 L97,225" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
              <path d="M53,225 L70,195 L87,225" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85" />
              <circle cx="28" cy="112" r="3" fill="var(--light-purple)" />
            </svg>
            <div className="camera-lens-glow" />
          </div>

          {/* Axis Line across the timeline */}
          <div className="timeline-axis-line" />

          {/* Milestones list mapped horizontally */}
          <div className="timeline-milestones-list">
            {milestones.map((m, i) => {
              const isTop = i % 2 === 0;
              return (
                <div
                  key={`${m.title}-${i}`}
                  className="timeline-col"
                  style={{ "--m-color": m.color } as React.CSSProperties}
                >
                  {/* Concentric Outer Dashed Halo Ring */}
                  <div className="timeline-halo" />

                  {/* Concentric Inner Ring (Marker Dot on Axis) */}
                  <div className="timeline-marker">
                    <div className="timeline-marker-inner" />
                  </div>

                  {/* Connector Line */}
                  <div className={`timeline-connector ${isTop ? "is-top" : "is-bottom"}`} />

                  {/* Circular Card Bubble */}
                  <div className={`timeline-bubble-card ${isTop ? "is-top" : "is-bottom"}`}>
                    <div className="timeline-card-icon-wrap">
                      {getIcon(m.icon)}
                    </div>
                    {m.year && <div className="timeline-card-year">{m.year}</div>}
                    <h4 className="timeline-card-title">{m.title}</h4>
                    <p className="timeline-card-desc">{m.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Responsive Vertical Timeline for Mobile */}
      <div className="timeline-vertical-mobile">
        <div className="mobile-axis-line" />
        <div className="mobile-nodes-list">
          {milestones.map((m, i) => (
            <div
              key={`${m.title}-${i}`}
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
                <div className="mobile-card-icon-wrap">
                  {getIcon(m.icon)}
                </div>
                {m.year && <div className="mobile-card-year">{m.year}</div>}
                <h4 className="mobile-card-title">{m.title}</h4>
                <p className="mobile-card-desc">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

