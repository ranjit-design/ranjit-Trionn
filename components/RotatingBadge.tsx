"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function RotatingBadge() {
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Continuous rotation
      gsap.to(".badge-text", {
        rotate: 360,
        duration: 15,
        repeat: -1,
        ease: "none",
      });

      // Visibility control: Show after Hero section
      gsap.fromTo(badgeRef.current, 
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "body",
            start: "top -100px", // Trigger slightly after top
            toggleActions: "play reverse play reverse",
          }
        }
      );
    }, badgeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={badgeRef}
      className="fixed bottom-10 right-10 w-24 h-24 md:w-32 md:h-32 flex items-center justify-center z-[100] pointer-events-auto cursor-pointer mix-blend-difference"
      onClick={() => window.location.href = "#contact"}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <svg className="badge-text absolute w-full h-full overflow-visible" viewBox="0 0 100 100">
          <defs>
            <path
              id="circlePath"
              d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
            />
          </defs>
          <text fill="white" className="text-[11px] uppercase tracking-[0.25em] font-black">
            <textPath xlinkHref="#circlePath">
              LET'S TALK NOW! • LET'S TALK NOW! • 
            </textPath>
          </text>
        </svg>
        <div className="w-12 h-12 md:w-16 md:h-16 relative flex items-center justify-center">
          <Image 
            src="/assets/images/lion-404.svg" 
            alt="Lion" 
            fill 
            className="object-contain invert"
          />
        </div>
      </div>
    </div>
  );
}
