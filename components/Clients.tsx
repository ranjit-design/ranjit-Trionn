"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Malte Kramer",
    role: "Founder & CEO of Luxury Presence",
    image: "/assets/images/clients/malte-kramer.webp",
  },
  {
    name: "Doug Petrie",
    role: "Founder & CEO of Fast Resume",
    image: "/assets/images/clients/doug-petrie.webp",
  },
  {
    name: "Zoltan Csonka",
    role: "Founder & CEO of Zoltan Group",
    image: "/assets/images/clients/zoltan-csonka.webp",
  },
  {
    name: "Sarah Jenkins",
    role: "Founder & CEO of TechFlow",
    image: "/assets/images/clients/malte-kramer.webp", // Reusing image
  },
  {
    name: "Michael Chen",
    role: "Founder & CEO of NextGen",
    image: "/assets/images/clients/doug-petrie.webp", // Reusing image
  },
  {
    name: "Emma Watson",
    role: "Founder & CEO of DesignHub",
    image: "/assets/images/clients/zoltan-csonka.webp", // Reusing image
  },
];

export default function Clients() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeTween = useRef<gsap.core.Tween | null>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    isDragging.current = true;
    marqueeTween.current?.pause();
    trackRef.current.style.cursor = "grabbing";
    
    startX.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeft.current = trackRef.current.scrollLeft;
  };

  const onMouseLeave = () => {
    isDragging.current = false;
    if (trackRef.current) {
      trackRef.current.style.cursor = "grab";
      marqueeTween.current?.play();
    }
  };

  const onMouseUp = () => {
    isDragging.current = false;
    if (trackRef.current) {
      trackRef.current.style.cursor = "grab";
      marqueeTween.current?.play();
    }
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 2; // scroll-fast
    trackRef.current.scrollLeft = scrollLeft.current - walk;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".partner-heading",
          start: "top 85%",
          end: "top 25%",
          scrub: 1,
        },
      });

      headerTl.from(".partner-who", {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      })
      .from(".partner-are", {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      }, 0);

      gsap.from(".partner-subtext", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        x: 60,
        opacity: 0,
        duration: 1.2,
        delay: 0.4,
        ease: "power3.out",
      });

      // Cards slide in
      gsap.utils.toArray<HTMLElement>(".testimonial-card").forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
          y: 80,
          opacity: 0,
          duration: 1,
          delay: i * 0.15,
          ease: "power3.out",
        });
      });

      // Continuous marquee
      if (trackRef.current) {
        const track = trackRef.current;
        const scrollWidth = track.scrollWidth;
        const clientWidth = track.clientWidth;
        
        // Only animate if there's enough content to scroll
        if (scrollWidth > clientWidth) {
          // Set initial position to the end for left-to-right movement
          gsap.set(track, { scrollLeft: scrollWidth - clientWidth });
          
          marqueeTween.current = gsap.to(track, {
            scrollLeft: 0,
            duration: 30,
            ease: "none",
            repeat: -1,
            onRepeat: () => {
              gsap.set(track, { scrollLeft: scrollWidth - clientWidth });
            }
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-black py-20 md:py-32 px-4 md:px-12 text-white relative z-10"
    >
      <div className="max-w-[1700px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 md:mb-24 gap-8">
          <h2 className="partner-heading text-[clamp(3.2rem,14vw,12rem)] font-black leading-[0.85] tracking-[-0.04em] uppercase text-white flex flex-wrap gap-x-[0.3em]">
            <span className="partner-who inline-block">PARTNER</span>
            <span className="partner-are inline-block">LOVE</span>
          </h2>

          <p className="partner-subtext text-lg md:text-[clamp(1.2rem,2.2vw,1.8rem)] leading-[1.3] text-white/70 max-w-md font-medium lg:mb-4">
            Take heed, as the lion's roar in our client reviews resounds.
          </p>
        </div>

        {/* Cards — horizontal scroll on mobile, row on desktop */}
        <div
          ref={trackRef}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          className="flex flex-row gap-6 overflow-x-hidden pb-4 scrollbar-hide select-none"
          style={{ scrollbarWidth: "none", cursor: "grab" }}
        >
          {[...testimonials, ...testimonials].map((t, idx) => (
            <div
              key={`${t.name}-${idx}`}
              className="testimonial-card group shrink-0 w-[280px] md:w-[380px] lg:w-[420px] bg-white/5 hover:bg-white border border-white/10 rounded-[2.5rem] p-8 md:p-10 flex flex-col items-center text-center transition-all duration-500"
            >
              {/* Avatar */}
              <div className="relative w-36 h-36 rounded-full overflow-hidden mb-8 shadow-md">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  draggable={false}
                  className="object-cover pointer-events-none"
                  sizes="144px"
                />
              </div>

              {/* Name & Role */}
              <h3 className="text-[1.6rem] font-semibold text-white mb-1 group-hover:text-black transition-colors duration-300">{t.name}</h3>
              <p className="text-[0.9rem] text-white/60 mb-10 tracking-wide group-hover:text-black/60 transition-colors duration-300">{t.role}</p>

              {/* Watch Now Button */}
              <a
                href="#"
                draggable={false}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#e8291a] text-white rounded-full text-[0.95rem] font-bold tracking-wide hover:bg-[#c41f0f] transition-colors duration-300 shadow-lg"
              >
                Watch now!
                <span className="text-sm">▶</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
