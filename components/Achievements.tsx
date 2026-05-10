"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    id: 1,
    title: "AWARDS & RECOGNITION",
    value: "50+",
    className: "lg:h-[450px]",
    hoverBg: "#ff6b35",
    shadowColor: "rgba(255,107,53,0.9)",
  },
  {
    id: 2,
    title: "PROJECTS COMPLETED",
    value: "900+",
    className: "lg:h-[450px]",
    hoverBg: "#ff4d8f",
    shadowColor: "rgba(255,77,143,0.9)",
  },
  {
    id: 3,
    title: "CREATIVE MINDS",
    value: "20+",
    className: "lg:h-[450px]",
    hoverBg: "#8888cc",
    shadowColor: "rgba(136,136,204,0.9)",
  },
  {
    id: 4,
    title: "YEARS OF EXPERIENCE",
    value: "10+",
    className: "lg:h-[450px]",
    hoverBg: "#9d4edd",
    shadowColor: "rgba(157,78,221,0.9)",
  },
];

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const handleScroll = () => {
        const currentScrollY = window.scrollY;
        const isScrollingUp = currentScrollY < lastScrollY.current;
        lastScrollY.current = currentScrollY;

        if (!sectionRef.current) return;

        const sectionRect = sectionRef.current.getBoundingClientRect();
        const isInView = sectionRect.top < window.innerHeight && sectionRect.bottom > 0;

        if (!isInView) return;

        cardsRef.current.forEach((card, i) => {
          if (!card) return;

          const isMobile = window.innerWidth < 768;
          if (isMobile) {
            gsap.set(card, { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 });
            return;
          }

          const isLeftColumn = i % 2 === 0;
          const isRow1 = i < 2;
          const isRow2 = i >= 2;

          const rect = card.getBoundingClientRect();
          // Row-specific movement for cascading overlap (50% up/down)
          let moveX = isLeftColumn ? -rect.width * 0.45 : rect.width * 0.35;
          let moveY = 0;

          // Each card moves 50% further down than the one before it in its column
          const rowIndex = Math.floor(i / 2);
          moveY = rowIndex * (rect.height * 0.5);

          if (!isScrollingUp) {
            // Scatter on scroll down - Faster duration
            gsap.to(card, {
              x: moveX,
              y: moveY,
              rotate: isLeftColumn ? -50 : 50,
              scale: 1,
              opacity: 0.8,
              duration: 0.2, // Faster animation
              ease: "power2.out",
              overwrite: "auto",
            });
          } else {
            // Close on scroll up - Faster duration
            gsap.to(card, {
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              opacity: 1,
              duration: 0.2, // Faster animation
              ease: "power2.out",
              overwrite: "auto",
            });
          }
        });
      };

      // Simple counting animation for values
      gsap.utils.toArray<HTMLElement>(".achieve-value").forEach((el) => {
        const target = parseInt(el.getAttribute("data-target") || "0");
        const counter = { val: 0 };
        gsap.to(counter, {
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.innerText = Math.floor(counter.val) + "+";
          },
        });
      });

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-black py-20 md:py-40 px-4 md:px-12 text-white relative z-10 overflow-hidden min-h-screen flex items-center justify-center"
    >
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 place-items-center">
          {achievements.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = item.hoverBg;
                el.style.boxShadow = `0 0 120px 20px ${item.shadowColor}, 0 0 60px 10px ${item.shadowColor}`;
                el.style.transform = "scale(1.04)";
                el.style.borderColor = item.hoverBg + "66";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = "";
                el.style.boxShadow = "";
                el.style.transform = "";
                el.style.borderColor = "";
              }}
              className={`achievement-card relative flex flex-col justify-between p-6 md:p-12 bg-white/5 border border-white/10 rounded-[2.5rem] md:rounded-[3rem] transition-all duration-500 cursor-pointer overflow-hidden w-full aspect-[4/3] max-w-[600px] will-change-transform`}
            >
              <div className="flex justify-between items-start">
                <h3
                  className="achieve-value text-[clamp(2.8rem,10vw,7rem)] font-black leading-none tracking-tighter"
                  data-target={item.value.replace("+", "")}
                >
                  0+
                </h3>
                <div className="w-4 h-4 bg-white/20 rounded-full mt-4 md:mt-6" />
              </div>

              <div className="flex justify-end">
                <h4 className="text-[clamp(1.1rem,2.5vw,2.5rem)] font-black leading-[1.1] text-right uppercase tracking-tighter max-w-[180px] md:max-w-[200px]">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
