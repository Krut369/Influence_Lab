import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./VideoLaunchScreen.css";

interface VideoLaunchScreenProps {
  onComplete: () => void;
  onStartExit?: () => void;
}

export default function VideoLaunchScreen({ onComplete, onStartExit }: VideoLaunchScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isExiting, setIsExiting] = useState(false);

  const handleExit = () => {
    if (isExiting) return;
    setIsExiting(true);

    if (onStartExit) {
      onStartExit();
    }

    // Fade out skip control quickly
    gsap.to(".skip-button", {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    });

    // Cinematic Iris transition: clip-path shrinking to the center logo location
    gsap.to(containerRef.current, {
      clipPath: "circle(0% at 50% 50%)",
      duration: 1.6,
      ease: "power3.inOut",
      onComplete: onComplete,
    });

    // Parallax zoom-out on the video during the iris transition
    if (videoRef.current) {
      gsap.to(videoRef.current, {
        scale: 0.9,
        duration: 1.6,
        ease: "power3.inOut",
      });
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Define function to unmute on first click
    const handleFirstInteraction = () => {
      if (video) {
        video.muted = false;
      }
      cleanupInteractionListeners();
    };

    const cleanupInteractionListeners = () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    // Try playing unmuted first (by default unmute)
    video.muted = false;
    video.play()
      .then(() => {
        console.log("Unmuted autoplay succeeded!");
      })
      .catch((err) => {
        console.warn("Unmuted autoplay blocked. Falling back to muted autoplay + click-to-unmute.", err);
        // Play muted so it actually plays and shows content immediately
        video.muted = true;
        video.play()
          .then(() => {
            // Listen for first interaction to unmute
            window.addEventListener("click", handleFirstInteraction);
            window.addEventListener("keydown", handleFirstInteraction);
            window.addEventListener("touchstart", handleFirstInteraction);
          })
          .catch((playErr) => {
            console.error("Muted autoplay also failed:", playErr);
          });
      });

    // Safety timeout in case video loading gets stuck
    const safetyTimeout = setTimeout(() => {
      handleExit();
    }, 15000);

    return () => {
      clearTimeout(safetyTimeout);
      cleanupInteractionListeners();
    };
  }, []);

  return (
    <div
      className="video-launch-container"
      ref={containerRef}
      style={{ clipPath: "circle(150% at 50% 50%)" }}
    >
      <video
        ref={videoRef}
        className="launch-video"
        src="/in_this_video_when_exit_from_g_removed_final.mp4"
        playsInline
        onEnded={handleExit}
      />

      <button className="skip-button" onClick={handleExit} aria-label="Skip Intro">
        <span>SKIP INTRO</span>
        <svg className="skip-arrow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
