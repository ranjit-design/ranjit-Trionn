"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  {
    name: "Dribbble",
    icon: "/assets/images/socials/dribble.svg",
    href: "#",
  },
  {
    name: "LinkedIn",
    icon: "/assets/images/socials/linkedin.svg",
    href: "#",
  },
  {
    name: "Instagram",
    icon: "/assets/images/socials/instagram.svg",
    href: "#",
  },
  {
    name: "Behance",
    icon: "/assets/images/socials/behance.svg",
    href: "#",
  },
  {
    name: "Facebook",
    icon: "/assets/images/socials/facebook.svg",
    href: "#",
  },
];

export default function Social() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Big heading animation: scroll-triggered - animate in when entering, reverse when leaving
      // Row 1: JOIN OUR
      gsap.fromTo(
        ".heading-line-1 span",
        { x: -150, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".heading-line-1",
            start: "top 85%",
            end: "top 40%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      // Row 2: JUNGLE
      gsap.fromTo(
        ".heading-line-2 span",
        { x: -150, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".heading-line-2",
            start: "top 85%",
            end: "top 40%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      // Row 3: TREK
      gsap.fromTo(
        ".heading-line-3 span",
        { x: -150, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".heading-line-3",
            start: "top 85%",
            end: "top 40%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      // Social rows stagger in from right
      gsap.utils.toArray<HTMLElement>(".social-row").forEach((row, i) => {
        gsap.from(row, {
          scrollTrigger: {
            trigger: row,
            start: "top 90%",
          },
          x: 60,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.08,
          ease: "power3.out",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-20 md:py-24 px-4 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto text-center">
        {/* Big heading - centered */}
        <h2 className="social-big-heading text-[clamp(3.8rem,14vw,12rem)] font-black uppercase tracking-tighter leading-[0.85] mb-12 md:mb-20">
          <span className="heading-line-1 block overflow-hidden">
            <span className="block">JOIN OUR</span>
          </span>
          <span className="heading-line-2 block overflow-hidden">
            <span className="block">JUNGLE</span>
          </span>
          <span className="heading-line-3 block overflow-hidden">
            <span className="block">TREK</span>
          </span>
        </h2>

        {/* Social links list */}
        <div className="flex flex-col group/list">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              className="social-row group relative flex flex-col items-center justify-center py-6 md:py-10 transition-all duration-700 hover:!opacity-100 group-hover/list:opacity-20"
            >
              <div className="flex items-center justify-center w-fit relative px-4">
                <span className="text-xl md:text-4xl lg:text-5xl font-light tracking-tight transition-all duration-1000 group-hover:-translate-x-12 md:group-hover:-translate-x-48 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                  {social.name}
                </span>

                <div className="flex items-center gap-12 md:gap-80 transition-all duration-1000 group-hover:gap-24 md:group-hover:gap-80 group-hover:translate-x-12 md:group-hover:translate-x-48">
                  {/* Arrow line inside item */}
                  <div className="hidden md:flex items-center">
                    <div className="w-20 lg:w-32 h-px bg-white/20 group-hover:bg-white/80 transition-colors duration-1000 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-white/20 group-hover:border-white/80 rotate-45 transition-colors duration-1000" />
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="relative w-8 h-8 md:w-12 md:h-12 transition-all duration-[2000ms] ease-in-out group-hover:rotate-[360deg] group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,1)] group-hover:scale-110">
                    <Image
                      src={social.icon}
                      alt={social.name}
                      fill
                      className="object-contain invert opacity-60 group-hover:opacity-100 transition-opacity duration-1000"
                      sizes="48px"
                    />
                  </div>
                </div>

                {/* Expanding underline */}
                <div className="absolute -bottom-2 md:-bottom-4 left-0 right-0 h-[1.5px] md:h-[2px] bg-white/10 group-hover:bg-white/80 transition-all duration-1000 origin-center group-hover:scale-x-125 md:group-hover:scale-x-150">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 border-t-2 border-r-2 border-white/10 group-hover:border-white/80 rotate-45 transition-all duration-1000" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
