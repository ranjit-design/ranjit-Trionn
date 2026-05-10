"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    name: "loftloom",
    category: "UI Design, UX, Wireframe",
    image: "/assets/images/works/loftloom/loftloom-main-landscape.webp",
  },
  {
    id: 2,
    name: "imusic",
    category: "Branding / UI-UX",
    image: "/assets/images/works/imusic/imusic-main-landscape.webp",
  },
  {
    id: 3,
    name: "technis",
    category: "Web App / UI-UX",
    image: "/assets/images/works/technis/technis-main-landscape.webp",
  },
];

export default function Works() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-heading",
          start: "top 80%",
          end: "top 20%",
          scrub: 1,
        },
      });

      headerTl
        .from(".work-who", {
          x: -100,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        })
        .from(".work-are", {
          x: 100,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        }, 0)
        .from(".work-desc", {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        }, "-=0.5")
        .from(
          ".work-cta",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          0.65
        );

      // Project cards animations
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card, i) => {
        const image = card.querySelector(".work-image-container");
        const title = card.querySelector(".work-title-reveal");
        const category = card.querySelector(".work-category-reveal");
        const btn = card.querySelector(".work-btn-reveal");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play reverse play reverse",
          },
        });

        // IMUSIC specifically: from right corner bottom
        // Loftloom/Technis: from left corner bottom (alternating)
        const isImusic = projects[i].name.toLowerCase() === "imusic";
        const xOffset = isImusic ? 800 : -800; // Increased X offset for corner effect
        const rotationOffset = isImusic ? 25 : -25; // Increased rotation
        const yOffset = 800; // Deep Y offset

        tl.from(
          image,
          {
            x: xOffset,
            y: yOffset,
            rotate: rotationOffset,
            opacity: 0,
            scale: 0.4, // Start smaller for depth effect
            duration: 2.2, // Slightly longer duration for the dramatic entrance
            ease: "power4.out",
          },
          0
        ).from(
          [title, category, btn].filter(Boolean),
          {
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power3.out",
          },
          0.3
        );
      });

      gsap.to(".badge-text", {
        rotate: 360,
        duration: 15,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="relative py-20 md:py-32 px-4 md:px-12 overflow-hidden bg-[#0a0a0a]">
      <div className="max-w-[1700px] mx-auto relative z-10">
        {/* Header Section */}
        <div className="mb-20 md:mb-40 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
          <div className="relative max-w-4xl">
            <h2 className="work-heading text-[clamp(3.2rem,14vw,13rem)] leading-[0.85] md:leading-[0.8] tracking-[-0.04em] font-black uppercase text-white mb-6 md:mb-10 flex flex-wrap gap-x-[0.2em]">
              <span className="work-who inline-block">RECENT</span>
              <span className="work-are inline-flex items-baseline">
                <span>WOR</span>
                <span className="inline-flex relative items-center">
                  <svg className="w-[0.85em] h-[0.85em] -ml-[0.05em]" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M20 10 L45 10 L45 45 L85 45 L25 95 L25 55 L10 55 Z" />
                  </svg>
                </span>
              </span>
            </h2>

            <p className="work-desc text-lg md:text-[clamp(1.2rem,2.5vw,1.75rem)] leading-[1.3] md:leading-[1.2] text-white/90 max-w-xl font-medium tracking-tight">
              In the creative wilderness, <br className="hidden md:block" />
              clients find our work truly beloved.
            </p>
          </div>

          <div className="flex shrink-0 lg:justify-end lg:mt-32">
            <a
              href="#work"
              className="work-cta group relative inline-flex items-center justify-center px-10 md:px-14 py-5 md:py-6 rounded-full border border-white/20 text-white transition-all duration-500 hover:border-white/60 hover:bg-white/5 shadow-[0_0_25px_rgba(255,255,255,0.08)] hover:shadow-[0_0_45px_rgba(255,255,255,0.2)]"
            >
              <span className="relative z-10 text-[10px] md:text-[12px] uppercase tracking-[0.4em] font-black">Explore work</span>
              <div className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
            </a>
          </div>
        </div>

        {/* Projects List */}
        <div className="flex flex-col gap-24 md:gap-40">
          {projects.map((project, i) => {
            const isImusic = project.name.toLowerCase() === "imusic";
            const gridCols = isImusic ? "lg:grid-cols-[6fr_4fr]" : "lg:grid-cols-[4fr_6fr]";
            const textOrder = isImusic ? "lg:order-2" : "lg:order-1";
            const imageOrder = isImusic ? "lg:order-1" : "lg:order-2";

            return (
              <div
                key={project.id}
                className={`work-card group grid grid-cols-1 ${gridCols} gap-8 lg:gap-20 items-center`}
              >
                <div className={`work-text-wrap flex flex-col items-start order-2 ${textOrder} ${isImusic ? "lg:items-end lg:text-right" : ""}`}>
                  <h3 className="work-title-reveal text-5xl md:text-9xl lg:text-[7.5rem] font-black uppercase tracking-[-0.04em] leading-[0.9] mb-6 md:mb-28 group-hover:translate-x-[-0.5rem] md:group-hover:translate-x-[-1.5rem] transition-transform duration-700 ease-out">
                    {project.name}
                  </h3>
                  <p className="work-category-reveal text-sm md:text-2xl text-white/60 mb-10 md:mb-16 font-medium tracking-tight">
                    {project.category}
                  </p>
                  <a
                    href="#"
                    className="work-btn-reveal inline-flex items-center justify-center px-8 md:px-10 py-3 md:py-4 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/50 transition-colors duration-500 group/btn"
                  >
                    <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] font-extrabold">View project</span>
                    <div className="ml-4 w-4 h-4 md:w-5 md:h-5 relative overflow-hidden transition-transform duration-500 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1">
                      <svg
                        className="absolute inset-0 w-full h-full"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </div>
                  </a>
                </div>

                <div className={`work-image-container cursor-view-project relative order-1 ${imageOrder} overflow-hidden rounded-[3rem] md:rounded-[5.5rem] aspect-[1.35/1] cursor-pointer shadow-2xl`}>
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="work-image object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 60vw"
                    priority={project.id === 1}
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
