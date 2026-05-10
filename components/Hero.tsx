"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const smallVideoRef = useRef<HTMLVideoElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    // No longer needed to play here as it autoplays, but keeping for hover interaction if desired
  };

  const handleMouseLeave = () => {
    // Removed pause and reset to keep video playing continuously
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 3.0 });

      tl.from(".hero-line", {
        y: 120,
        opacity: 0,
        duration: 1.4,
        stagger: 0.18,
        ease: "power4.out",
      })
        .from(
          ".hero-sub",
          { y: 30, opacity: 0, duration: 1, ease: "power3.out" },
          "-=1.0"
        )
        .from(
          ".hero-btns",
          { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" },
          "-=0.7"
        )
        .from(
          ".hero-scroll",
          { y: -30, opacity: 0, duration: 0.8, ease: "power2.out" },
          "-=0.5"
        );

      // Bounce scroll indicator
      gsap.to(".hero-scroll", {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 1.4,
        ease: "power1.inOut",
        delay: 4.5,
      });

      // Expansion: Fills screen with "frame" and border radius (as per screenshot)
      gsap.to(videoWrapperRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=100%",
          scrub: 1,
          pin: true,
          pinSpacing: true,
        },
        width: "98vw",
        height: "90vh",
        borderRadius: "40px",
        ease: "none",
      });

      // Video scale inside wrapper - ensure it stays visible and fills
      gsap.fromTo(
        smallVideoRef.current,
        { scale: 1.5 },
        {
          scale: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=100%",
            scrub: 1,
          },
          ease: "none",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-6 text-center overflow-hidden bg-black"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85 z-0" />

      <div className="relative z-10 pointer-events-none">
        <h1 className="hidden sm:block text-[clamp(3.5rem,11vw,9.5rem)] font-black leading-[0.88] tracking-tighter uppercase">
          <span className="hero-line block">roar in the</span>
          <span className="hero-line block text-[0.8em]">digital wilderness.</span>
        </h1>
        <h1 className="block sm:hidden text-[clamp(2.4rem,14vw,4rem)] font-black leading-[0.9] tracking-tighter uppercase">
          <span className="hero-line block">roar in the</span>
          <span className="hero-line block text-[0.8em]">digital</span>
          <span className="hero-line block text-[0.8em]">wilderness.</span>
        </h1>

        <p className="hero-sub mt-6 text-[10px] md:text-sm uppercase tracking-[0.2em] md:tracking-[0.25em] opacity-50 max-w-[280px] md:max-w-lg mx-auto">
          We roar with success, delivering the Trionn® through versatile design,
          branding and the latest tech development to companies.
        </p>
      </div>

      {/* CTA Buttons & Expanding Video Container */}
      <div className="hero-btns mt-12 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 relative z-20 w-full px-4">
        <a
          href="#work"
          className="w-full md:w-auto px-8 py-4 border border-white/20 rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500 whitespace-nowrap pointer-events-auto text-center order-2 md:order-1"
        >
          Explore work
        </a>

        {/* Centered Expanding Video Container */}
        <div 
          className="relative group flex items-center justify-center order-1 md:order-2"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div 
            ref={videoWrapperRef}
            className="w-14 h-14 md:w-20 md:h-20 rounded-full overflow-hidden border border-white/30 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:w-28 md:group-hover:w-48 group-hover:rounded-2xl cursor-pointer shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:border-white/60 pointer-events-auto bg-black"
            style={{ zIndex: 50 }}
          >
            <video
              ref={smallVideoRef}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
            >
              <source src="/home/intro-video.mp4" type="video/mp4" />
              <source src="/assets/images/home/intro-video.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hero-scroll-hide absolute w-2 h-2 bg-white rounded-full opacity-50 group-hover:opacity-0 transition-opacity duration-300 z-[51]" />
        </div>

        <a
          href="#contact"
          className="w-full md:w-auto px-8 py-4 border border-white/20 rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500 whitespace-nowrap pointer-events-auto text-center order-3"
        >
          Get in touch
        </a>
      </div>

      <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 z-10">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="opacity-60">
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="2" />
          <circle cx="8" cy="8" r="2" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
}
