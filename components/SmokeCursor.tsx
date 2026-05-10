"use client";

import { useEffect, useRef } from "react";

// ─── Particle Type ─────────────────────────────────────────────────────────────
interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  decay: number;
  grow: number;
  rotation: number;
  rotationSpeed: number;
  hue: number; // slight colour variance for richness
}

function spawnParticle(x: number, y: number): SmokeParticle {
  const angle = (Math.random() - 0.5) * Math.PI * 2;
  const speed = 0.2 + Math.random() * 0.8;
  return {
    x: x + (Math.random() - 0.5) * 4,
    y: y + (Math.random() - 0.5) * 4,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 0.5, // Slight upward drift
    radius: 4 + Math.random() * 8,
    opacity: 0.3 + Math.random() * 0.3, // Slightly reduced base opacity (was 0.4-0.8)
    decay: 0.004 + Math.random() * 0.004, // Faster decay for a shorter trail (was 0.002-0.005)
    grow: 0.1 + Math.random() * 0.2, // Slower growth for subtler puffs (was 0.15-0.4)
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.01,
    hue: 0, // Using saturation/lightness for grays
  };
}

export default function SmokeCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<SmokeParticle[]>([]);
  const mouse = useRef({ x: -500, y: -500, lastX: -500, lastY: -500 });
  const active = useRef(false);
  const isHoveringButton = useRef(false);
  const isPurpleMode = useRef(false);
  const flashAlpha = useRef(0);
  const rafId = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.lastX = mouse.current.x;
      mouse.current.lastY = mouse.current.y;
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      active.current = true;
    };

    const onMouseLeave = () => { active.current = false; };
    const onMouseEnter = () => { active.current = true; };
    const onButtonHover = (e: any) => { isHoveringButton.current = e.detail; };
    const onPurpleMode = (e: any) => { 
      isPurpleMode.current = e.detail;
      if (e.detail) flashAlpha.current = 1; // Trigger initial flash
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("buttonHover", onButtonHover);
    document.addEventListener("purpleMode", onPurpleMode);

    const render = () => {
      rafId.current = requestAnimationFrame(render);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const { x, y, lastX, lastY } = mouse.current;
      const speed = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2));
      const isPurple = isPurpleMode.current;

      // Draw Lightning Flash & Circular Indicator
      if (isPurple) {
        // Advanced Spotlight Focus Effect
        ctx.save();
        
        // Outer soft focus glow
        const outerSpotlight = ctx.createRadialGradient(x, y, 0, x, y, 120);
        outerSpotlight.addColorStop(0, `rgba(168, 85, 247, 0.1)`);
        outerSpotlight.addColorStop(1, `rgba(168, 85, 247, 0)`);
        ctx.fillStyle = outerSpotlight;
        ctx.beginPath();
        ctx.arc(x, y, 120, 0, Math.PI * 2);
        ctx.fill();

        // Inner sharp spotlight focus
        const innerSpotlight = ctx.createRadialGradient(x, y, 0, x, y, 60);
        innerSpotlight.addColorStop(0, `rgba(255, 255, 255, 0.25)`);
        innerSpotlight.addColorStop(0.5, `rgba(168, 85, 247, 0.2)`);
        innerSpotlight.addColorStop(1, `rgba(168, 85, 247, 0)`);
        ctx.fillStyle = innerSpotlight;
        ctx.globalCompositeOperation = "screen";
        ctx.beginPath();
        ctx.arc(x, y, 60, 0, Math.PI * 2);
        ctx.fill();

        // Core focus point (very small and intense)
        const coreFocus = ctx.createRadialGradient(x, y, 0, x, y, 15);
        coreFocus.addColorStop(0, `rgba(255, 255, 255, 0.6)`);
        coreFocus.addColorStop(1, `rgba(255, 255, 255, 0)`);
        ctx.fillStyle = coreFocus;
        ctx.beginPath();
        ctx.arc(x, y, 15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();

        // Flickering Lightning Flash
        if (Math.random() > 0.93) flashAlpha.current = 0.3 + Math.random() * 0.4;
        flashAlpha.current *= 0.85; // Decay flash

        if (flashAlpha.current > 0.01) {
          const flashGrad = ctx.createRadialGradient(x, y, 0, x, y, 150);
          flashGrad.addColorStop(0, `rgba(168, 85, 247, ${flashAlpha.current * 0.4})`);
          flashGrad.addColorStop(1, `rgba(168, 85, 247, 0)`);
          ctx.fillStyle = flashGrad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        // Circular Indicator around Cursor
        ctx.beginPath();
        ctx.arc(x, y, 35, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(168, 85, 247, ${0.4 + Math.random() * 0.3})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 10]); // Dashed circle for energy look
        ctx.lineDashOffset -= 1;
        ctx.stroke();
        ctx.setLineDash([]); // Reset
        
        // Inner Glow
        const innerGlow = ctx.createRadialGradient(x, y, 0, x, y, 40);
        innerGlow.addColorStop(0, `rgba(168, 85, 247, 0.3)`);
        innerGlow.addColorStop(1, `rgba(168, 85, 247, 0)`);
        ctx.fillStyle = innerGlow;
        ctx.fill();
      }

      if (active.current) {
        const isHover = isHoveringButton.current;
        const isPurple = isPurpleMode.current;
        // Further reduced particle counts for an ultra-subtle effect
        const count = isPurple ? 2 : (isHover ? 1 : (speed > 5 ? 1 : (Math.random() > 0.95 ? 1 : 0)));
        
        for (let i = 0; i < count; i++) {
          const p = spawnParticle(x, y);
          if (isPurple) {
            p.radius *= 0.6; // Much smaller radius (was 2.5)
            p.opacity = 0.3 + Math.random() * 0.2; // Much lower opacity (was 0.8-1.0)
            p.vx *= 1.5; // Tighter movement
            p.vy *= 1.5;
            p.grow *= 0.5; // Grow less
            p.decay *= 1.5; // Last shorter (was 0.5)
          } else if (isHover) {
            p.radius *= 1.5;
            p.opacity *= 1.2;
            p.vx *= 2;
            p.vy *= 2;
          }
          // Inherit some mouse velocity
          p.vx += (x - lastX) * 0.1;
          p.vy += (y - lastY) * 0.1;
          particles.current.push(p);
        }
      }

      if (particles.current.length > 800) {
        particles.current.splice(0, particles.current.length - 800);
      }

      particles.current = particles.current.filter((p) => p.opacity > 0.001);

      for (const p of particles.current) {
        // Advanced Physics: Fluid-like movement
        p.vx += (Math.random() - 0.5) * 0.15; // Jitter/Turbulence
        p.vy -= 0.02; // Buoyancy (smoke rises)
        
        p.vx *= 0.99; // Air resistance
        p.vy *= 0.99;
        
        p.x += p.vx;
        p.y += p.vy;
        
        p.radius += p.grow;
        p.opacity -= p.decay;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // Color logic: Purple flash or Light Gray
        const isPurple = isPurpleMode.current;
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.radius);
        const alpha = p.opacity;
        
        if (isPurple) {
          // Tighter, subtle Purple Gradient
          grad.addColorStop(0, `rgba(168, 85, 247, ${alpha})`); // core purple
          grad.addColorStop(0.5, `rgba(147, 51, 234, ${alpha * 0.3})`); // rapid fade
          grad.addColorStop(1, `rgba(147, 51, 234, 0)`);
        } else {
          // More intense Light Gray Palette
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.3, `rgba(230, 230, 230, ${alpha * 0.9})`);
          grad.addColorStop(0.6, `rgba(200, 200, 200, ${alpha * 0.5})`);
          grad.addColorStop(1, `rgba(180, 180, 180, 0)`);
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        
        // Draw slightly irregular shapes for more natural smoke
        const sides = 6;
        const size = p.radius;
        for (let i = 0; i < sides; i++) {
          const angle = (i * Math.PI * 2) / sides;
          const rx = size * (0.8 + Math.random() * 0.4);
          const ry = size * (0.8 + Math.random() * 0.4);
          const px = Math.cos(angle) * rx;
          const py = Math.sin(angle) * ry;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      
      // Update last position for speed calculation
      mouse.current.lastX = x;
      mouse.current.lastY = y;
    };

    render();

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("buttonHover", onButtonHover);
      document.removeEventListener("purpleMode", onPurpleMode);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none hidden lg:block"
      style={{
        zIndex: 9985,          // above page content, below custom cursor dot
        mixBlendMode: "screen", // blends softly over dark backgrounds
      }}
    />
  );
}
