import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; content: string };

const WELCOME: ChatMessage = {
  role: "assistant",
  content:
    "Hello! 👋 Welcome to MyCareerBuddy.\n\nI'm your AI Career Assistant. I can help you with career guidance, courses, entrance exams, scholarships, universities, colleges, skill development, career opportunities, government exams, higher education, and many more.\n\nAsk me anything!",
};

const QUICK_QUESTIONS = [
  "What can I do after 10th?",
  "Best courses after Intermediate MPC?",
  "Best careers after BiPC?",
  "How can I prepare for GATE?",
  "What is JEE Main?",
  "How do I become a Software Engineer?",
  "Best skills for CSE students?",
  "Scholarships for engineering students",
  "Career options after Commerce",
  "Government jobs after Degree",
];

export function CareerBuddyChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: next.filter((m) => m !== WELCOME).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok || !res.body) {
        const msg =
          res.status === 429
            ? "I'm getting too many requests right now. Please try again in a moment."
            : res.status === 402
              ? "AI credits are exhausted. Please ask the site owner to top up."
              : "Sorry, something went wrong. Please try again.";
        setMessages((m) => [...m, { role: "assistant", content: msg }]);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      setMessages((m) => [...m, { role: "assistant", content: "" }]);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Network error. Please try again." }]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <>
      {/* Floating button */}
      <button
        aria-label={open ? "Close career assistant" : "Open career assistant"}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-warm text-white shadow-glow transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-primary/30 md:bottom-6 md:right-6"
      >
        <span className="absolute inset-0 -z-10 animate-float rounded-full bg-warm opacity-40 blur-xl" />
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed inset-x-3 bottom-24 z-[60] flex max-h-[80vh] flex-col overflow-hidden rounded-3xl glass-strong shadow-glow animate-fade-in md:inset-auto md:bottom-24 md:right-6 md:h-[600px] md:w-[400px]">
          {/* Header */}
          <div className="flex items-center gap-3 bg-warm px-4 py-3 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display text-base font-bold leading-tight">🤖 MyCareerBuddy AI</div>
              <div className="text-xs text-white/80">Your Career Assistant</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="rounded-full p-1.5 text-white/90 transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-hero px-3 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-primary px-3.5 py-2.5 text-sm text-primary-foreground shadow-soft"
                      : "max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-bl-md bg-white/90 px-3.5 py-2.5 text-sm text-foreground shadow-soft"
                  }
                >
                  {m.content || (loading && i === messages.length - 1 ? "…" : "")}
                </div>
              </div>
            ))}
            {loading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md bg-white/90 px-3.5 py-2.5 text-sm text-muted-foreground shadow-soft">
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                  </span>
                </div>
              </div>
            )}

            {messages.length === 1 && (
              <div className="pt-2">
                <div className="mb-2 px-1 text-xs font-semibold text-muted-foreground">
                  Try asking:
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-full border border-primary/30 bg-white/80 px-3 py-1.5 text-xs text-foreground shadow-soft transition hover:bg-primary hover:text-primary-foreground"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Composer */}
          <form onSubmit={onSubmit} className="border-t border-border/60 bg-white/80 p-2.5 backdrop-blur">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                placeholder="Ask about careers, exams, courses…"
                className="max-h-32 min-h-[42px] flex-1 resize-none rounded-2xl border border-border bg-white px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-warm text-white shadow-soft transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 px-1 text-[10px] text-muted-foreground">
              Always verify time-sensitive info on official websites.
            </p>
          </form>
        </div>
      )}
    </>
  );
}
