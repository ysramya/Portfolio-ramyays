import { SYSTEM_PROMPT } from "@/lib/askRamya";

/**
 * "Ask Ramya" chat endpoint. The browser sends the conversation; this route
 * adds the system prompt and asks Google's Gemini API (free tier) for the next
 * reply. The key lives only in the server environment (GEMINI_API_KEY) and is
 * never sent to the browser.
 *
 * Guards against abuse, since the endpoint is public: a per-visitor limit, a
 * daily cap across all visitors, short messages, a short history and a short
 * reply. Limits are kept in memory, so they are best effort on serverless.
 */

export const dynamic = "force-dynamic";

const MODEL = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";
const API_BASE = process.env.GEMINI_API_BASE || "https://generativelanguage.googleapis.com";

const PER_VISITOR = { max: 12, windowMs: 10 * 60 * 1000 };
const DAILY_CAP = 400;
const MAX_MESSAGE_CHARS = 600;
const MAX_TURNS = 10;
const MAX_OUTPUT_TOKENS = 450;

const visitors = new Map<string, number[]>();
let day = new Date().toISOString().slice(0, 10);
let dayCount = 0;

/** The Gemini key. Vercel has it saved as Gemini_API_Key, and names are case-sensitive. */
const apiKey = () => process.env.GEMINI_API_KEY || process.env.Gemini_API_Key;

type Turn = { role: "user" | "assistant"; content: string };

const EMAIL = "ys.ramya@gmail.com";
const reply = (text: string, status = 200) => Response.json({ reply: text }, { status });

function limited(ip: string): boolean {
  const now = Date.now();
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    dayCount = 0;
  }
  if (dayCount >= DAILY_CAP) return true;
  const recent = (visitors.get(ip) ?? []).filter((t) => now - t < PER_VISITOR.windowMs);
  if (recent.length >= PER_VISITOR.max) {
    visitors.set(ip, recent);
    return true;
  }
  recent.push(now);
  visitors.set(ip, recent);
  dayCount += 1;
  if (visitors.size > 5000) visitors.clear();
  return false;
}

function parseTurns(body: unknown): Turn[] | null {
  const list = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(list) || list.length === 0) return null;
  const turns: Turn[] = [];
  for (const m of list.slice(-MAX_TURNS)) {
    const role = (m as Turn)?.role;
    const content = (m as Turn)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (text) turns.push({ role, content: text });
  }
  // Gemini wants the conversation to start with, and end on, the visitor.
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== "user") return null;
  return turns;
}

/** Lets the page ask whether the assistant is switched on, so the chat button only shows when it can answer. */
export async function GET() {
  return Response.json({ enabled: Boolean(apiKey()) });
}

export async function POST(request: Request) {
  const key = apiKey();
  if (!key) {
    return reply(`The assistant isn't switched on yet. You can email Ramya at ${EMAIL} in the meantime.`, 503);
  }

  const body = await request.json().catch(() => null);
  const turns = parseTurns(body);
  if (!turns) return reply("Sorry, I couldn't read that. Could you try again?", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return reply(`I'm getting a lot of questions right now. Please try again in a little while, or email Ramya at ${EMAIL}.`, 429);
  }

  try {
    const res = await fetch(`${API_BASE}/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: turns.map((t) => ({ role: t.role === "user" ? "user" : "model", parts: [{ text: t.content }] })),
        generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS, temperature: 0.4 },
      }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!res.ok) {
      console.error("ask-ramya: upstream error", res.status, (await res.text().catch(() => "")).slice(0, 300));
      if (res.status === 429) {
        return reply(`I'm getting a lot of questions right now. Please try again in a little while, or email Ramya at ${EMAIL}.`, 429);
      }
      return reply(`I couldn't answer that just now. You can email Ramya at ${EMAIL}.`, 502);
    }

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
    if (!text) return reply(`I don't have a good answer to that. You can email Ramya at ${EMAIL}.`);
    return reply(text);
  } catch (err) {
    console.error("ask-ramya: request failed", err);
    return reply(`I couldn't answer that just now. You can email Ramya at ${EMAIL}.`, 502);
  }
}
