import { useEffect, useRef, useState } from "react";
import SpotlightGreen from "../components/SpotlightGreen";
import Reveal from "../components/Reveal";

/* ---- Assets locales (reemplazá estos dos archivos por tus fotos,
        manteniendo los nombres, en src/assets/) ---- */
import VIOLET_IMG from "../assets/violeta.jpg";
import GREEN_IMG from "../assets/verde.jpg";
const VIOLET_FALLBACK =
  "linear-gradient(160deg, #2a0a4a 0%, #6d28d9 50%, #4c1d95 100%)";
const GREEN_FALLBACK =
  "linear-gradient(160deg, #052e1b 0%, #15803d 50%, #166534 100%)";

const ROLES = ["Mobile Developer", "Fullstack", "Builder", "Teacher"];

type Project = {
  name: string;
  blurb: string;
  tags: string[];
  href: string | null;
};

const PROJECTS: Project[] = [
  {
    name: "Rastro",
    blurb:
      "Pet-rescue app for Argentina. AI image recognition, content moderation, closed beta on Google Play.",
    tags: ["Flutter", "Firebase", "Roboflow"],
    href: null,
  },
  {
    name: "ScentAR",
    blurb:
      "AR companion for perfume collectors — social feed, reviews and story sharing.",
    tags: ["Flutter", "AR", "BLoC"],
    href: null,
  },
  {
    name: "Worldle26",
    blurb:
      "Daily World Cup player-guessing game with live traffic. Built around the 2026 cup.",
    tags: ["JavaScript", "Web", "AdSense"],
    href: "https://worldle26.com",
  },
  {
    name: "BudgetPulse",
    blurb:
      "Personal-finance dashboard with anomaly detection over your spending.",
    tags: ["Python", "pandas", "Chart.js"],
    href: null,
  },
  {
    name: "ReviewShield",
    blurb:
      "AI reputation manager that helps local businesses handle their Google reviews. In progress.",
    tags: ["SaaS", "AI", "Flutter"],
    href: null,
  },
];

function BgLayer({
  image,
  fallback,
  opacity,
}: {
  image: string;
  fallback: string;
  opacity: number;
}) {
  return (
    <div
      className="fixed inset-0 z-0 bg-center bg-cover bg-no-repeat pointer-events-none"
      style={{ backgroundImage: `url("${image}"), ${fallback}`, opacity }}
    />
  );
}

export default function Index() {
  const [progress, setProgress] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const tickingRef = useRef(false);

  // Progreso de scroll 0 → 1
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(Math.min(1, Math.max(0, p)));
      tickingRef.current = false;
    };
    const onScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Rol que cicla
  useEffect(() => {
    const id = window.setInterval(
      () => setRoleIndex((i) => (i + 1) % ROLES.length),
      2000
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative min-h-screen w-full text-text-primary antialiased">
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes scrollDot { 0% { transform: translateY(-100%); } 100% { transform: translateY(200%); } }
        .scroll-dot { animation: scrollDot 1.5s ease-in-out infinite; }
      `}</style>

      {/* Fondos: violeta fijo + verde global (scroll) + verde spotlight (cursor) */}
      <BgLayer image={VIOLET_IMG} fallback={VIOLET_FALLBACK} opacity={1} />
      <BgLayer image={GREEN_IMG} fallback={GREEN_FALLBACK} opacity={progress} />
      <SpotlightGreen image={GREEN_IMG} fallback={GREEN_FALLBACK} />
      {/* Oscurecido suave para legibilidad */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/45 via-black/15 to-black/55" />

      {/* Nav */}
      <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
        <nav className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-2 py-2 backdrop-blur-md">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 font-display text-[13px] italic">
            JH
          </span>
          <span className="mx-1 hidden h-5 w-px bg-white/15 sm:block" />
          {["Work", "About", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="rounded-full px-3 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:px-4 sm:text-sm"
            >
              {l}
            </a>
          ))}
        </nav>
      </header>

      <main className="relative z-10">
        {/* HERO */}
        <section
          id="home"
          className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
        >
          <Reveal delay={0}>
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-white/60">
              Portfolio '26
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mb-5 font-display text-6xl italic leading-[0.9] tracking-tight md:text-8xl lg:text-9xl">
              Joaquín Hernández
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mb-6 text-lg text-white/75 md:text-xl">
              A{" "}
              <span
                key={roleIndex}
                className="inline-block animate-role-fade-in font-display italic text-white"
              >
                {ROLES[roleIndex]}
              </span>{" "}
              based in Patagonia.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <p className="mb-10 max-w-md text-sm text-white/60 md:text-base">
              I build Flutter &amp; Firebase apps and ship small products — from
              pet-rescue tools to World&nbsp;Cup games.
            </p>
          </Reveal>
          <Reveal delay={480}>
            <div className="inline-flex gap-4">
              <a
                href="#work"
                className="rounded-full bg-white px-7 py-3.5 text-sm text-black transition-transform hover:scale-105"
              >
                See Work
              </a>
              <a
                href="#contact"
                className="rounded-full border-2 border-white/30 px-7 py-3.5 text-sm text-white transition-colors hover:border-white/70"
              >
                Get in touch
              </a>
            </div>
          </Reveal>

          <div className="mt-16 flex flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Scroll
            </span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/20">
              <span className="scroll-dot absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-white to-transparent" />
            </span>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-3xl px-6 py-28 md:py-36">
          <Reveal variant="left">
            <h2 className="mb-4 font-display text-3xl italic md:text-4xl">About</h2>
          </Reveal>
          <Reveal variant="line" delay={150} className="origin-left">
            <div className="mb-8 h-px w-24 bg-white/40" />
          </Reveal>
          <Reveal variant="up" delay={250}>
            <p className="text-base leading-relaxed text-white/80 md:text-lg">
              I'm a computer science student and freelance mobile developer, and
              I teach web development and server infrastructure at a technical
              high school in Comodoro Rivadavia. I work mostly in Flutter,
              Firebase, Dart and Python, with a product-company mindset: I'd
              rather ship and iterate small apps than wait for permission.
              Lately I've been building daily-traffic games, finance tooling and
              an AI SaaS for local businesses.
            </p>
          </Reveal>
        </section>

        {/* WORK */}
        <section id="work" className="mx-auto max-w-5xl px-6 py-28 md:py-36">
          <Reveal variant="left">
            <h2 className="mb-10 font-display text-3xl italic md:text-4xl">
              Selected work
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {PROJECTS.map((p, i) => {
              const Wrapper = p.href ? "a" : "div";
              return (
                <Reveal key={p.name} variant="up" delay={i * 90}>
                  <Wrapper
                    {...(p.href
                      ? { href: p.href, target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group block h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/10"
                  >
                    <div className="mb-2 flex items-baseline justify-between">
                      <h3 className="font-display text-2xl italic">{p.name}</h3>
                      {p.href && (
                        <span className="text-white/50 transition-transform group-hover:translate-x-0.5">
                          ↗
                        </span>
                      )}
                    </div>
                    <p className="mb-4 text-sm text-white/70">{p.blurb}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </Wrapper>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-28 text-center"
        >
          <Reveal variant="scale">
            <h2 className="mb-6 font-display text-4xl italic md:text-6xl">
              Let's build something.
            </h2>
          </Reveal>
          <Reveal variant="up" delay={150}>
            <p className="mb-10 max-w-md text-white/65">
              Based in Comodoro Rivadavia, Argentina — open to remote work and
              collaborations.
            </p>
          </Reveal>
          <Reveal variant="up" delay={300}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:joahern8@gmail.com"
                className="rounded-full bg-white px-7 py-3.5 text-sm text-black transition-transform hover:scale-105"
              >
                Email me
              </a>
              <a
                href="https://www.linkedin.com/in/joaquin-hernandeez/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-white/30 px-7 py-3.5 text-sm text-white transition-colors hover:border-white/70"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/DeezRespect"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-white/30 px-7 py-3.5 text-sm text-white transition-colors hover:border-white/70"
              >
                GitHub
              </a>
            </div>
          </Reveal>
          <p className="mt-16 text-xs uppercase tracking-[0.25em] text-white/40">
            @DeezRespect · {new Date().getFullYear()}
          </p>
        </section>
      </main>
    </div>
  );
}