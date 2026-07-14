import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Sparkles, Mail, Lock, User as UserIcon, ArrowRight, BookOpen, GraduationCap, Lightbulb } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import authIllustration from "@/assets/auth-illustration.jpg";

type Mode = "login" | "register";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in or Create Account - MyCareerBuddy" },
      { name: "description", content: "Join MyCareerBuddy to explore careers, discover skills, and shape your future." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted && data.session) navigate({ to: "/" });
    });
    return () => {
      mounted = false;
    };
  }, [navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "register") {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (signUpError) throw signUpError;
        // Auto sign-in in case email confirmation is off (default for Cloud dev)
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) {
          setError("Account created. Please check your email to confirm, then sign in.");
          setMode("login");
          return;
        }
        navigate({ to: "/" });
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        navigate({ to: "/" });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isRegister = mode === "register";

  return (
    <main className="relative min-h-screen overflow-hidden bg-hero">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-pink/40 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-peach/40 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-72 w-72 rounded-full bg-lilac/40 blur-3xl animate-blob" />

      {/* Floating icons */}
      <BookOpen className="pointer-events-none absolute left-6 top-24 h-8 w-8 text-coral/50 animate-float" />
      <GraduationCap className="pointer-events-none absolute right-10 top-32 h-9 w-9 text-plum/50 animate-float-slow" />
      <Lightbulb className="pointer-events-none absolute bottom-16 left-16 h-8 w-8 text-peach/70 animate-float-slow" />
      <Sparkles className="pointer-events-none absolute bottom-24 right-24 h-8 w-8 text-pink/60 animate-float" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10 sm:px-6">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Illustration side */}
          <div className="order-2 lg:order-1">
            <div className="glass-strong h-full rounded-3xl p-6 sm:p-8">
              <Link to="/" className="mb-6 inline-flex items-center gap-2.5">
                <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-warm shadow-glow">
                  <Sparkles className="h-5 w-5 text-white" strokeWidth={2.5} />
                </span>
                <span className="font-display text-xl font-extrabold tracking-tight">
                  My<span className="text-gradient">Career</span>Buddy
                </span>
              </Link>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                Your journey to a <span className="text-gradient">bright future</span> starts here.
              </h1>
              <p className="mt-3 text-sm text-foreground/70 sm:text-base">
                Discover careers, explore skills, and grow with a buddy that believes in you.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/60 shadow-soft">
                <img
                  src={authIllustration}
                  alt="Students learning together"
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>
              <blockquote className="mt-6 rounded-2xl bg-secondary/60 p-4 text-sm italic text-foreground/80">
                “Every big dream begins with a small step. Take yours today.”
              </blockquote>
            </div>
          </div>

          {/* Form side */}
          <div className="order-1 lg:order-2">
            <div className="glass-strong rounded-3xl p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold sm:text-3xl">
                    {isRegister ? "Create your account" : "Welcome back"}
                  </h2>
                  <p className="mt-1 text-sm text-foreground/70">
                    {isRegister
                      ? "Join MyCareerBuddy in seconds."
                      : "Sign in to continue your journey."}
                  </p>
                </div>
              </div>

              <div className="mb-6 grid grid-cols-2 gap-1 rounded-full bg-secondary/60 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError(null);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    !isRegister
                      ? "bg-warm text-white shadow-glow"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setError(null);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    isRegister
                      ? "bg-warm text-white shadow-glow"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  Register
                </button>
              </div>

              <form onSubmit={onSubmit} className="space-y-4">
                {isRegister && (
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-foreground/80">
                      Full Name
                    </label>
                    <div className="relative">
                      <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jane Student"
                        className="w-full rounded-xl border border-white/60 bg-white/70 py-3 pl-10 pr-3 text-sm outline-none ring-0 transition-all focus:border-coral focus:bg-white"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground/80">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/60 bg-white/70 py-3 pl-10 pr-3 text-sm outline-none transition-all focus:border-coral focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground/80">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      autoComplete={isRegister ? "new-password" : "current-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full rounded-xl border border-white/60 bg-white/70 py-3 pl-10 pr-3 text-sm outline-none transition-all focus:border-coral focus:bg-white"
                    />
                  </div>
                </div>

                {error && (
                  <div className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-warm px-5 py-3 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-70"
                >
                  {loading ? "Please wait…" : isRegister ? "Create Account" : "Login"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <p className="pt-2 text-center text-xs text-foreground/60">
                  {isRegister ? "Already have an account? " : "New to MyCareerBuddy? "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode(isRegister ? "login" : "register");
                      setError(null);
                    }}
                    className="font-semibold text-coral hover:underline"
                  >
                    {isRegister ? "Login" : "Create one"}
                  </button>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
