import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const results = [
  {
    number: 230,
    prefix: "+",
    suffix: "%",
    label: "Engagement Increase",
    context: "Brand Campaign",
    circular: true,
    percentage: 100,
    color: '#D6C6A7',
    glowColor: 'rgba(214, 198, 167, 0.15)',
  },
  {
    number: 10,
    prefix: "",
    suffix: "M+",
    label: "Views Generated",
    context: "Product Launch",
    circular: false,
    percentage: 0,
    color: '#B08968',
    glowColor: 'rgba(176, 137, 104, 0.15)',
  },
  {
    number: 100,
    prefix: "",
    suffix: "+",
    label: "Projects Delivered",
    context: "Event Coverage",
    circular: false,
    percentage: 0,
    color: '#7A5C3E',
    glowColor: 'rgba(122, 92, 62, 0.15)',
  },
  {
    number: 158,
    prefix: "+",
    suffix: "%",
    label: "Growth Rate",
    context: "Social Campaign",
    circular: true,
    percentage: 69,
    color: '#D6C6A7',
    glowColor: 'rgba(214, 198, 167, 0.15)',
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

  useEffect(() => {
    if (!active) return;
    const duration = 2500; // Exactly 2.5 seconds
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out quad
      const easeProgress = progress * (2 - progress);

      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(update);
  }, [active, target]);

  return (
    <span>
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

    const radius = 60;
    const circumference = 2 * Math.PI * radius; // ~376.99

    // Set dasharray & init dashoffset
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;

    // Animate dashoffset over 2.5 seconds matching the counter
    const targetOffset = circumference - (circumference * percentage) / 100;

    gsap.to(circle, {
      strokeDashoffset: targetOffset,
      duration: 2.5,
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
        r="60"
        stroke={color}
        strokeWidth="6"
        fill="transparent"
        opacity="0.08"
      />
      {/* Animated Active Circle */}
      <circle
        ref={circleRef}
        cx="70"
        cy="70"
        r="60"
        stroke={color}
        strokeWidth="6"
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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(true);
            const reveals = entry.target.querySelectorAll(".reveal");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("revealed"), i * 100);
            });
            const cards = entry.target.querySelectorAll(".result-card");
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = "1";
                (card as HTMLElement).style.transform = "translateY(0)";
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.3 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section results" id="results" ref={sectionRef}>
      <div className="container">
        <div
          style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}
        >
          <h2 className="reveal">
            Results That <span className="headline-accent">Matter.</span>
          </h2>
        </div>

        <div className="results-grid">
          {results.map((r, i) => (
            <div
              key={r.label}
              className="result-card"
              style={{
                opacity: 0,
                transform: "translateY(50px)",
                transition:
                  "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
                transitionDelay: `${i * 0.15}s`,
                '--card-accent': r.color,
                '--card-glow-color': r.glowColor,
              } as React.CSSProperties}
            >
              {r.circular ? (
                <div className="circular-progress-container">
                  <CircularProgress active={active} percentage={r.percentage} color={r.color} />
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
                <div className="result-number-only">
                  <AnimatedCounter
                    target={r.number}
                    prefix={r.prefix}
                    suffix={r.suffix}
                    active={active}
                  />
                </div>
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
