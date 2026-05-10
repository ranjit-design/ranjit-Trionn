"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const dot = dotRef.current;
    if (!glow || !dot) return;

    // Start offscreen
    gsap.set([glow, dot, "#cursor-light", "#cursor-view-project"], { x: -300, y: -300 });
    gsap.set([glow, "#cursor-light", "#cursor-view-project"], { opacity: 0 });
    gsap.set(dot, { opacity: 0 });

    let mouseX = -300;
    let mouseY = -300;
    let isDragging = false;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows instantly
      gsap.to(dot, {
        x: mouseX - 6,
        y: mouseY - 6,
        duration: 0,
      });

      // Glow orb follows with lag (smoke effect)
      gsap.to(glow, {
        x: mouseX - 250,
        y: mouseY - 250,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
      });

      // Sharp light follows with less lag
      gsap.to("#cursor-light", {
        x: mouseX - 50,
        y: mouseY - 50,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      });

      // View project cursor text
      gsap.to("#cursor-view-project", {
        x: mouseX,
        y: mouseY,
        duration: 0.15,
        ease: "power2.out",
      });
    };

    const onMouseLeave = () => {
      gsap.to([glow, "#cursor-light"], { opacity: 0, duration: 0.5 });
      gsap.to(dot, { opacity: 0, duration: 0.3 });
    };

    const onMouseEnter = () => {
      gsap.to([glow, "#cursor-light"], { opacity: 1, duration: 0.5 });
      gsap.to(dot, { opacity: 1, duration: 0.3 });
    };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a") || target.closest("button");
      const isProjectImage = target.closest(".cursor-view-project");
      const isDragArea = target.closest(".cursor-drag");

      if (link) {
        // Hide normal dot (we will just show dense smoke)
        gsap.to(dot, { scale: 8, backgroundColor: "transparent", border: "1px solid #B5FFF3", duration: 0.3 });
        gsap.to(glow, { scale: 2, duration: 0.5 });
        
        // Button text becomes bigger, border disappears
        gsap.to(link, { scale: 1.05, borderColor: "transparent", duration: 0.3 });

        // Trigger more smoke
        document.dispatchEvent(new CustomEvent("buttonHover", { detail: true }));
      } else if (isProjectImage) {
        gsap.to(dot, { opacity: 0, duration: 0.2 });
        gsap.to(glow, { scale: 0.5, opacity: 0, duration: 0.3 });
        gsap.to("#cursor-view-project", { scale: 1, opacity: 1, duration: 0.3 });
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a") || target.closest("button");
      const isProjectImage = target.closest(".cursor-view-project");
      const isDragArea = target.closest(".cursor-drag");

      if (link) {
        // Restore normal dot
        gsap.to(dot, { opacity: 1, scale: 1, backgroundColor: "white", border: "0px solid transparent", duration: 0.3 });
        gsap.to(glow, { scale: 1, duration: 0.5 });
        
        // Restore button
        gsap.to(link, { scale: 1, clearProps: "borderColor", duration: 0.3 });

        document.dispatchEvent(new CustomEvent("buttonHover", { detail: false }));
      } else if (isProjectImage) {
        gsap.to(dot, { opacity: 1, duration: 0.3 });
        gsap.to(glow, { scale: 1, opacity: 1, duration: 0.3 });
        gsap.to("#cursor-view-project", { scale: 0.5, opacity: 0, duration: 0.2 });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mouseout", onMouseOut);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  return (
    <>
      {/* Primary smoky glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 pointer-events-none z-[9990] hidden lg:block"
        style={{
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(193,255,114,0.15) 0%, rgba(193,255,114,0.05) 40%, transparent 70%)",
          filter: "blur(40px)",
          mixBlendMode: "screen",
        }}
      />
      {/* Secondary sharper light source */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9991] hidden lg:block"
        id="cursor-light"
        style={{
          width: 100,
          height: 100,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(193,255,114,0.3) 0%, transparent 70%)",
          filter: "blur(10px)",
          mixBlendMode: "screen",
        }}
      />
      {/* Small precise dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "white",
          mixBlendMode: "difference",
        }}
      />
      {/* View Project text cursor for image cards */}
      <div
        id="cursor-view-project"
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:flex flex-col items-center justify-center opacity-0 uppercase font-black text-[#C1FF72] tracking-[0.2em] leading-tight"
        style={{
          transform: "translate(-50%, -50%) scale(0.5)",
          fontSize: "10px",
          mixBlendMode: "difference", // This ensures it stands out on all backgrounds
        }}
      >
        <span>View</span>
        <span>Project</span>
      </div>
    </>
  );
}
