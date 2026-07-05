import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Results.css";

gsap.registerPlugin(ScrollTrigger);

const results = [
  {
    number: 249,
    prefix: "+",
    suffix: "%",
    label: "Engagement Increase",
    context: "Brand Campaign",
    circular: true,
    percentage: 75,
    color: "#B08968", // Camel
    glowColor: "rgba(176, 137, 104, 0.12)",
  },
  {
    number: 9,
    prefix: "",
    suffix: "M+",
    label: "Views Generated",
    context: "Product Launch",
    circular: false,
    highlighted: true,
    color: "#B08968", // Camel
    glowColor: "rgba(176, 137, 104, 0.18)",
    visual: "bars",
  },
  {
    number: 99,
    prefix: "",
    suffix: "+",
    label: "Projects Delivered",
    context: "Event Coverage",
    circular: false,
    color: "#B08968", // Camel
    glowColor: "rgba(176, 137, 104, 0.12)",
    visual: "wave",
  },
  {
    number: 149,
    prefix: "+",
    suffix: "%",
    label: "Growth Rate",
    context: "Social Campaign",
    circular: true,
    percentage: 65,
    color: "#B08968", // Camel
    glowColor: "rgba(176, 137, 104, 0.12)",
  },
];

function AnimatedCounter({
  target,
  prefix,
  suffix,
  active,
}: {
  target: number;
  prefix: string;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2.2,
      ease: "power2.out",
      onUpdate: () => {
        setCount(Math.floor(obj.val));
      },
      onComplete: () => {
        setCount(target);
        if (elementRef.current) {
          gsap.fromTo(
            elementRef.current,
            { scale: 1 },
            { scale: 1.12, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" }
          );
        }
      },
    });
  }, [active, target]);

  return (
    <span ref={elementRef} style={{ display: "inline-block" }}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

function CircularProgress({
  active,
  percentage,
  color,
}: {
  active: boolean;
  percentage: number;
  color: string;
}) {
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (!active) return;
    const circle = circleRef.current;
    if (!circle) return;

    const radius = 52;
    const circumference = 2 * Math.PI * radius; // ~326.72

    // Set dasharray & init dashoffset
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;

    const targetOffset = circumference - (circumference * percentage) / 100;

    gsap.to(circle, {
      strokeDashoffset: targetOffset,
      duration: 2.0,
      ease: "power2.out",
      delay: 0.1,
    });
  }, [active, percentage]);

  return (
    <svg
      className="circular-progress-svg"
      viewBox="0 0 140 140"
      width="140"
      height="140"
    >
      {/* Background Track Circle */}
      <circle
        cx="70"
        cy="70"
        r="52"
        stroke={color}
        strokeWidth="8"
        fill="transparent"
        opacity="0.08"
      />
      {/* Animated Active Circle */}
      <circle
        ref={circleRef}
        cx="70"
        cy="70"
        r="52"
        stroke={color}
        strokeWidth="8"
        fill="transparent"
        strokeLinecap="round"
        transform="rotate(-90 70 70)"
      />
    </svg>
  );
}

export default function Results() {
  const [active, setActive] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(
        [".results-eyebrow", ".results-header h2", ".results-divider"],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".results-header",
            start: "top 85%",
            once: true,
          },
        },
      );

      // Cards reveal stagger
      gsap.fromTo(
        ".result-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".results-grid",
            start: "top 85%",
            once: true,
            onEnter: () => setActive(true), // Triggers counter & graph animations
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className={`results-section ${active ? "active" : ""}`}
      id="results"
      ref={sectionRef}
    >
      {/* Background decoration rings on left, grid on right */}
      <div className="results-decorations">
        <div className="results-deco-left">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="20" cy="50" r="30" stroke="var(--primary-purple)" strokeWidth="0.5" fill="none" opacity="0.12" />
            <circle cx="20" cy="50" r="42" stroke="var(--primary-purple)" strokeWidth="0.5" fill="none" opacity="0.08" />
            <circle cx="20" cy="50" r="54" stroke="var(--primary-purple)" strokeWidth="0.5" strokeDasharray="3,3" fill="none" opacity="0.06" />
          </svg>
        </div>
        <div className="results-deco-right">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="results-dot-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.75" fill="var(--primary-purple)" opacity="0.12" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#results-dot-grid)" />
          </svg>
        </div>
      </div>

      <div className="results-container">
        <div className="results-header">
          <span className="results-eyebrow">
            <span className="eyebrow-line" />
            OUR IMPACT
            <span className="eyebrow-line" />
          </span>
          <h2>
            Results <span className="headline-accent">That Matter.</span>
          </h2>
          {/* Section visual divider line with diamond */}
          <div className="results-divider">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>
        </div>

        <div className="results-grid">
          {results.map((r) => (
            <div
              key={r.label}
              className={`result-card ${r.highlighted ? "highlighted" : ""}`}
              style={
                {
                  "--card-accent": r.color,
                  "--card-glow-color": r.glowColor,
                } as React.CSSProperties
              }
            >
              {r.highlighted && <span className="highlight-tag" />}

              {r.circular ? (
                <div className="circular-progress-container">
                  <CircularProgress
                    active={active}
                    percentage={r.percentage ?? 0}
                    color={r.color}
                  />
                  <div className="circular-counter">
                    <AnimatedCounter
                      target={r.number}
                      prefix={r.prefix}
                      suffix={r.suffix}
                      active={active}
                    />
                  </div>
                </div>
              ) : (
                <>
                  {r.visual === "bars" ? (
                    <div
                      className="growth-bars-visual"
                      style={
                        { "--accent-rgb": "176, 137, 104" } as React.CSSProperties
                      }
                    >
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "35%",
                            "--bar-delay": "0.1s",
                          } as React.CSSProperties
                        }
                      />
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "55%",
                            "--bar-delay": "0.2s",
                          } as React.CSSProperties
                        }
                      />
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "75%",
                            "--bar-delay": "0.3s",
                          } as React.CSSProperties
                        }
                      />
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "100%",
                            "--bar-delay": "0.4s",
                          } as React.CSSProperties
                        }
                      />
                    </div>
                  ) : (
                    <div className="wave-graph-visual">
                      <svg viewBox="0 0 160 60" width="100%" height="100%">
                        <path
                          className="wave-graph-path"
                          d="M 10 45 Q 40 15 80 35 T 150 15"
                          fill="none"
                          stroke={r.color}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                        <circle
                          className="wave-graph-pulse"
                          cx="150"
                          cy="15"
                          r="5"
                          fill={r.color}
                        />
                      </svg>
                    </div>
                  )}

                  <div className="result-number-only">
                    <AnimatedCounter
                      target={r.number}
                      prefix={r.prefix}
                      suffix={r.suffix}
                      active={active}
                    />
                  </div>
                </>
              )}

              {/* Short horizontal divider line above label */}
              <div className="result-card-divider" />

              <div className="result-label">{r.label}</div>
              <div className="result-context">{r.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
