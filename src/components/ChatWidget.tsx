"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

type Msg = { id: string; role: "user" | "assistant"; content: string };

const K_MSG = "rsb_chat_messages";
const K_SESS = "rsb_chat_session";
const K_TEASER = "rsb_teaser";
const QUICK = [
  "Cost to furnish a 2BR Airbnb?",
  "How many sheet sets per bed?",
  "Best waterproof mattress protector?",
  "Smart lock for Airbnb auto-codes?",
];

let idSeq = 0;
const makeId = (p: string) => `${p}${Date.now().toString(36)}${(idSeq++).toString(36)}`;

function getVisitorId(): string {
  try {
    let id = localStorage.getItem("rsb_vid");
    if (!id) {
      id = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem("rsb_vid", id);
    }
    return id;
  } catch {
    return "anon";
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [welcome, setWelcome] = useState(
    "Hi! I'm your RentalSetupBudget AI Advisor. Ask me how much it costs to furnish a 1BR–5BR Airbnb, how many sheet sets you need per bed, or which mattresses, smart locks, and cookware offer the best ROI."
  );
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    const restore = requestAnimationFrame(() => {
      try {
        const m = localStorage.getItem(K_MSG);
        const s = localStorage.getItem(K_SESS);
        if (m) setMsgs(JSON.parse(m));
        if (s) setSessionId(s);
      } catch {
        // noop
      }
    });

    let t: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem(K_TEASER)) {
        t = setTimeout(() => {
          setTeaser(true);
          sessionStorage.setItem(K_TEASER, "1");
          t2 = setTimeout(() => setTeaser(false), 8000);
        }, 12000);
      }
    } catch {
      // noop
    }

    const openEv = (ev: Event) => {
      setOpen(true);
      const detail = (ev as CustomEvent<{ prompt?: string }>).detail;
      if (detail?.prompt) setInput(detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, openEv);
    return () => {
      cancelAnimationFrame(restore);
      if (t) clearTimeout(t);
      if (t2) clearTimeout(t2);
      window.removeEventListener(OPEN_CHAT_EVENT, openEv);
    };
  }, []);

  useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((c) => {
        if (c.is_enabled === false) setEnabled(false);
        if (c.welcome_message) setWelcome(c.welcome_message);
      })
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading, open]);

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;
    const userMsg: Msg = { id: makeId("u_"), role: "user", content: clean };
    const next = [...msgs, userMsg];
    setMsgs(next);
    setInput("");
    setLoading(true);
    try {
      localStorage.setItem(K_MSG, JSON.stringify(next.slice(-30)));
    } catch {
      // noop
    }

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          visitor_id: getVisitorId(),
          page_url: window.location.href,
          messages: next.slice(-10).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (data.session_id) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem(K_SESS, data.session_id);
        } catch {
          // noop
        }
      }
      const botMsg: Msg = {
        id: makeId("a_"),
        role: "assistant",
        content: data.reply || "Please try asking again or use our Budget Calculator above.",
      };
      const updated = [...next, botMsg];
      setMsgs(updated);
      try {
        localStorage.setItem(K_MSG, JSON.stringify(updated.slice(-30)));
      } catch {
        // noop
      }
    } catch {
      setMsgs((prev) => [
        ...prev,
        {
          id: makeId("e_"),
          role: "assistant",
          content: "Connection issue. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  if (!enabled) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      {teaser && !open && (
        <button
          type="button"
          onClick={() => {
            setTeaser(false);
            setOpen(true);
          }}
          className="max-w-[250px] rounded-2xl border border-rsbemerald/30 bg-white px-4 py-2.5 text-left text-xs font-medium text-rsbink shadow-lg"
        >
          Planning an Airbnb setup? Ask me for an instant room-by-room cost estimate →
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="RentalSetupBudget AI Advisor"
          className="flex h-[460px] w-[min(370px,calc(100vw-28px))] flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-gradient-to-r from-rsbemerald to-rsbdeep px-4 py-3 text-white">
            <div>
              <p className="font-display text-sm font-extrabold">RentalSetupBudget AI</p>
              <p className="text-[11px] text-emerald-100">US Vacation Rental Setup Advisor</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-rsbmist/40 p-4 text-xs leading-relaxed">
            <div className="rounded-2xl rounded-tl-sm bg-white p-3 text-rsbink shadow-xs border border-[var(--line)]">
              {welcome}
            </div>

            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-rsbemerald/30 bg-white px-2.5 py-1 text-[11px] font-semibold text-rsbdeep hover:bg-rsbemerald hover:text-white transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {msgs.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-2xl p-3 whitespace-pre-wrap ${
                  m.role === "user"
                    ? "ml-auto rounded-tr-sm bg-rsbemerald text-white"
                    : "rounded-tl-sm bg-white text-rsbink shadow-xs border border-[var(--line)]"
                }`}
              >
                {m.content}
              </div>
            ))}

            {loading && (
              <div className="w-fit rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-[11px] text-[var(--muted)] border border-[var(--line)]">
                Calculating setup advice…
              </div>
            )}
            <div ref={end} />
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[var(--line)] bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about bedrooms, beds, or gear..."
              className="flex-1 rounded-full border border-[var(--line)] px-3.5 py-2 text-xs text-rsbink focus:border-rsbemerald focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-rsbemerald px-4 py-2 font-display text-xs font-bold text-white hover:bg-rsbdeep disabled:opacity-50 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open RentalSetupBudget AI Chat"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rsbemerald to-rsbdeep text-white shadow-xl hover:scale-105 transition-transform cursor-pointer"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
  );
}
