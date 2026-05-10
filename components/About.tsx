"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header scroll animation with scrub
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-heading",
          start: "top 85%",
          end: "top 25%",
          scrub: 1,
        },
      });

      headerTl.from(".about-who", {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      })
      .from(".about-are", {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      }, 0)
      .from(".about-we", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      }, 0);

      // Other elements reveal
      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-main-text",
          start: "top 80%",
        }
      });

      revealTl.to(".about-main-text", {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
      })
        .to(".about-secondary-text", {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
        }, "-=0.8")
        .to(".about-btn", {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
        }, "-=1");

      gsap.to(".about-badge-text", {
        rotate: 360,
        duration: 15,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 px-4 md:px-12 bg-black overflow-hidden flex flex-col justify-center"
    >
      <div className="max-w-[1700px] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Side: Heading and Main Text */}
          <div className="flex flex-col">
            <h2 className="about-heading text-[clamp(2.6rem,12vw,9rem)] font-black leading-[0.88] tracking-[-0.05em] uppercase text-white mb-6 md:mb-10 flex flex-wrap gap-x-[0.3em]">
              <span className="about-who inline-block">WHO</span>
              <span className="about-we inline-block">WE</span>
              <span className="about-are inline-block">ARE</span>
            </h2>

            <p className="about-main-text opacity-0 translate-y-10 text-[clamp(1rem,2.2vw,1.6rem)] leading-[1.4] text-white/80 max-w-xl font-medium tracking-tight">
              As an award-winning agency within the digital jungle, TRIONN® transcends aesthetics, crafting your vision into a legacy that endures.
            </p>
          </div>

          {/* Right Side: Secondary Text and Button */}
          <div className="about-secondary-wrap flex flex-col items-start lg:items-end lg:text-right mt-12 lg:mt-[30vh]">
            <p className="about-secondary-text opacity-0 translate-y-10 text-sm md:text-[clamp(0.85rem,1vw,0.95rem)] leading-relaxed text-white/50 max-w-sm mb-10 lg:ml-auto font-medium">
              We roar with creativity, staying updated with the latest tech to make your brand a formidable force in the digital wilderness and deliver exceptional website and app experiences.
            </p>

            <div className="about-btn opacity-0 translate-y-10">
              <a
                href="#about"
                className="group relative inline-flex items-center justify-center px-10 py-4 rounded-full border border-white/20 text-white transition-all duration-500 hover:border-white/60 hover:bg-white/5 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
              >
                <span className="relative z-10 text-[11px] uppercase tracking-[0.2em] font-bold">About us</span>
                <div className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
              </a>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
