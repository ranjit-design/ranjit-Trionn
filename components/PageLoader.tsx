"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function PageLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const lionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Force scroll to top on refresh
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to([lionRef.current, titleRef.current, labelRef.current], {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      })
        .to(progressRef.current, {
          opacity: 1,
          duration: 0.5,
        })
        .to([lionRef.current, titleRef.current, labelRef.current, progressRef.current], {
          opacity: 0,
          y: -30,
          duration: 0.8,
          delay: 2.2,
          ease: "power3.in",
        })
        .to(loaderRef.current, {
          scaleY: 0,
          transformOrigin: "top",
          duration: 1.2,
          ease: "expo.inOut",
          onComplete: () => {
            window.scrollTo(0, 0);
            setVisible(false);
          },
        });
    }, loaderRef);

    return () => {
      ctx.revert();
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
    >
      <div className="text-center flex flex-col items-center">
        <div 
          ref={lionRef}
          className="w-24 h-24 md:w-32 md:h-32 relative mb-6 opacity-0 translate-y-4"
        >
          <Image 
            src="/assets/images/lion-404.svg" 
            alt="Lion" 
            fill 
            className="object-contain invert"
          />
        </div>
        <h2 
          ref={titleRef}
          className="text-3xl md:text-5xl font-bold tracking-tighter uppercase opacity-0 translate-y-4"
        >
          Trionn<sup className="text-lg">®</sup>
        </h2>
        <p 
          ref={labelRef}
          className="text-xs uppercase tracking-[0.3em] mt-4 opacity-0 translate-y-4"
        >
          Loading Experience
        </p>
        <div 
          ref={progressRef}
          className="mt-8 text-6xl font-bold opacity-0 transition-opacity duration-300"
          suppressHydrationWarning
        >
          {progress}%
        </div>
      </div>
    </div>
  );
}
