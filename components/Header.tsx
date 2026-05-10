"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLightMode, setIsLightMode] = useState(false);

  const toggleSound = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
    document.documentElement.classList.toggle("light-mode");
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -100,
        opacity: 0,
        duration: 1.2,
        delay: 3.5,
        ease: "power3.out",
      });

      // Magnetic effect
      const magneticElements = document.querySelectorAll(".magnetic");
      magneticElements.forEach((el) => {
        el.addEventListener("mousemove", (e: any) => {
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(el, {
            x: x * 0.35,
            y: y * 0.35,
            duration: 0.6,
            ease: "power2.out",
          });
        });
        el.addEventListener("mouseleave", () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          });
        });
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-50 px-4 py-4 md:px-12 md:py-6 flex items-center justify-between mix-blend-difference"
    >
      <audio ref={audioRef} src="/assets/audio/roar.mp3" loop />

      {/* Logo */}
      <div className="flex-1">
        <a href="#" className="magnetic logo-text text-lg md:text-xl font-bold tracking-tight uppercase inline-block">
          Trionn<sup className="text-[0.5em]">®</sup>
        </a>
      </div>

      {/* Center Toggles */}
      <div className="flex items-center gap-2 md:gap-6">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="magnetic w-10 h-10 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Toggle theme"
        >
          {isLightMode ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          )}
        </button>

        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className="magnetic w-10 h-10 flex items-center justify-center gap-[3px]"
          aria-label="Toggle sound"
        >
          {[1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={`block w-[2px] bg-white transition-all duration-300 ${
                isMuted ? "h-1" : "h-4"
              }`}
              style={{
                animation: !isMuted
                  ? `soundWave 0.5s ease-in-out infinite alternate ${i * 0.1}s`
                  : "none",
              }}
            />
          ))}
        </button>
      </div>

      {/* Menu */}
      <div className="flex-1 flex justify-end items-center gap-4">
        <span className="hidden lg:block text-[10px] uppercase tracking-[0.2em] font-bold opacity-80">Menu</span>
        <button
          className="magnetic w-10 h-10 md:w-12 md:h-12 flex flex-col items-center justify-center gap-1.5 bg-white/10 rounded-full"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-[1.5px] md:w-6 md:h-[2px] bg-white transition-transform duration-300 ${
              menuOpen ? "rotate-45 translate-y-[3px] md:translate-y-[4px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] md:w-6 md:h-[2px] bg-white transition-transform duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[3px] md:translate-y-[4px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Fullscreen Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center gap-8">
          <button 
            onClick={() => setMenuOpen(false)}
            className="absolute top-10 right-10 text-xs uppercase tracking-widest"
          >
            Close
          </button>
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold opacity-60">
              <a href="#about" onClick={() => setMenuOpen(false)} className="hover:opacity-100 transition-opacity">about</a>
              <span className="opacity-20">•</span>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:opacity-100 transition-opacity">contact</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
