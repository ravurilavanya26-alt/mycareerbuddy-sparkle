import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  Target,
  Eye,
  Flag,
  Compass,
  BookOpen,
  Brain,
  MapPin,
  Lightbulb,
  Heart,
  ShieldCheck,
  Users,
  GraduationCap,
  School,
  Award,
  Zap,
  LayoutList,
  Rocket,
  Globe,
  Code2,
  Briefcase,
  UserCheck,
  ChalkboardTeacher,
  HandshakeIcon,
  Layers,
  ClipboardCheck,
  TrendingUp,
  Smile,
} from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import aboutHeroImg from "@/assets/about-hero.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MyCareerBuddy" },
      {
        name: "description",
        content:
          "Learn about MyCareerBuddy — a Career Awareness Program helping students explore opportunities after 10th and 12th with reliable guidance.",
      },
      { property: "og:title", content: "About — MyCareerBuddy" },
      {
        property: "og:description",
        content:
          "Discover the mission, vision and objectives behind MyCareerBuddy — guiding students towards informed career decisions.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-hero overflow-x-hidden">
      <SiteNav />

      {/* HERO */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-10 h-72 w-72 animate-blob bg-pink/40 blur-3xl" />
          <div className="absolute right-[-4rem] top-32 h-80 w-80 animate-blob bg-peach/50 blur-3xl [animation-delay:-6s]" />
          <div className="absolute bottom-[-6rem] left-1/3 h-96 w-96 animate-blob bg-lilac/40 blur-3xl [animation-delay:-12s]" />
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div className="order-2 lg:order-1">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-plum">
                <Sparkles className="h-3.5 w-3.5" /> Career Awareness Program
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-5 font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                About <span className="text-gradient">MyCareerBuddy</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-4 text-lg font-semibold text-foreground/80">
                Career Awareness Program for Students
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-6 rounded-2xl glass-strong p-5 shadow-soft border-l-4 border-l-coral">
                <p className="font-display text-lg font-semibold leading-relaxed text-foreground">
                  “Every successful career begins with the right decision. MyCareerBuddy is here to guide every step of your journey.”
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-warm opacity-25 blur-2xl" />
              <div className="relative rounded-[2.2rem] glass-strong p-4 sm:p-6 shadow-glow">
                <img
                  src={aboutHeroImg}
                  alt="Diverse happy students with books and graduation cap"
                  width={1024}
                  height={768}
                  className="h-auto w-full rounded-2xl"
                />
                <div className="absolute -left-3 top-8 animate-float glass rounded-2xl px-3 py-2 shadow-soft sm:-left-5">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-warm text-white">
                      <Target className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold text-foreground/60">Focus</div>
                      <div className="text-sm font-bold">Career Goals</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -right-3 bottom-10 animate-float-slow glass rounded-2xl px-3 py-2 shadow-soft sm:-right-5">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-cool text-white">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold text-foreground/60">Path</div>
                      <div className="text-sm font-bold">Bright Future</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="group relative h-full overflow-hidden rounded-3xl glass-strong p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-warm opacity-30 blur-2xl transition-opacity group-hover:opacity-55" />
                <div className="relative">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-warm text-white">
                    <Flag className="h-7 w-7" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight">Our Mission</h2>
                  <p className="mt-3 text-foreground/75 leading-relaxed">
                    Our mission is to help students explore career opportunities after 10th and 12th, understand different educational pathways and develop awareness about future career options through simple, organised and reliable guidance.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="group relative h-full overflow-hidden rounded-3xl glass-strong p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-cool opacity-30 blur-2xl transition-opacity group-hover:opacity-55" />
                <div className="relative">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cool text-white">
                    <Eye className="h-7 w-7" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight">Our Vision</h2>
                  <p className="mt-3 text-foreground/75 leading-relaxed">
                    Our vision is to empower every student with the knowledge and confidence needed to make informed educational and career decisions for a successful future.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="relative py-16 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 animate-blob bg-pink/25 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-plum">
                <Target className="h-3.5 w-3.5" /> What We Aim For
              </span>
              <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
                Our <span className="text-gradient">Objectives</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                title: "Career Awareness",
                body: "Help students understand available career options after 10th and 12th.",
                grad: "bg-warm",
              },
              {
                icon: BookOpen,
                title: "Educational Guidance",
                body: "Provide clear information about different educational streams and opportunities.",
                grad: "bg-cool",
              },
              {
                icon: Brain,
                title: "Skill Development Awareness",
                body: "Introduce important skills required for future career success.",
                grad: "bg-sun",
              },
              {
                icon: MapPin,
                title: "Career Planning",
                body: "Help students make informed academic and career decisions.",
                grad: "bg-warm",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
                  <div className={`absolute inset-x-0 -top-24 h-44 ${c.grad} opacity-90`} />
                  <div className="relative">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl glass-strong text-foreground">
                      <c.icon className="h-7 w-7 text-plum" />
                    </div>
                    <h3 className="mt-20 font-display text-xl font-extrabold tracking-tight">{c.title}</h3>
                    <p className="mt-2 text-sm font-medium text-foreground/70 leading-relaxed">{c.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-plum">
                <Heart className="h-3.5 w-3.5" /> Why Us
              </span>
              <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
                Why Choose <span className="text-gradient">MyCareerBuddy</span>?
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Lightbulb,
                title: "Easy to Understand Information",
                body: "Complex career concepts explained in simple, student-friendly language that anyone can follow.",
                tone: "warm",
              },
              {
                icon: Smile,
                title: "Student-Friendly Guidance",
                body: "Designed with students in mind — clear visuals, organised content and an inviting experience.",
                tone: "cool",
              },
              {
                icon: LayoutList,
                title: "Organised Career Information",
                body: "All career paths, streams and courses structured neatly so you can find what you need quickly.",
                tone: "sun",
              },
              {
                icon: Compass,
                title: "Career Exploration Support",
                body: "Helps you discover new possibilities and compare different educational pathways with confidence.",
                tone: "cool",
              },
              {
                icon: Brain,
                title: "Skill Development Awareness",
                body: "Highlights the skills that matter most for modern careers, from communication to digital literacy.",
                tone: "warm",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-3xl glass-strong p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                  <div
                    className={`absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-35 blur-2xl transition-opacity group-hover:opacity-60 ${
                      c.tone === "warm" ? "bg-warm" : c.tone === "cool" ? "bg-cool" : "bg-sun"
                    }`}
                  />
                  <div className="relative">
                    <div
                      className={`grid h-12 w-12 place-items-center rounded-2xl text-white ${
                        c.tone === "warm" ? "bg-warm" : c.tone === "cool" ? "bg-cool" : "bg-sun"
                      }`}
                    >
                      <c.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight">{c.title}</h3>
                    <p className="mt-2 text-sm font-medium text-foreground/70 leading-relaxed">{c.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHO CAN BENEFIT */}
      <section className="relative py-16 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute right-0 top-1/4 h-72 w-72 animate-blob bg-lilac/30 blur-3xl [animation-delay:-8s]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-plum">
                <Users className="h-3.5 w-3.5" /> For Everyone
              </span>
              <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
                Who Can <span className="text-gradient">Benefit</span>?
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: School, title: "Students after 10th", tone: "warm" },
              { icon: GraduationCap, title: "Students after 12th", tone: "cool" },
              { icon: Users, title: "Parents", tone: "sun" },
              { icon: ChalkboardTeacher, title: "Teachers", tone: "warm" },
              { icon: HandshakeIcon, title: "Career Guidance Programs", tone: "cool" },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 70}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-glow text-center">
                  <div
                    className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:scale-110 ${
                      c.tone === "warm" ? "bg-warm" : c.tone === "cool" ? "bg-cool" : "bg-sun"
                    }`}
                  >
                    <c.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-extrabold tracking-tight">{c.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT THIS WEBSITE PROVIDES */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-plum">
                <Layers className="h-3.5 w-3.5" /> What We Offer
              </span>
              <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
                What This Website <span className="text-gradient">Provides</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Career Awareness",
                body: "Explore a wide range of career paths available after completing 10th and 12th grade.",
                tone: "warm",
              },
              {
                icon: BookOpen,
                title: "Information Hub",
                body: "A central place to find organised details about streams, courses and institutions.",
                tone: "cool",
              },
              {
                icon: Brain,
                title: "Skill Development",
                body: "Guidance on essential skills like programming, communication and problem solving.",
                tone: "sun",
              },
              {
                icon: MapPin,
                title: "Educational Guidance",
                body: "Clear explanations of academic pathways to help you choose the right direction.",
                tone: "warm",
              },
              {
                icon: Rocket,
                title: "Future Career Opportunities",
                body: "Insights into emerging fields and long-term career prospects across industries.",
                tone: "cool",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-3xl glass-strong p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                  <div
                    className={`absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-35 blur-2xl transition-opacity group-hover:opacity-60 ${
                      c.tone === "warm" ? "bg-warm" : c.tone === "cool" ? "bg-cool" : "bg-sun"
                    }`}
                  />
                  <div className="relative">
                    <div
                      className={`grid h-12 w-12 place-items-center rounded-2xl text-white ${
                        c.tone === "warm" ? "bg-warm" : c.tone === "cool" ? "bg-cool" : "bg-sun"
                      }`}
                    >
                      <c.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight">{c.title}</h3>
                    <p className="mt-2 text-sm font-medium text-foreground/70 leading-relaxed">{c.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="relative py-16 sm:py-24 pb-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute bottom-0 left-1/4 h-80 w-80 animate-blob bg-peach/30 blur-3xl [animation-delay:-4s]" />
          <div className="absolute bottom-0 right-1/4 h-72 w-72 animate-blob bg-pink/25 blur-3xl [animation-delay:-10s]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-5">
          <Reveal>
            <div className="rounded-3xl glass-strong p-8 sm:p-12 text-center shadow-glow">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-warm text-white">
                <Heart className="h-8 w-8" />
              </div>
              <p className="mt-6 font-display text-xl sm:text-2xl font-semibold leading-relaxed text-foreground">
                Choosing the right career is one of the most important decisions in life. MyCareerBuddy aims to support students by providing reliable career information, educational guidance and skill awareness to help them confidently prepare for their future.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
