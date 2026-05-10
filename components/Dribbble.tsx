"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const shots = [
  // 6 shots for a 2x3 grid initially
  { id: 1, image: "/assets/images/works/technis/technis-main-landscape.webp", scatterX: -400, scatterY: -200, rotate: -15 },
  { id: 2, image: "/assets/images/works/imusic/imusic-main-landscape.webp", scatterX: 0, scatterY: -350, rotate: 5 },
  { id: 3, image: "/assets/images/works/loftloom/loftloom-main-landscape.webp", scatterX: 400, scatterY: -200, rotate: 15 },
  { id: 4, image: "/assets/images/works/technis/technis-main-landscape.webp", scatterX: -450, scatterY: 200, rotate: 10 },
  { id: 5, image: "/assets/images/works/imusic/imusic-main-landscape.webp", scatterX: 0, scatterY: 350, rotate: -5 },
  { id: 6, image: "/assets/images/works/loftloom/loftloom-main-landscape.webp", scatterX: 450, scatterY: 200, rotate: -12 },
];

export default function Dribbble() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial state for content: small, transparent, and slightly lower
      gsap.set(contentRef.current, { scale: 0.6, opacity: 0, y: 100 });

      const handleScroll = () => {
        const currentScrollY = window.scrollY;
        const isScrollingUp = currentScrollY < lastScrollY.current;
        lastScrollY.current = currentScrollY;

        if (!sectionRef.current) return;

        const sectionRect = sectionRef.current.getBoundingClientRect();
        const isInView = sectionRect.top < window.innerHeight && sectionRect.bottom > 0;

        if (!isInView) return;

        if (!isScrollingUp) {
          // Scatter on scroll down: move much further up to be parallel with row 2
          gsap.to(contentRef.current, {
            scale: 0.6, // small size
            opacity: 1,
            y: -600, // even further up to align with row 2
            duration: 1.2,
            ease: "power3.out",
          });
        } else {
          // Close on scroll up: return to initial hidden state
          gsap.to(contentRef.current, {
            scale: 0.6,
            opacity: 0,
            y: 100,
            duration: 1.2,
            ease: "power3.out",
          });
        }

        cardsRef.current.forEach((card, i) => {
          if (!card) return;

          const isMobile = window.innerWidth < 768;
          if (isMobile) {
            gsap.set(card, { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 });
            return;
          }

          const isLeftColumn = i % 2 === 0;
          const isRow1 = i < 2;
          const isRow2 = i >= 2 && i < 4;
          const isRow3 = i >= 4;

          const rect = card.getBoundingClientRect();
          
          // Row-specific movement for heavy overlap (50%)
          let moveX = isLeftColumn ? -rect.width * 0.5 : rect.width * 0.5;
          let moveY = 0;
          
          if (isRow1) {
            moveY = -rect.height * 0.3;
          } else if (isRow2) {
            moveY = -rect.height * 0.65; 
          } else if (isRow3) {
            moveY = -rect.height * 1.0;
          }

          if (!isScrollingUp) {
            // Scatter on scroll down
            gsap.to(card, {
              x: moveX,
              y: moveY,
              rotate: isLeftColumn ? -70 : 70, 
              scale: 1,
              opacity: 0.8,
              duration: 1.2,
              ease: "power3.out",
              overwrite: "auto",
            });
          } else {
            // Close on scroll up
            gsap.to(card, {
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              opacity: 1,
              duration: 1.5,
              ease: "power3.out",
              overwrite: "auto",
            });
          }
        });
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="pt-40 md:pt-60 pb-20 px-4 md:px-12 relative bg-black min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Middle Content - Positioned behind cards */}
      <div 
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center text-center z-0 pointer-events-none px-6 mt-[20vh] md:mt-[25vh]"
      >
        <h3 className="text-pink-500 text-[10px] md:text-sm uppercase tracking-[0.4em] font-bold mb-4 md:mb-6">
          Dribbble
        </h3>
        <h2 className="text-white text-2xl md:text-5xl lg:text-7xl font-light leading-[1.2] md:leading-[1.1] max-w-sm md:max-w-5xl mx-auto mb-8 md:mb-10">
          Like a lion's roar echoing through <br className="hidden md:block" />
          the jungle, a hint of our creative <br className="hidden md:block" />
          minds emerges.
        </h2>
        
        {/* View Dribbble Button moved here */}
        <div className="mt-6 md:mt-8 pointer-events-auto">
          <a
            href="#"
            className="inline-flex items-center gap-3 px-8 md:px-12 py-4 md:py-5 border border-white/20 rounded-full text-[10px] md:text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
          >
            View Dribbble
          </a>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto z-10 w-full mt-[30vh] md:mt-[35vh]">
        {/* Grid Layout: 2 columns, 3 rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-4 place-items-center">
          {shots.map((shot, idx) => (
            <div
              key={shot.id}
              ref={(el) => { cardsRef.current[idx] = el; }}
              className="relative w-full aspect-[4/3] max-w-[550px] bill-change-transform cursor-view-project"
            >
              <div className="w-full h-full rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 group">
                <Image
                  src={shot.image}
                  alt="Dribbble shot"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-w-768px) 100vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
