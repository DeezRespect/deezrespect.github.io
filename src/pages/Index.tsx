import { useEffect, useRef, useState } from "react";
import SpotlightGreen from "../components/SpotlightGreen";
import Reveal from "../components/Reveal";

/* ---- Assets locales (reemplazá estos dos archivos por tus fotos,
        manteniendo los nombres, en src/assets/) ---- */
import VIOLET_IMG from "../assets/violeta.jpg";
import GREEN_IMG from "../assets/verde.jpg";
import TORREON_IMG from "../assets/torreon.webp";
const VIOLET_FALLBACK =
  "linear-gradient(160deg, #2a0a4a 0%, #6d28d9 50%, #4c1d95 100%)";
const GREEN_FALLBACK =
  "linear-gradient(160deg, #052e1b 0%, #15803d 50%, #166534 100%)";

/* El verde es mucho más claro que el violeta. Esta sombra lo lleva al mismo
   brillo sin cambiarle el tono, para que el texto blanco se lea igual en los dos. */
const GREEN_SHADE = "linear-gradient(rgba(6, 14, 4, 0.2), rgba(6, 14, 4, 0.2))";

/* Fondo de las tarjetas: oscuro para leer, translúcido para ver el fondo moverse. */
const CARD = "border border-white/15 bg-[rgba(9,11,10,0.44)] backdrop-blur-xl";

/* Captura opcional de Worldle26: guardala como src/assets/worldle26.png (o .jpg/.webp)
   y aparece sola en la tarjeta. Si no existe, la tarjeta se muestra sin imagen. */
const WORLDLE_IMG = Object.values(
  import.meta.glob("../assets/worldle26.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  })
)[0] as string | undefined;

const ROLES = ["Software Developer", "Flutter & Python", "Builder", "Teacher"];

type Link = { label: string; href: string };
type Project = {
  name: string;
  status: string;
  blurb: string;
  built: string;
  tags: string[];
  links: Link[];
  image?: string;
};

const PROJECTS: Project[] = [
  {
    name: "Torreon",
    status: "Open source · v1.1",
    blurb:
      "Security posture tool that shows what a website exposes to anyone, what someone could do with it, and which fixes stop it.",
    built:
      "Python scanner with 16 passive checks mapped to ISO 27001, NIST CSF, CIS Controls and Argentine regulations (BCRA, DA 641/2021), a local web app with a repair simulator, scan-to-scan comparison that verifies fixes with evidence, a command line for CI, reports in English and Spanish, and an offline test suite.",
    tags: ["Python", "Cybersecurity", "TLS & DNS", "Jinja2", "pytest", "GitHub Actions"],
    links: [
      { label: "Website", href: "https://deezrespect.github.io/Torreon/" },
      { label: "Sample report", href: "https://deezrespect.github.io/Torreon/sample/report.html" },
      { label: "Code", href: "https://github.com/DeezRespect/Torreon" },
    ],
    image: TORREON_IMG,
  },
  {
    name: "HexPad",
    status: "Released · v1.2",
    blurb:
      "Desktop app to play Teamfight Tactics on PC with any controller (Xbox, PlayStation, Switch Pro). No drivers or scripts.",
    built:
      "Input mapping engine, web-based settings UI, Windows installer and portable build, CI with tests, EN/ES docs.",
    tags: ["Python", "pygame-ce", "pywebview", "PyInstaller", "GitHub Actions"],
    links: [
      { label: "Code", href: "https://github.com/DeezRespect/HexPad" },
      { label: "Download", href: "https://github.com/DeezRespect/HexPad/releases/latest" },
    ],
    image:
      "https://raw.githubusercontent.com/DeezRespect/HexPad/main/docs/hexpad-demo.gif",
  },
  {
    name: "Worldle26",
    status: "Live",
    blurb:
      "Daily World Cup 2026 player-guessing game with a 1,248-player database and real daily traffic.",
    built:
      "Game logic and daily puzzle rotation in vanilla JS, player database, launch and bug fixing under live traffic.",
    tags: ["JavaScript", "HTML/CSS", "AdSense"],
    links: [{ label: "Play", href: "https://worldle26.com" }],
    image: WORLDLE_IMG,
  },
  {
    name: "Rastro",
    status: "Open beta soon · Google Play",
    blurb:
      "Pet-rescue app for Argentina: report lost, found or adoptable pets on a live map.",
    built:
      "Full Flutter app, Firebase auth/Firestore/Storage, map with geolocated reports, AI image recognition and content moderation. Completed Google Play closed testing with real testers.",
    tags: ["Flutter", "Firebase", "Google Maps", "Roboflow"],
    links: [],
  },
  {
    name: "BudgetPulse",
    status: "Open source",
    blurb:
      "Personal-finance analyzer: monthly summary, category breakdown, anomaly detection and savings-goal ETA.",
    built:
      "Python CLI that ingests any CSV export and outputs a JSON report, plus a dependency-free dashboard.",
    tags: ["Python", "pandas", "Chart.js"],
    links: [{ label: "Code", href: "https://github.com/DeezRespect/BudgetPulse" }],
  },
];

function BgLayer({
  image,
  fallback,
  opacity,
  shade,
}: {
  image: string;
  fallback: string;
  opacity: number;
  shade?: string;
}) {
  return (
    <div
      className="fixed inset-0 z-0 bg-center bg-cover bg-no-repeat pointer-events-none"
      style={{
        backgroundImage: [shade, `url("${image}")`, fallback].filter(Boolean).join(", "),
        opacity,
      }}
    />
  );
}

/* Sombra difusa detrás del texto que va directo sobre el fondo, sin tarjeta.
   Permite dejar el resto de la imagen más clara. */
function TextShade({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 rounded-[6rem] bg-[rgba(8,8,12,0.46)] blur-3xl ${className}`}
    />
  );
}

/* Los títulos van sobre la imagen: un halo oscuro los separa del fondo. */
const HEADING = "[text-shadow:0_0_28px_rgba(0,0,0,0.75),0_0_10px_rgba(0,0,0,0.55)]";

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

  // Rol que cicla (se desactiva con "reducir movimiento")
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
      <BgLayer image={GREEN_IMG} fallback={GREEN_FALLBACK} opacity={progress} shade={GREEN_SHADE} />
      <SpotlightGreen image={GREEN_IMG} fallback={GREEN_FALLBACK} shade={GREEN_SHADE} />
      {/* Oscurecido suave para legibilidad */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/40 via-black/15 to-black/45" />

      {/* Nav */}
      <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
        <nav className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2 py-2 backdrop-blur-md">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 font-display text-[13px] italic">
            JH
          </span>
          <span className="mx-1 hidden h-5 w-px bg-white/15 sm:block" />
          {["Work", "About", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="rounded-full px-3 py-1.5 text-xs text-white/85 transition-colors hover:bg-white/10 hover:text-white sm:px-4 sm:text-sm"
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
          className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
        >
          <TextShade className="left-1/2 top-1/2 h-[26rem] w-[min(100%,44rem)] -translate-x-1/2 -translate-y-1/2" />
          <Reveal delay={0}>
            <p className={`mb-6 text-xs uppercase tracking-[0.35em] text-white ${HEADING}`}>
              Portfolio '26
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mb-5 font-display text-6xl italic leading-[0.9] tracking-tight md:text-8xl lg:text-9xl">
              Joaquín Hernández
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mb-6 text-lg text-white/90 md:text-xl">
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
            <p className="mb-10 max-w-md text-sm text-white/90 md:text-base">
              I build mobile apps, Python tools and web products — and ship
              them: from a controller app for TFT to a World&nbsp;Cup game.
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
                className="rounded-full border-2 border-white/40 bg-black/40 px-7 py-3.5 text-sm text-white backdrop-blur-md transition-colors hover:border-white/80"
              >
                Get in touch
              </a>
            </div>
          </Reveal>

          <div className="mt-16 flex flex-col items-center gap-3">
            <span className={`text-[10px] uppercase tracking-[0.25em] text-white ${HEADING}`}>
              Scroll
            </span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/20">
              <span className="scroll-dot absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-white to-transparent" />
            </span>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="relative mx-auto max-w-3xl px-6 py-28 md:py-36">
          <TextShade className="inset-x-0 bottom-20 top-20 md:bottom-28 md:top-28" />
          <Reveal variant="left">
            <h2 className={`mb-4 font-display text-3xl italic md:text-4xl ${HEADING}`}>About</h2>
          </Reveal>
          <Reveal variant="line" delay={150} className="origin-left">
            <div className="mb-8 h-px w-24 bg-white/40" />
          </Reveal>
          <Reveal variant="up" delay={250}>
            <p className="text-base leading-relaxed text-white/90 md:text-lg">
              I'm a software developer from Patagonia. I work mostly with
              Flutter, Firebase, Python and JavaScript/TypeScript. I've built
              freelance mobile apps for clients and my own products end to end:
              design, code, testing, release and support. I like shipping
              small, useful tools and iterating with real users. Fluent in
              English (B2) and Spanish.
            </p>
          </Reveal>

          <Reveal variant="up" delay={150}>
            <h3 className={`mb-4 mt-16 font-display text-2xl italic md:text-3xl ${HEADING}`}>
              Teaching
            </h3>
          </Reveal>
          <Reveal variant="up" delay={250}>
            <p className="mb-6 text-base leading-relaxed text-white/90 md:text-lg">
              Since 2025 I teach web development, server infrastructure and IoT
              at a technical high school in Comodoro Rivadavia. Teaching made me
              a better engineer: if I can explain it to a teenager, I
              understand it.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                t: "Explaining clearly",
                d: "I turn technical topics into simple steps, docs and examples for people with no background.",
              },
              {
                t: "Hands-on projects",
                d: "My students build and publish real websites on GitHub Pages and wire up IoT systems.",
              },
              {
                t: "People skills",
                d: "Daily work with students, families and staff: patience, feedback and keeping everyone on track.",
              },
            ].map((x, i) => (
              <Reveal key={x.t} variant="up" delay={300 + i * 90}>
                <div className={`h-full rounded-2xl p-5 ${CARD}`}>
                  <p className="mb-2 font-display text-lg italic">{x.t}</p>
                  <p className="text-sm text-white/80">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="relative mx-auto max-w-5xl px-6 py-28 md:py-36">
          <TextShade className="left-0 top-20 h-28 w-80 md:top-28" />
          <Reveal variant="left">
            <h2 className={`mb-10 font-display text-3xl italic md:text-4xl ${HEADING}`}>
              Selected work
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.name} variant="up" delay={i * 90} className={i === 0 ? "sm:col-span-2" : ""}>
                <article className={`flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-white/35 ${CARD}`}>
                  {p.image && (
                    <img
                      src={p.image}
                      alt={`${p.name} demo`}
                      loading="lazy"
                      className="max-h-72 w-full border-b border-white/10 bg-black/40 object-contain"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl italic">{p.name}</h3>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-white/90">
                        {p.status}
                      </span>
                    </div>
                    <p className="mb-3 text-sm text-white/90">{p.blurb}</p>
                    <p className="mb-4 text-xs leading-relaxed text-white/85">
                      <span className="text-white">What I built: </span>
                      {p.built}
                    </p>
                    <div className="mb-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/20 px-2.5 py-1 text-[11px] text-white/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2">
                      {p.links.length ? (
                        p.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full border border-white/25 px-4 py-1.5 text-xs text-white transition-colors hover:border-white/70 hover:bg-white/10"
                          >
                            {l.label} ↗
                          </a>
                        ))
                      ) : (
                        <span className="text-xs text-white/85">Private repo · demo on request</span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="relative mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-28 text-center"
        >
          <TextShade className="left-1/2 top-1/2 h-[24rem] w-[min(100%,36rem)] -translate-x-1/2 -translate-y-1/2" />
          <Reveal variant="scale">
            <h2 className="mb-6 font-display text-4xl italic md:text-6xl">
              Let's build something.
            </h2>
          </Reveal>
          <Reveal variant="up" delay={150}>
            <p className="mb-10 max-w-md text-white/90">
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
                className="rounded-full border-2 border-white/40 bg-black/40 px-7 py-3.5 text-sm text-white backdrop-blur-md transition-colors hover:border-white/80"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/DeezRespect"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-white/40 bg-black/40 px-7 py-3.5 text-sm text-white backdrop-blur-md transition-colors hover:border-white/80"
              >
                GitHub
              </a>
            </div>
          </Reveal>
          <p className="mt-16 text-xs uppercase tracking-[0.25em] text-white/85">
            @DeezRespect · {new Date().getFullYear()}
          </p>
        </section>
      </main>
    </div>
  );
}