import { useEffect, useRef } from "react";

const SPOTLIGHT_R = 260;

type Props = {
  image: string;
  fallback: string;
};

/** Capa de verde revelada por un spotlight suave que sigue al cursor. */
export default function SpotlightGreen({ image, fallback }: Props) {
  const mouse = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  // Canvas al tamaño del viewport
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Loop: suaviza el mouse y redibuja la máscara (sin estado de React por frame)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    const draw = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1;
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1;

      const canvas = canvasRef.current;
      const reveal = revealRef.current;
      if (canvas && reveal) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const cx = smooth.current.x;
          const cy = smooth.current.y;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, SPOTLIGHT_R);
          g.addColorStop(0, "rgba(255,255,255,1)");
          g.addColorStop(0.4, "rgba(255,255,255,1)");
          g.addColorStop(0.6, "rgba(255,255,255,0.75)");
          g.addColorStop(0.75, "rgba(255,255,255,0.4)");
          g.addColorStop(0.88, "rgba(255,255,255,0.12)");
          g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, SPOTLIGHT_R, 0, Math.PI * 2);
          ctx.fill();
          const url = canvas.toDataURL();
          reveal.style.maskImage = `url(${url})`;
          reveal.style.webkitMaskImage = `url(${url})`;
          reveal.style.maskSize = "100% 100%";
          reveal.style.webkitMaskSize = "100% 100%";
          reveal.style.maskRepeat = "no-repeat";
          reveal.style.webkitMaskRepeat = "no-repeat";
        }
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ display: "none" }}
      />
      <div
        ref={revealRef}
        className="fixed inset-0 z-0 bg-center bg-cover bg-no-repeat pointer-events-none"
        style={{ backgroundImage: `url("${image}"), ${fallback}`, opacity: 0.9 }}
      />
    </>
  );
}
