import { useEffect, useRef, useState, type ReactNode } from "react";

type Variant = "up" | "left" | "scale" | "line";

type Props = {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
};

/** Revela su contenido cuando entra al viewport (una sola vez). */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hiddenBy: Record<Variant, string> = {
    up: "translate-y-8",
    left: "-translate-x-8",
    scale: "scale-95",
    line: "scale-x-0",
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown
          ? "opacity-100 translate-x-0 translate-y-0 scale-100 scale-x-100"
          : `opacity-0 ${hiddenBy[variant]}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
