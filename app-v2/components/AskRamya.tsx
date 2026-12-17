"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { GREETING, SUGGESTIONS, SUGGESTION_PROMPTS } from "@/lib/askRamya";
import { parseReply, speakable, type ShowCard } from "@/lib/askRamyaShow";

/**
 * "Ask Ramya": a chat window for the portfolio, answered by /api/chat.
 * Visitors can type or speak, hear replies read aloud (mute any time), and see
 * picture cards for the case studies. Mounted once in the root layout.
 */

type Msg = { role: "user" | "assistant"; content: string };

/* Minimal typing for the browser speech-recognition API (not in lib.dom everywhere). */
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
type RecognitionCtor = new () => Recognition;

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

const VOICE_KEY = "ask-ramya-voice";

function Icon({ d, fill }: { d: string; fill?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
const MIC = "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3";
const SPEAKER = "M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12";
const MUTED = "M4 9v6h4l5 4V5L8 9H4zM17 9l5 6M22 9l-5 6";
const SEND = "M5 12h14M13 6l6 6-6 6";
const REFRESH = "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7";

function Card({ c }: { c: ShowCard }) {
  return (
    <Link href={c.href} className="ask-card">
      <Image src={c.src} alt={c.alt} width={320} height={200} sizes="280px" />
      <span>
        {c.label}
        <small>Open →</small>
      </span>
    </Link>
  );
}

export default function AskRamya() {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [note, setNote] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const rec = useRef<Recognition | null>(null);
  const heard = useRef("");
  const voiceRef = useRef(false);
  voiceRef.current = voiceOn;

  // Only show the chat once the server says it can answer, so visitors never meet a broken one.
  useEffect(() => {
    let live = true;
    fetch("/api/chat")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { enabled?: boolean } | null) => live && setEnabled(Boolean(d?.enabled)))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  // On the homepage the portrait starts life big in the hero (#hero-portrait)
  // and shrinks into this corner button as you scroll. The button's face is
  // moved and scaled onto the hero's spot, then eased home; --ask-p (0 → 1)
  // drives the rest in CSS: the circle, the gold ring, the "Ask Ramya" tag.
  const pathname = usePathname();
  const face = useRef<HTMLSpanElement>(null);
  const openRef = useRef(false);
  openRef.current = open;
  useEffect(() => {
    const el = face.current;
    const root = document.documentElement;
    if (!enabled || !el) return;
    const slot = pathname === "/" ? document.getElementById("hero-portrait") : null;
    if (!slot) return;
    root.classList.add("ask-morph");
    let raf = 0;
    // Once the portrait has landed in the corner there is nothing left to move,
    // so skip the layout reads and style writes for the rest of the scroll.
    let landed = false;
    const apply = () => {
      raf = 0;
      const hero = slot.closest("section");
      const range = Math.max(240, (hero?.offsetHeight ?? 800) * 0.55);
      const p = openRef.current ? 1 : Math.min(1, Math.max(0, window.scrollY / range));
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      if (e === 1 && landed) return;
      landed = e === 1;
      el.style.transform = "none";
      const home = el.getBoundingClientRect();
      const s = slot.getBoundingClientRect();
      const k = s.width / home.width;
      el.style.transform = `translate(${(s.left - home.left) * (1 - e)}px, ${(s.top - home.top) * (1 - e)}px) scale(${k + (1 - k) * e})`;
      root.style.setProperty("--ask-p", e.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => {
      landed = false;
      onScroll();
    };
    window.addEventListener("resize", onResize);
    // The hero keeps moving while fonts and images load, so measure again.
    const ro = new ResizeObserver(onResize);
    const hero = slot.closest("section");
    for (const n of [hero, slot, ...Array.from(hero?.children ?? [])]) if (n) ro.observe(n);
    document.fonts?.ready.then(onResize);
    const late = [600, 1800, 3500].map((ms) => window.setTimeout(onResize, ms));
    return () => {
      ro.disconnect();
      late.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      root.classList.remove("ask-morph");
      root.style.removeProperty("--ask-p");
      el.style.transform = "";
    };
  }, [enabled, pathname, open]);

  // Detect what this browser can do, and restore the visitor's mute choice.
  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
    setCanListen(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    setCanSpeak("speechSynthesis" in window);
    try {
      setVoiceOn(localStorage.getItem(VOICE_KEY) === "on");
    } catch {}
  }, []);

  const stopSpeaking = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const stopListening = useCallback(() => {
    rec.current?.abort();
    rec.current = null;
    setListening(false);
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
    else {
      stopSpeaking();
      stopListening();
    }
  }, [open, stopSpeaking, stopListening]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function setVoice(on: boolean) {
    setVoiceOn(on);
    voiceRef.current = on;
    try {
      localStorage.setItem(VOICE_KEY, on ? "on" : "off");
    } catch {}
    if (!on) stopSpeaking();
  }

  function speak(reply: string) {
    if (!("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(speakable(reply));
    u.lang = "en-US";
    u.rate = 1.02;
    const voices = synth.getVoices();
    const pick =
      voices.find((v) => /en[-_]US/i.test(v.lang) && /samantha|google us|natural|aria|jenny/i.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang));
    if (pick) u.voice = pick;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.speak(u);
  }

  async function send(content: string) {
    const clean = content.trim();
    if (!clean || busy) return;
    stopSpeaking();
    setNote("");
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
      const reply = data?.reply ?? "Sorry, something went wrong. Please try again.";
      setMsgs([...next, { role: "assistant", content: reply }]);
      if (voiceRef.current) speak(parseReply(reply).text);
    } catch {
      setMsgs([...next, { role: "assistant", content: "The connection dropped for a moment. Please try again shortly." }]);
    } finally {
      setBusy(false);
    }
  }

  function toggleMic() {
    if (listening) {
      rec.current?.stop();
      return;
    }
    const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;
    stopSpeaking();
    setNote("");
    const r = new Ctor();
    r.lang = "en-US";
    r.interimResults = true;
    r.continuous = false;
    heard.current = "";
    r.onresult = (e) => {
      let t = "";
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
      heard.current = t;
      setText(t);
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setNote("Microphone access is blocked. Allow it in your browser, or type instead.");
      } else if (e.error === "no-speech") {
        setNote("Could you say that again? Tap the mic and try once more.");
      } else if (e.error !== "aborted") {
        setNote("Voice is taking a break. Typing works great.");
      }
    };
    r.onend = () => {
      setListening(false);
      rec.current = null;
      const said = heard.current.trim();
      heard.current = "";
      if (said) {
        // Speaking a question means they want to hear the answer.
        if (canSpeak && !voiceRef.current) setVoice(true);
        send(said);
      }
    };
    rec.current = r;
    try {
      r.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  }

  function reset() {
    stopSpeaking();
    stopListening();
    setMsgs([]);
    setText("");
    setNote("");
  }

  if (!enabled) return null;

  return (
    <>
      {open && (
        <section className="ask-panel" role="dialog" aria-label="Ask Ramya">
          <header className="ask-head">
            <span className="ask-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M10 2l1.8 5.2L17 9l-5.2 1.8L10 16l-1.8-5.2L3 9l5.2-1.8L10 2z" /><path d="M18 13l.9 2.6L21.5 16.5l-2.6.9L18 20l-.9-2.6-2.6-.9 2.6-.9L18 13z" /></svg>
            </span>
            <div className="ask-headtext">
              <p className="ask-title">Ask Ramya</p>
              <p className="ask-sub">
                <span className="ask-live" aria-hidden="true" /> AI assistant · can make mistakes
              </p>
            </div>
            <div className="ask-tools">
              {canSpeak && (
                <button
                  type="button"
                  className={`ask-tool${voiceOn ? " is-on" : ""}`}
                  onClick={() => setVoice(!voiceOn)}
                  aria-pressed={voiceOn}
                  aria-label={voiceOn ? "Mute spoken replies" : "Turn on spoken replies"}
                  title={voiceOn ? "Spoken replies on. Tap to mute" : "Spoken replies off. Tap to turn on"}
                >
                  <Icon d={voiceOn ? SPEAKER : MUTED} />
                </button>
              )}
              {msgs.length > 0 && (
                <button type="button" className="ask-tool" onClick={reset} aria-label="Start a new chat" title="New chat">
                  <Icon d={REFRESH} />
                </button>
              )}
              <button type="button" className="ask-tool" onClick={() => setOpen(false)} aria-label="Close chat" title="Close">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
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
            {msgs.map((m, i) => {
              if (m.role === "user") {
                return (
                  <p key={i} className="ask-msg ask-me">
                    {m.content}
                  </p>
                );
              }
              const { text: body, cards } = parseReply(m.content);
              return (
                <div key={i} className="ask-botwrap">
                  <p className="ask-msg ask-bot">{linkify(body)}</p>
                  {cards.length > 0 && (
                    <div className="ask-cards">
                      {cards.map((c) => (
                        <Card key={c.id} c={c} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {busy && (
              <p className="ask-msg ask-bot ask-typing" aria-label="Thinking">
                <i /><i /><i />
              </p>
            )}
            {speaking && (
              <button type="button" className="ask-stop" onClick={stopSpeaking}>
                ■ Stop speaking
              </button>
            )}
          </div>

          {note && <p className="ask-note" role="status">{note}</p>}

          <form
            className="ask-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
          >
            {canListen && (
              <button
                type="button"
                className={`ask-mic${listening ? " is-live" : ""}`}
                onClick={toggleMic}
                aria-pressed={listening}
                aria-label={listening ? "Stop listening" : "Speak your question"}
                title={listening ? "Listening… tap to stop" : "Speak your question"}
              >
                <Icon d={MIC} />
              </button>
            )}
            <input
              ref={input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={600}
              placeholder={listening ? "Listening…" : "Ask about Ramya's work…"}
              aria-label="Your question"
            />
            <button type="submit" className="ask-send" disabled={busy || !text.trim()} aria-label="Send">
              <Icon d={SEND} />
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
        {/* The watercolor portrait is the button: it's Ramya you're asking. */}
        <span className="ask-face" ref={face} aria-hidden="true">
          <Image src="/img/home/ramya-watercolor-a.webp" alt="" width={1000} height={1000} sizes="400px" />
        </span>
        <span className="ask-bubble" aria-hidden="true">
          Ask Ramya <span className="ask-ai">AI</span>
        </span>
      </button>
    </>
  );
}
