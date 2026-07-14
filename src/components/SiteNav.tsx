import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X, Sparkles, LogOut, LogIn } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

type NavItem = { label: string; href?: string; to?: string };

const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Information Hub", to: "/information-hub" },
  { label: "Skill Development", to: "/skill-development" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  };

  const renderLink = (item: NavItem, onClick?: () => void, className?: string) => {
    if (item.to) {
      return (
        <Link to={item.to} onClick={onClick} className={className}>
          <span className="relative z-10">{item.label}</span>
          <span className="absolute inset-0 -z-0 scale-90 rounded-full bg-secondary/0 opacity-0 transition-all duration-300 hover:scale-100 hover:bg-secondary/70 hover:opacity-100" />
        </Link>
      );
    }
    return (
      <a href={item.href} onClick={onClick} className={className}>
        <span className="relative z-10">{item.label}</span>
        <span className="absolute inset-0 -z-0 scale-90 rounded-full bg-secondary/0 opacity-0 transition-all duration-300 hover:scale-100 hover:bg-secondary/70 hover:opacity-100" />
      </a>
    );
  };

  const desktopLinkCls =
    "relative rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-foreground";
  const mobileLinkCls =
    "relative block rounded-xl px-4 py-3 text-base font-semibold text-foreground/85 hover:bg-secondary/70";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all sm:px-6 ${
          scrolled ? "glass-strong" : "glass"
        }`}
      >
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-warm shadow-glow">
            <Sparkles className="h-5 w-5 text-white" strokeWidth={2.5} />
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-accent ring-2 ring-background" />
          </span>
          <span className="truncate font-display text-lg font-extrabold tracking-tight sm:text-xl">
            My<span className="text-gradient">Career</span>Buddy
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <li key={item.label}>{renderLink(item, undefined, desktopLinkCls)}</li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full bg-secondary/70 px-4 py-2 text-sm font-semibold text-foreground/85 transition-colors hover:bg-secondary"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center gap-1.5 rounded-full bg-warm px-4 py-2 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              <LogIn className="h-4 w-4" /> Login
            </Link>
          )}
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary/70 text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl glass-strong p-3 md:hidden">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.label}>{renderLink(item, () => setOpen(false), mobileLinkCls)}</li>
            ))}
            <li className="mt-2 border-t border-white/50 pt-2">
              {user ? (
                <button
                  onClick={() => {
                    setOpen(false);
                    handleSignOut();
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-base font-semibold text-foreground/85 hover:bg-secondary/70"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center gap-2 rounded-xl bg-warm px-4 py-3 text-base font-bold text-white"
                >
                  <LogIn className="h-4 w-4" /> Login
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
