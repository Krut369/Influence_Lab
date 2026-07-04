import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Results.css";

gsap.registerPlugin(ScrollTrigger);

const results = [
  {
    number: 250,
    prefix: "+",
    suffix: "%",
    label: "Engagement Increase",
    context: "Brand Campaign",
    circular: true,
    percentage: 82,
    color: "#B08968", // Camel
    glowColor: "rgba(176, 137, 104, 0.15)",
  },
  {
    number: 10,
    prefix: "",
    suffix: "M+",
    label: "Views Generated",
    context: "Product Launch",
    circular: false,
    color: "#7A5C3E", // Espresso
    glowColor: "rgba(122, 92, 62, 0.15)",
    visual: "bars",
  },
  {
    number: 100,
    prefix: "",
    suffix: "+",
    label: "Projects Delivered",
    context: "Event Coverage",
    circular: false,
    color: "#D6C6A7", // Champagne
    glowColor: "rgba(214, 198, 167, 0.15)",
    visual: "wave",
  },
  {
    number: 150,
    prefix: "+",
    suffix: "%",
    label: "Growth Rate",
    context: "Social Campaign",
    circular: true,
    percentage: 69,
    color: "#B08968", // Camel
    glowColor: "rgba(176, 137, 104, 0.15)",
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
        ".results-header h2",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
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
      <div className="results-container">
        <div className="results-header">
          <h2>Results That Matter.</h2>
        </div>

        <div className="results-grid">
          {results.map((r) => (
            <div
              key={r.label}
              className="result-card"
              style={
                {
                  "--card-accent": r.color,
                  "--card-glow-color": r.glowColor,
                } as React.CSSProperties
              }
            >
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
                        { "--accent-rgb": "122, 92, 62" } as React.CSSProperties
                      }
                    >
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "40%",
                            "--bar-delay": "0.1s",
                          } as React.CSSProperties
                        }
                      />
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "65%",
                            "--bar-delay": "0.2s",
                          } as React.CSSProperties
                        }
                      />
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "50%",
                            "--bar-delay": "0.3s",
                          } as React.CSSProperties
                        }
                      />
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "85%",
                            "--bar-delay": "0.4s",
                          } as React.CSSProperties
                        }
                      />
                      <div
                        className="growth-bar"
                        style={
                          {
                            "--bar-height": "100%",
                            "--bar-delay": "0.5s",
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
              <div className="result-label">{r.label}</div>
              <div className="result-context">{r.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
