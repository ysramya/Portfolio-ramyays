"use client";

import { useEffect, useRef, useState } from "react";
import { GREETING, SUGGESTIONS, SUGGESTION_PROMPTS } from "@/lib/askRamya";

/**
 * "Ask Ramya": a small chat window for the portfolio, answered by /api/chat.
 * Mounted once in the root layout so it persists across pages.
 */

type Msg = { role: "user" | "assistant"; content: string };

const LINK = /((?:https?:\/\/)?(?:ramyays\.com|linkedin\.com\/in)\/[^\s)]*[^\s).,;!?]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

/** Turns site addresses and the email in a reply into links. */
function linkify(text: string) {
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.includes("@")) return <a key={i} href={`mailto:${part}`}>{part}</a>;
    const href = part.startsWith("http") ? part : `https://${part}`;
    const internal = href.startsWith("https://ramyays.com");
    return (
      <a key={i} href={href} {...(internal ? {} : { target: "_blank", rel: "noopener" })}>
        {part}
      </a>
    );
  });
}

export default function AskRamya() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  async function send(content: string) {
    const clean = content.trim();
    if (!clean || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: clean }];
    setMsgs(next);
    setText("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = (await res.json().catch(() => null)) as { reply?: string } | null;
      setMsgs([...next, { role: "assistant", content: data?.reply ?? "Sorry, something went wrong. Please try again." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "I couldn't connect just now. Please try again in a moment." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <section className="ask-panel" role="dialog" aria-label="Ask Ramya">
          <header className="ask-head">
            <div>
              <p className="ask-title">Ask Ramya</p>
              <p className="ask-sub">AI assistant. Answers can be imperfect.</p>
            </div>
            <button type="button" className="ask-close" onClick={() => setOpen(false)} aria-label="Close chat">
              ×
            </button>
          </header>

          <div className="ask-log" ref={log} aria-live="polite">
            <p className="ask-msg ask-bot">{GREETING}</p>
            {msgs.length === 0 && (
              <div className="ask-chips">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(SUGGESTION_PROMPTS[s])}>
                    {s}
                  </button>
                ))}
              </div>
            )}
            {msgs.map((m, i) => (
              <p key={i} className={`ask-msg ${m.role === "user" ? "ask-me" : "ask-bot"}`}>
                {m.role === "assistant" ? linkify(m.content) : m.content}
              </p>
            ))}
            {busy && <p className="ask-msg ask-bot ask-typing">Thinking…</p>}
          </div>

          <form
            className="ask-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
          >
            <input
              ref={input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={600}
              placeholder="Ask about Ramya's work…"
              aria-label="Your question"
            />
            <button type="submit" disabled={busy || !text.trim()} aria-label="Send">
              →
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="ask-launcher"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close Ask Ramya chat" : "Open Ask Ramya chat"}
      >
        <span aria-hidden="true" className="ask-dots">•••</span>
        Ask Ramya
      </button>
    </>
  );
}
