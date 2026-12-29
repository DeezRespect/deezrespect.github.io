import { useEffect, useRef } from "react";

const SPOTLIGHT_R = 260;

type Props = {
  image: string;
  fallback: string;
  shade?: string;
};

/**
 * Capa de verde revelada por un spotlight suave que sigue al cursor.
 * Usa una máscara CSS (radial-gradient) movida con variables CSS:
 * sin canvas ni toDataURL por frame. Se apaga en pantallas táctiles
 * y con "reducir movimiento", y solo anima mientras el cursor se mueve.
 */
export default function SpotlightGreen({ image, fallback, shade }: Props) {
  const revealRef = useRef<HTMLDivElement>(null);
  const enabled =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!enabled) return;
    const el = revealRef.current;
    if (!el) return;

    const target = { x: -999, y: -999 };
    const pos = { x: -999, y: -999 };
    let raf: number | null = null;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      el.style.setProperty("--x", `${pos.x}px`);
      el.style.setProperty("--y", `${pos.y}px`);
      const done = Math.abs(target.x - pos.x) < 0.5 && Math.abs(target.y - pos.y) < 0.5;
      raf = done ? null : requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (pos.x === -999) {
        pos.x = target.x;
        pos.y = target.y;
      }
      if (raf === null) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  const mask = `radial-gradient(circle ${SPOTLIGHT_R}px at var(--x, -999px) var(--y, -999px), #000 0%, #000 40%, rgba(0,0,0,0.75) 60%, rgba(0,0,0,0.4) 75%, rgba(0,0,0,0.12) 88%, transparent 100%)`;

  return (
    <div
      ref={revealRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 bg-center bg-cover bg-no-repeat pointer-events-none"
      style={{
        backgroundImage: [shade, `url("${image}")`, fallback].filter(Boolean).join(", "),
        opacity: 0.9,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
}
