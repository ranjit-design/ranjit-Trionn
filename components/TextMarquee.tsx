"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TextMarquee() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Row 1: WILD IDEAS! → slides left (negative x)
      gsap.to(".marquee-row-1 .marquee-content", {
        xPercent: -50,
        ease: "none",
        duration: 18,
        repeat: -1,
      });

      // Row 2: LET'S DIVE IN! → slides right (positive x)
      gsap.fromTo(
        ".marquee-row-2 .marquee-content",
        { xPercent: -50 },
        {
          xPercent: 0,
          ease: "none",
          duration: 18,
          repeat: -1,
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const row1Text = "WILD IDEAS!";
  const row2Text = "LET'S DIVE IN!";
  const separator = "—";

  const repeatCount = 8;

  const onMouseEnter = () => {
    document.dispatchEvent(new CustomEvent("purpleMode", { detail: true }));
  };

  const onMouseLeave = () => {
    document.dispatchEvent(new CustomEvent("purpleMode", { detail: false }));
  };

  return (
    <section className="py-12 md:py-20 overflow-hidden bg-black">
      {/* Row 1: WILD IDEAS! → Left to Right */}
      <div 
        ref={row1Ref} 
        className="marquee-row-1 relative mb-2 md:mb-4 cursor-pointer"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className="marquee-content flex whitespace-nowrap will-change-transform">
          {Array.from({ length: repeatCount }).map((_, i) => (
            <span key={`r1-${i}`} className="flex items-center">
              <span className="text-[clamp(3rem,12vw,10rem)] font-bold uppercase tracking-tighter text-white/90 leading-none mx-4 md:mx-8 flex-shrink-0">
                {row1Text}
              </span>
              <span className="text-[clamp(3rem,12vw,10rem)] font-light text-white/40 leading-none mx-4 md:mx-8 flex-shrink-0">
                {separator}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: LET'S DIVE IN! → Right to Left */}
      <div 
        ref={row2Ref} 
        className="marquee-row-2 relative cursor-pointer"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className="marquee-content flex whitespace-nowrap will-change-transform">
          {Array.from({ length: repeatCount }).map((_, i) => (
            <span key={`r2-${i}`} className="flex items-center">
              <span className="text-[clamp(3rem,12vw,10rem)] font-bold uppercase tracking-tighter text-white/90 leading-none mx-4 md:mx-8 flex-shrink-0">
                {row2Text}
              </span>
              <span className="text-[clamp(3rem,12vw,10rem)] font-light text-white/40 leading-none mx-4 md:mx-8 flex-shrink-0">
                {separator}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
