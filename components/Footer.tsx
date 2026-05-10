"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const torchRef = useRef<HTMLDivElement>(null);
  const torchSectionRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const foregroundTextRef = useRef<HTMLHeadingElement>(null);

  const [mounted, setMounted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const mousePosRef = useRef({ x: 0, y: 0 });

  // ─── Scroll / badge animations ──────────────────────────────────────────────
  useEffect(() => {
    setMounted(true);
    const ctx = gsap.context(() => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".footer-title",
          start: "top 90%",
          end: "top 30%",
          scrub: 1,
        },
      });

      headerTl.from(".roar-who", {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      })
        .from(".roar-are", {
          x: 100,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        }, 0)
        .from(".roar-we", {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        }, 0.2);

      gsap.from(".contact-item", {
        scrollTrigger: { trigger: ".contact-grid", start: "top 90%" },
        y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  // ─── Torch flashlight effect (TRIONN section only) ───────────────────────────
  useEffect(() => {
    if (!mounted) return;

    const section = torchSectionRef.current;
    const torch = torchRef.current;
    const fgText = foregroundTextRef.current;
    if (!section || !torch || !fgText) return;

    // Torch div is zero-size, anchored exactly at mouse position
    gsap.set(torch, { xPercent: 5, yPercent: 5 });

    /*
      The torch image has its HEAD (top-center of PNG) at the anchor.
      After rotating -20deg, the head stays at the anchor.
      The actual visible head center is the anchor (mouseX, mouseY).
      So the spotlight and clip-path should BOTH be centered at the mouse.
    */
    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mousePosRef.current = { x, y };

      const isMobile = window.innerWidth < 768;
      const radius = isMobile ? "80px" : "130px";

      // Clip-path centered exactly at mouse (torch head position)
      fgText.style.clipPath = `circle(${radius} at ${x}px ${y}px)`;
      (fgText.style as any).webkitClipPath = `circle(${radius} at ${x}px ${y}px)`;

      // Move the zero-size anchor to mouse position
      gsap.to(torch, { x, y, duration: 0.12, ease: "power2.out", overwrite: true });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => {
      setIsHovering(false);
      fgText.style.clipPath = `circle(0px at 50% 50%)`;
      (fgText.style as any).webkitClipPath = `circle(0px at 50% 50%)`;
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mounted]);

  return (
    <footer
      ref={footerRef}
      className="bg-black text-white pt-20 md:pt-24 pb-0 px-4 md:px-12 relative overflow-hidden"
      style={{ cursor: "none" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main CTA Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 md:mb-32 gap-10">
          <h2 className="footer-title text-[clamp(2.5rem,14vw,10rem)] font-black leading-[0.85] md:leading-[0.8] tracking-tighter uppercase flex flex-wrap gap-x-[0.3em]">
            <span className="roar-who inline-block">TIME</span>
            <span className="roar-we inline-block">TO</span>
            <span className="roar-are inline-block">ROAR!</span>
          </h2>
          <div className="mt-4 lg:mt-0">
            <button className="bg-[#B5FFF3] text-black px-10 py-5 rounded-full font-bold text-base md:text-lg hover:scale-105 transition-transform duration-300">
              Let&apos;s talk!
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-12 relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-white/20 rotate-45" />
        </div>

        {/* Contact Info Grid */}
        <div className="contact-grid grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start mb-20 md:mb-24 relative">
          <div className="contact-item">
            <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-3">Email</span>
            <a href="mailto:hello@trionn.com" className="text-xl md:text-3xl font-medium hover:text-[#B5FFF3] transition-colors">
              hello@trionn.com
            </a>
          </div>
          <div className="contact-item">
            <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-3">Call</span>
            <a href="tel:+919824182099" className="text-xl md:text-3xl font-medium hover:text-[#B5FFF3] transition-colors">
              +91 98241 82099
            </a>
          </div>
          <div className="contact-item md:text-right flex flex-col items-start md:items-end">
            <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-3">Teams</span>
            <span className="text-xl md:text-3xl font-medium">Talk to Trionn</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="text-xs text-white/30 text-center md:text-left">
            &copy; {new Date().getFullYear()} TRIONN. All rights reserved.
          </div>
          <div className="flex gap-6 md:gap-8 text-xs text-white/30 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* ─── TRIONN Torch + Flashlight Section ─── */}
      <div
        ref={torchSectionRef}
        className="relative w-full h-[35vh] md:h-[55vh] flex items-center justify-center select-none overflow-hidden"
        style={{ cursor: "none" }}
      >
        {/* Background Text — barely visible */}
        <h2
          className="absolute text-[24vw] md:text-[22vw] font-black leading-none tracking-tighter text-white/[0.03] uppercase pointer-events-none z-0"
          style={{ letterSpacing: "-0.04em" }}
        >
          TRIONN
        </h2>

        {/* Foreground striped text — revealed under torch */}
        <h2
          ref={foregroundTextRef}
          className="absolute text-[24vw] md:text-[22vw] font-black leading-none tracking-tighter uppercase pointer-events-none z-20"
          style={{
            letterSpacing: "-0.04em",
            backgroundImage:
              "repeating-linear-gradient(0deg, #ffffff 0px, #ffffff 2px, transparent 2px, transparent 9px)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            clipPath: "circle(0px at 50% 50%)",
            WebkitClipPath: "circle(0px at 50% 50%)",
            filter: "drop-shadow(0 0 8px rgba(255,255,255,0.35))",
          }}
        >
          TRIONN
        </h2>

        {/* Torch — zero-size anchor follows mouse; children offset from it */}
        {mounted && (
          <div
            ref={torchRef}
            className="absolute pointer-events-none z-30"
            style={{
              width: 0,
              height: 0,
              top: 0,
              left: 0,
              opacity: isHovering ? 1 : 0,
              transition: "opacity 0.3s ease",
              willChange: "transform",
            }}
          >
            {/* Spotlight glow — centered on the anchor = mouse = torch head */}
            <div
              ref={spotlightRef}
              className="absolute rounded-full"
              style={{
                width: "160px",
                height: "160px",
                top: "-80px",
                left: "-80px",
                background:
                  "radial-gradient(circle at center, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 40%, transparent 70%)",
                filter: "blur(6px)",
              }}
            />
            {/*
              Torch image — transform-origin at the HEAD TIP (top-center of PNG).
            */}
            <div
              className="absolute w-[120px] h-[120px] md:w-[180px] md:h-[180px]"
              style={{
                top: "0",
                left: "0",
                transformOrigin: "50% 15%",
                transform: "translate(-2%, -10%) rotate(-20deg)",
                filter: "drop-shadow(0 0 30px rgba(255,200,80,0.8)) drop-shadow(0 10px 40px rgba(255,160,40,0.6))",
                zIndex: 40,
              }}
            >
              <img
                src="/assets/images/torch.png"
                alt="Torch"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
