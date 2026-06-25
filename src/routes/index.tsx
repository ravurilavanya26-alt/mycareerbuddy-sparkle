import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  Star,
  GraduationCap,
  Rocket,
  Target,
  Lightbulb,
  Heart,
  Trophy,
  BookOpen,
  Compass,
  Brain,
  Quote,
} from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import heroImg from "@/assets/hero-students.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MyCareerBuddy — Career Awareness Program for Students" },
      {
        name: "description",
        content:
          "MyCareerBuddy inspires students to dream big, discover possibilities and design a future they love.",
      },
      { property: "og:title", content: "MyCareerBuddy — Career Awareness for Students" },
      {
        property: "og:description",
        content:
          "A youthful, student-friendly platform for career awareness, motivation and growth.",
      },
    ],
  }),
  component: Home,
});

const QUOTES = [
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    tone: "warm",
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
    tone: "cool",
  },
  {
    text: "Your education is a dress rehearsal for a life that is yours to lead.",
    author: "Nora Ephron",
    tone: "sun",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    tone: "warm",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    tone: "cool",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    tone: "sun",
  },
];

const SUCCESS = [
  {
    icon: Target,
    title: "Set Bold Goals",
    body: "Turn what excites you into clear milestones — small steps build big futures.",
    grad: "bg-warm",
  },
  {
    icon: BookOpen,
    title: "Love Learning",
    body: "Stay curious. Every new skill becomes a doorway to a new opportunity.",
    grad: "bg-cool",
  },
  {
    icon: Trophy,
    title: "Celebrate Growth",
    body: "Progress over perfection. Each tiny win shapes the student you're becoming.",
    grad: "bg-sun",
  },
  {
    icon: Heart,
    title: "Build Confidence",
    body: "Trust your voice, your story, and your unique strengths in every room.",
    grad: "bg-warm",
  },
];

const MOTIVATION = [
  { icon: Compass, label: "Discover", text: "Explore who you are and what truly inspires you." },
  { icon: Brain, label: "Develop", text: "Grow the mindset and habits that future-you needs." },
  { icon: Rocket, label: "Design", text: "Shape a future that fits your dreams, not the crowd." },
];

function Home() {
  return (
    <div id="home" className="min-h-screen bg-hero overflow-x-hidden">
      <SiteNav />

      {/* HERO */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28">
        {/* Animated blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-10 h-72 w-72 animate-blob bg-pink/40 blur-3xl" />
          <div className="absolute right-[-4rem] top-32 h-80 w-80 animate-blob bg-peach/50 blur-3xl [animation-delay:-6s]" />
          <div className="absolute bottom-[-6rem] left-1/3 h-96 w-96 animate-blob bg-lilac/40 blur-3xl [animation-delay:-12s]" />
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-plum">
              <Sparkles className="h-3.5 w-3.5" /> For curious students
            </span>

            <h1 className="mt-5 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              My <span className="text-gradient">Career</span>
              <br /> Buddy
            </h1>

            <p className="mt-5 max-w-xl text-lg font-medium text-foreground/70 sm:text-xl">
              Career Awareness Program for Students — a friendly space to dream,
              discover and design the future you love.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <div className="flex -space-x-2">
                {["bg-warm", "bg-cool", "bg-sun", "bg-warm"].map((b, i) => (
                  <span
                    key={i}
                    className={`grid h-10 w-10 place-items-center rounded-full ${b} text-white ring-4 ring-background`}
                  >
                    <Star className="h-4 w-4" fill="currentColor" />
                  </span>
                ))}
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-foreground">10k+</div>
                <div className="text-sm text-foreground/60">young dreamers inspired</div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 sm:max-w-md">
              {[
                { n: "120+", l: "Career Paths" },
                { n: "50+", l: "Skill Tracks" },
                { n: "4.9★", l: "Loved by Students" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl p-3 text-center">
                  <div className="font-display text-xl font-extrabold text-gradient">{s.n}</div>
                  <div className="mt-0.5 text-[11px] font-medium text-foreground/60">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Illustration */}
          <div className="relative animate-fade-in [animation-delay:200ms]">
            <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-warm opacity-30 blur-2xl" />
            <div className="relative rounded-[2.2rem] glass-strong p-4 sm:p-6 shadow-glow">
              <img
                src={heroImg}
                alt="Diverse happy students with books, laptop and graduation cap"
                width={1280}
                height={1024}
                className="h-auto w-full"
              />

              {/* Floating chips */}
              <div className="absolute -left-4 top-10 animate-float glass rounded-2xl px-3 py-2 shadow-soft sm:-left-6">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-sun text-white">
                    <Lightbulb className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold text-foreground/60">Today</div>
                    <div className="text-sm font-bold">Spark an idea</div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-3 top-1/3 animate-float-slow glass rounded-2xl px-3 py-2 shadow-soft sm:-right-6">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-cool text-white">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold text-foreground/60">Goal</div>
                    <div className="text-sm font-bold">Dream big</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 left-10 animate-float glass rounded-2xl px-3 py-2 shadow-soft [animation-delay:-3s]">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-warm text-white">
                    <Rocket className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold text-foreground/60">Future</div>
                    <div className="text-sm font-bold">Launch ready</div>
                  </div>
                </div>
              </div>

              {/* spinning ring */}
              <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 animate-spin-slow opacity-60">
                <div className="h-full w-full rounded-full border-2 border-dashed border-coral/60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER INSPIRATION (QUOTES) */}
      <section id="about" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-plum">
                <Quote className="h-3.5 w-3.5" /> Career Inspiration
              </span>
              <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
                Words that <span className="text-gradient">light the way</span>
              </h2>
              <p className="mt-3 text-foreground/65">
                Tiny sparks of wisdom from people who once stood exactly where you stand today.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {QUOTES.map((q, i) => (
              <Reveal key={q.author} delay={i * 80}>
                <article
                  className={`group relative h-full overflow-hidden rounded-3xl glass-strong p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-glow`}
                >
                  <div
                    className={`absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity group-hover:opacity-70 ${
                      q.tone === "warm" ? "bg-warm" : q.tone === "cool" ? "bg-cool" : "bg-sun"
                    }`}
                  />
                  <div
                    className={`grid h-11 w-11 place-items-center rounded-2xl text-white ${
                      q.tone === "warm" ? "bg-warm" : q.tone === "cool" ? "bg-cool" : "bg-sun"
                    }`}
                  >
                    <Quote className="h-5 w-5" />
                  </div>
                  <p className="mt-5 font-display text-xl font-semibold leading-snug text-foreground">
                    “{q.text}”
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="h-px flex-1 bg-border" />
                    <span className="text-sm font-bold text-foreground/70">{q.author}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT SUCCESS */}
      <section id="hub" className="relative py-20 sm:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 animate-blob bg-pink/30 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5">
          <div className="grid items-end gap-6 sm:grid-cols-[1fr_auto]">
            <Reveal>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-plum">
                  <Trophy className="h-3.5 w-3.5" /> Student Success
                </span>
                <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
                  Grow into the <span className="text-gradient">best you</span>
                </h2>
                <p className="mt-3 max-w-xl text-foreground/65">
                  Real success starts with small daily habits. Here's what shapes confident,
                  curious and capable students.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUCCESS.map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
                  <div className={`absolute inset-x-0 -top-24 h-44 ${c.grad} opacity-90`} />
                  <div className="relative">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl glass-strong text-foreground">
                      <c.icon className="h-7 w-7 text-plum" />
                    </div>
                    <h3 className="mt-20 font-display text-xl font-extrabold tracking-tight">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/65">{c.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Achievement strip */}
          <Reveal>
            <div className="mt-12 grid gap-6 rounded-3xl glass-strong p-6 sm:grid-cols-4 sm:p-8">
              {[
                { n: "98%", l: "Feel more confident" },
                { n: "120+", l: "Careers introduced" },
                { n: "30 min", l: "A day to grow" },
                { n: "∞", l: "Possibilities ahead" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <div className="font-display text-3xl font-black text-gradient sm:text-4xl">
                    {s.n}
                  </div>
                  <div className="mt-1 text-sm font-medium text-foreground/65">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* MOTIVATION */}
      <section id="skills" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-warm p-8 shadow-glow sm:p-14">
            {/* decorative */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -left-10 -top-10 h-56 w-56 animate-float rounded-full bg-white/20 blur-2xl" />
              <div className="absolute -right-12 bottom-0 h-72 w-72 animate-float-slow rounded-full bg-accent/40 blur-3xl" />
              <div className="absolute right-10 top-10 animate-float-slow">
                <Star className="h-8 w-8 text-white/80" fill="currentColor" />
              </div>
              <div className="absolute left-12 bottom-12 animate-float">
                <Sparkles className="h-7 w-7 text-white/80" />
              </div>
              <div className="absolute right-1/3 bottom-6 animate-float [animation-delay:-2s]">
                <Heart className="h-6 w-6 text-white/80" fill="currentColor" />
              </div>
            </div>

            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <Reveal>
                <div className="text-white">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur">
                    <Rocket className="h-3.5 w-3.5" /> Your Future, Today
                  </span>
                  <h2 className="mt-4 font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
                    What will you become?
                  </h2>
                  <p className="mt-4 max-w-md text-white/90">
                    Imagine the version of you five years from now — kinder, braver, more curious.
                    That story starts with one small step today.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {["Curious", "Brave", "Creative", "Kind", "Driven"].map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold text-white backdrop-blur"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-3">
                {MOTIVATION.map((m, i) => (
                  <Reveal key={m.label} delay={i * 120}>
                    <div className="h-full rounded-2xl glass-strong p-5 text-foreground transition-transform duration-500 hover:-translate-y-2">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-cool text-white shadow-soft">
                        <m.icon className="h-6 w-6" />
                      </div>
                      <div className="mt-4 font-display text-2xl font-extrabold tracking-tight">
                        {m.label}
                      </div>
                      <p className="mt-1.5 text-sm text-foreground/70">{m.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 bg-background/70 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-warm text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-extrabold">
              My<span className="text-gradient">Career</span>Buddy
            </span>
          </div>
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} MyCareerBuddy — Made with{" "}
            <Heart className="inline h-3.5 w-3.5 text-coral" fill="currentColor" /> for students.
          </p>
        </div>
      </footer>
    </div>
  );
}
