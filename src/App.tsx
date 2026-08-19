import { useState, useEffect, useRef, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./App.css";

import Navigation from "./components/layout/Navigation";
import Hero from "./components/sections/Hero/Hero";
import TheProblem from "./components/sections/TheProblem/TheProblem";
import About from "./components/sections/About/About";

// Below-the-fold components code-split lazily for faster initial paint
const Services = lazy(() => import("./components/sections/Services/Services"));
const FeaturedWork = lazy(
  () => import("./components/sections/FeaturedWork/FeaturedWork"),
);
const Testimonials = lazy(
  () => import("./components/sections/Testimonials/Testimonials"),
);
const Results = lazy(() => import("./components/sections/Results/Results"));
const TheFuture = lazy(
  () => import("./components/sections/TheFuture/TheFuture"),
);
const FinalCTA = lazy(() => import("./components/sections/FinalCTA/FinalCTA"));
const Footer = lazy(() => import("./components/layout/Footer"));

import BackgroundAnimation from "./components/ui/BackgroundAnimation";
import ConsultationModal from "./components/ui/ConsultationModal";
import VideoLaunchScreen from "./components/ui/VideoLaunchScreen";

gsap.registerPlugin(ScrollTrigger);
export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(() => {
    // Only show launch screen if it's the first time in this browser session
    return !sessionStorage.getItem("influence_lab_launched");
  });
  const [startSiteAnimation, setStartSiteAnimation] = useState(() => {
    // If it's already launched, start animations immediately
    return !!sessionStorage.getItem("influence_lab_launched");
  });

  useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true);
    window.addEventListener("open-consultation", handleOpenModal);
    return () =>
      window.removeEventListener("open-consultation", handleOpenModal);
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.classList.add("loading-active");
      document.documentElement.classList.add("loading-active");
    } else {
      document.body.classList.remove("loading-active");
      document.documentElement.classList.remove("loading-active");
    }
    return () => {
      document.body.classList.remove("loading-active");
      document.documentElement.classList.remove("loading-active");
    };
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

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

    const ctx = gsap.context(() => {
      // ---- Hero Cinematic Scroll Effects ----
      const heroVideo = document.querySelector(
        ".hero-bg-video",
      ) as HTMLVideoElement;
      if (heroVideo) {
        gsap.to(heroVideo, {
          scale: 1.15,
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Staggered letters/text fades in container
      const headlines = document.querySelectorAll(".reveal");
      headlines.forEach((headline) => {
        gsap.fromTo(
          headline,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headline,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    });

    // Cleanup
    return () => {
      lenis.destroy();
      ctx.revert();
    };
  }, [isLoading]);

  return (
    <>
      {/* Background Interactive Mesh Layer */}
      <BackgroundAnimation />

      {/* Film Grain Overlay */}
      <div className="film-grain" />

      {/* Navigation */}
      <Navigation startAnimation={startSiteAnimation} />

      {/* Story Container */}
      <main className="story-container">
        {/* Act I — The Opening Frame */}
        <Hero startAnimation={startSiteAnimation} />

        {/* Act II — The Problem */}
        <TheProblem />

        {/* Act III — Our Story */}
        <About />

        <Suspense fallback={null}>
          {/* Act IV — Services */}
          <Services />

          {/* Act V — Featured Work */}
          <FeaturedWork />

          {/* Act VII — Client Voices */}
          <Testimonials />

          {/* Act VIII — Impact */}
          {/* <Results /> */}

          {/* Act XI — The Future */}
          <TheFuture />

          {/* Act XII — The Final Frame */}
          <FinalCTA />

          {/* End Credits */}
          <Footer />
        </Suspense>
      </main>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {isLoading && (
        <VideoLaunchScreen
          onStartExit={() => setStartSiteAnimation(true)}
          onComplete={() => {
            sessionStorage.setItem("influence_lab_launched", "true");
            setIsLoading(false);
          }}
        />
      )}
    </>
  );
}
