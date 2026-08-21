import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Timeline from "../Timeline/Timeline";
import "./About.css";

// Interface for CAPCUT vector shapes mapping
interface ElementData {
  type: string;
  id?: string;
  cx?: number;
  cy?: number;
  r?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  rx?: number;
  ry?: number;
  d?: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  points?: string;
  stroke?: string;
  strokeWidth?: number;
  strokeDasharray?: string;
  strokeDashoffset?: string;
  strokeLinecap?: "round" | "inherit" | "butt" | "square" | undefined;
  strokeLinejoin?: "round" | "inherit" | "miter" | "bevel" | undefined;
  fill?: string;
  opacity?: number;
  className?: string;
}

interface AnimationData {
  name: string;
  viewBox: string;
  elements: ElementData[];
}

import discoverAnim from "../../../animations/discover.json";
import strategyAnim from "../../../animations/strategy.json";
import productionAnim from "../../../animations/production.json";
import postProductionAnim from "../../../animations/post-production.json";
import deliveryAnim from "../../../animations/delivery.json";

const animationMap: Record<string, AnimationData> = {
  discover: discoverAnim as AnimationData,
  strategy: strategyAnim as AnimationData,
  production: productionAnim as AnimationData,
  postProduction: postProductionAnim as AnimationData,
  delivery: deliveryAnim as AnimationData,
};

function FeatureAnimation({ name }: { name: string }) {
  const animData = animationMap[name];
  if (!animData) return null;

  return (
    <svg
      viewBox={animData.viewBox}
      className="feature-anim-svg"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      {animData.elements.map((el, index) => {
        const elementKey = el.id || index;
        const commonProps = {
          id: el.id,
          stroke: "currentColor",
          strokeWidth: el.strokeWidth ? el.strokeWidth * 1.5 : 2.5,
          strokeDasharray: el.strokeDasharray,
          strokeDashoffset: el.strokeDashoffset,
          fill: el.fill === "none" ? "none" : "currentColor",
          opacity: el.opacity,
          className: `${el.className || ""} active-play`,
        };

        switch (el.type) {
          case "circle":
            return <circle key={elementKey} cx={el.cx} cy={el.cy} r={el.r} {...commonProps} />;
          case "rect":
            return (
              <rect
                key={elementKey}
                x={el.x}
                y={el.y}
                width={el.width}
                height={el.height}
                rx={el.rx}
                ry={el.ry}
                {...commonProps}
              />
            );
          case "path":
            return (
              <path
                key={elementKey}
                d={el.d}
                strokeLinecap={el.strokeLinecap}
                strokeLinejoin={el.strokeLinejoin}
                {...commonProps}
              />
            );
          case "line":
            return (
              <line
                key={elementKey}
                x1={el.x1}
                y1={el.y1}
                x2={el.x2}
                y2={el.y2}
                {...commonProps}
              />
            );
          case "polygon":
            return <polygon key={elementKey} points={el.points} {...commonProps} />;
          default:
            return null;
        }
      })}
    </svg>
  );
}

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "2010",
    title: "Founded",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    color: "#7A5C3E"
  },
  {
    year: "2026",
    title: "Expansion",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    color: "#B08968"
  },
  {
    year: "2019",
    title: "Milestone Year",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    color: "#D6C6A7"
  },
  {
    year: "2027",
    title: "Strategic Shift",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    color: "#5E4730"
  },
  {
    year: "2021",
    title: "Global Scale",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    color: "#9E866D"
  },
  {
    year: "2031",
    title: "Future Vision",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    color: "#C5B392"
  },
  {
    year: "2024",
    title: "Modern Era",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    color: "#8C6D53"
  }
];

const features = [
  { animName: "production", label: "Cinematic Quality" },
  { animName: "delivery", label: "Live Broadcasting" },
  { animName: "discover", label: "Photography" },
  { animName: "strategy", label: "Brand Strategy" },
  { animName: "postProduction", label: "Digital-First" },
  { animName: "strategy", label: "Results-Driven" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left video card slide up entrance
      gsap.fromTo(
        ".about-image-wrap",
        { opacity: 0, scale: 0.95, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-grid",
            start: "top 75%",
            once: true
          }
        }
      );

      // Right text details stagger entrance reveals
      gsap.fromTo(
        [".about-content h2", ".about-divider", ".about-text p", ".about-feature"],
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-grid",
            start: "top 75%",
            once: true
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section act-about" id="about" ref={sectionRef}>
      <div className="about-bg">
        <div className="about-gradient-1" />
        <div className="about-gradient-2" />
      </div>
      <div className="container">
        <div className="about-grid">
          {/* Left Column Video Player */}
          <div className="about-image-wrap">
            <video
              className="about-image"
              src="/All Scenes.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
            <div className="about-image-overlay" />
            <div className="about-image-float">
              <div className="hero-stat-number">5+</div>
              <div className="hero-stat-label">Years of Excellence</div>
            </div>
          </div>

          {/* Right Column Core Messaging */}
          <div className="about-content">
            <h2>
              We Don't Just Create Content.{" "}
              <span className="headline-accent">We Create Impact.</span>
            </h2>
            <div className="about-divider">
              <span className="about-divider-line"></span>
              <span className="about-divider-diamond"></span>
              <span className="about-divider-line"></span>
            </div>
            <div className="about-text">
              <p>
                Influence Lab is a premium visual storytelling and media
                production company. We believe in the power of visual narratives
                to transform brands, inspire audiences, and create lasting
                impact.
              </p>
              <p>
                From cinematic films and live broadcasts to photography, design,
                and digital storytelling — every project is crafted with
                intention, precision, and creative excellence. We are the team
                behind campaigns that move people.
              </p>
            </div>

            {/* 3-Column Features Grid */}
            <div className="about-features">
              {features.map((f) => (
                <div key={f.label} className="about-feature">
                  <span className="about-feature-icon">
                    <FeatureAnimation name={f.animName} />
                  </span>
                  <span className="about-feature-label">{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Infographic Timeline Component */}
        {/* <Timeline milestones={milestones} /> */}
      </div>
    </section>
  );
}
