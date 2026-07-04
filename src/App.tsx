import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./App.css";

import Navigation from "./components/layout/Navigation";
import Hero from "./components/sections/Hero/Hero";
import TheProblem from "./components/sections/TheProblem/TheProblem";
import About from "./components/sections/About/About";
import Services from "./components/sections/Services/Services";
import FeaturedWork from "./components/sections/FeaturedWork/FeaturedWork";
import Testimonials from "./components/sections/Testimonials/Testimonials";
import Results from "./components/sections/Results/Results";
import TheFuture from "./components/sections/TheFuture/TheFuture";
import TrustBar from "./components/sections/TrustBar/TrustBar";
import FinalCTA from "./components/sections/FinalCTA/FinalCTA";
import Footer from "./components/layout/Footer";
import BackgroundAnimation from "./components/ui/BackgroundAnimation";
import ConsultationModal from "./components/ui/ConsultationModal";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timecode, setTimecode] = useState("00:00:00:00");

  useEffect(() => {
    // Dynamic Timecode (24fps camera counter)
    let frames = 0;
    let seconds = 0;
    let minutes = 0;
    let hours = 0;

    const interval = setInterval(() => {
      frames++;
      if (frames >= 24) {
        frames = 0;
        seconds++;
        if (seconds >= 60) {
          seconds = 0;
          minutes++;
          if (minutes >= 60) {
            minutes = 0;
            hours++;
          }
        }
      }
      const pad = (n: number) => n.toString().padStart(2, "0");
      setTimecode(
        `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`,
      );
    }, 41.67);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true);
    window.addEventListener("open-consultation", handleOpenModal);
    return () =>
      window.removeEventListener("open-consultation", handleOpenModal);
  }, []);

  useEffect(() => {
    // ---- Lenis Smooth Scroll ----
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    const ctx = gsap.context(() => {
      // ---- Hero Cinematic Scroll Effects ----
      // Video scales down as user scrolls
      gsap.to(".hero-bg-video", {
        scale: 0.85,
        borderRadius: "24px",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "80% top",
          scrub: 1.5,
        },
      });

      // Letterbox bars appear
      gsap.to(".hero-letterbox", {
        height: "5vh",
        scrollTrigger: {
          trigger: ".hero",
          start: "30% top",
          end: "80% top",
          scrub: 1,
        },
      });

      // Hero content fades
      gsap.to(".hero-content", {
        y: -60,
        opacity: 0.2,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "80% top",
          scrub: 1,
        },
      });

      // ---- Parallax on hero orbs ----
      gsap.to(".hero-orb-1", {
        y: -150,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(".hero-orb-2", {
        y: -80,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-orb-3", {
        y: -200,
        x: -50,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });

      // ---- Section Parallax Orbs ----
      const sections = document.querySelectorAll(".section");
      sections.forEach((section) => {
        const orbs = section.querySelectorAll(".hero-orb, .final-cta-orb");
        orbs.forEach((orb, i) => {
          gsap.to(orb, {
            y: i % 2 === 0 ? -80 : 80,
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });
      });
    });

    // ---- Magnetic Repulsion on Hero Stats (Desktop only) ----
    const heroStats = document.querySelectorAll(".hero-stat");
    const handleMouseMove = (e: MouseEvent) => {
      heroStats.forEach((stat) => {
        const rect = (stat as HTMLElement).getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distX = e.clientX - centerX;
        const distY = e.clientY - centerY;
        const distance = Math.sqrt(distX * distX + distY * distY);

        if (distance < 200) {
          const force = (200 - distance) / 200;
          const moveX = -(distX * force * 0.15);
          const moveY = -(distY * force * 0.15);
          gsap.to(stat, {
            x: moveX,
            y: moveY,
            duration: 0.5,
            ease: "power2.out",
          });
        } else {
          gsap.to(stat, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.5)",
          });
        }
      });
    };

    if (!isTouchDevice) {
      document.addEventListener("mousemove", handleMouseMove);
    }

    // Cleanup
    return () => {
      lenis.destroy();
      ctx.revert();
      if (!isTouchDevice) {
        document.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  return (
    <>
      <BackgroundAnimation />

      {/* Camera rule of thirds grid overlay */}
      <div className="camera-grid" />

      {/* Viewfinder HUD Overlays (within letterbox bars) */}
      <div className="letterbox-bar letterbox-bar--top">
        <div className="hud-content hud-content--top">
          <div className="hud-rec">
            <span className="hud-rec-dot"></span>REC
          </div>
          <div className="hud-format">24 FPS</div>
          <div className="hud-battery">85% [▰▰▰▱]</div>
        </div>
      </div>
      <div className="letterbox-bar letterbox-bar--bottom">
        <div className="hud-content hud-content--bottom">
          <div className="hud-timecode">TC {timecode}</div>
          <div className="hud-settings">
            ISO 800 &nbsp; F/2.8 &nbsp; 1/50s &nbsp; 5600K
          </div>
          <div className="hud-aspect">2.35:1</div>
        </div>
      </div>

      {/* Film Grain Overlay */}
      <div className="film-grain" />

      {/* Navigation */}
      <Navigation />

      {/* Story Container */}
      <main className="story-container">
        {/* Act I — The Opening Frame */}
        <Hero />

        {/* Act I.V — Trust & Credentials */}
        <TrustBar />

        {/* Act II — The Problem */}
        <TheProblem />

        {/* Act III — Our Story */}
        <About />

        {/* Act IV — Services */}
        <Services />

        {/* Act V — Featured Work */}
        <FeaturedWork />

        {/* Act VI — Behind The Scenes
        <BehindTheScenes /> */}

        {/* Act VII — Client Voices */}
        <Testimonials />

        {/* Act VIII — Impact */}
        <Results />

        {/* Act XI — The Future */}
        <TheFuture />

        {/* Act XII — The Final Frame */}
        <FinalCTA />

        {/* End Credits */}
        <Footer />
      </main>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
