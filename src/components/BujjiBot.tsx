"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BOT_GREETING, BOT_QA, matchBotAnswer, type BotQA } from "@/data/bot";

type ChatMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
  action?: { label: string; href: string };
};

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: "greet", sender: "bot", text: BOT_GREETING },
];

/** Dedicated rounded AI assistant chatbot ("Bujji — Praveen's AI assistant") with greeting callout above it. */
export function BujjiBot() {
  const [open, setOpen] = useState(false);
  const [showCallout, setShowCallout] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  const askQA = (qa: BotQA) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}-${Math.random()}`, sender: "user", text: qa.question },
      { id: `b-${Date.now()}-${Math.random()}`, sender: "bot", text: qa.answer, action: qa.action },
    ]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    setInput("");
    const match = matchBotAnswer(raw);
    const reply: ChatMessage = match
      ? { id: `b-${Date.now()}-r`, sender: "bot", text: match.answer, action: match.action }
      : {
          id: `b-${Date.now()}-f`,
          sender: "bot",
          text: "Hi, I am Bujji, Praveen's AI assistant. Try asking about his React, Next.js, TypeScript, Tailwind CSS, Supabase & Flutter work, Two Poynt, Reelxpress, MCA in AI & ML, certifications, or how to contact him.",
          action: { label: "Open Contact Page →", href: "/contact" },
        };
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: raw },
      reply,
    ]);
  };

  const resetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setInput("");
  };

  return (
    <div className="bot-wrap">
      {open && (
        <section className="bot-panel" role="dialog" aria-label="Bujji — Praveen's AI assistant">
          <header className="bot-head">
            <div className="bot-id">
              <span className="bot-dot" aria-hidden="true" />
              <div>
                <strong>Bujji</strong>
                <span>Praveen&apos;s AI assistant</span>
              </div>
            </div>
            <div className="bot-head-btns">
              <button type="button" className="bot-ctrl" onClick={resetChat} aria-label="Reset conversation">
                Reset
              </button>
              <button type="button" className="bot-ctrl" onClick={() => setOpen(false)} aria-label="Close Bujji assistant">
                ✕
              </button>
            </div>
          </header>

          <div className="bot-log" aria-live="polite">
            {messages.map((m) => (
              <div className={`bot-msg ${m.sender}`} key={m.id}>
                <span className="bot-who">{m.sender === "bot" ? "Bujji · AI" : "You"}</span>
                <p>{m.text}</p>
                {m.action && (
                  <Link className="bot-link" href={m.action.href} onClick={() => setOpen(false)}>
                    {m.action.label}
                  </Link>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="bot-qs" role="group" aria-label="Dedicated questions">
            {BOT_QA.map((qa) => (
              <button key={qa.id} type="button" className="bot-q" onClick={() => askQA(qa)}>
                {qa.question}
              </button>
            ))}
          </div>

          <form className="bot-form" onSubmit={onSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Bujji a question..."
              aria-label="Ask Bujji a question"
            />
            <button type="submit">Send</button>
          </form>
        </section>
      )}

      {!open && showCallout && (
        <div className="bot-callout" role="status">
          <button
            type="button"
            className="bot-callout-msg"
            onClick={() => setOpen(true)}
            aria-label="Hi, I am Bujji, Praveen's AI assistant — click to chat"
          >
            Hi, I am Bujji, Praveen&apos;s AI assistant
          </button>
          <button
            type="button"
            className="bot-callout-x"
            onClick={() => setShowCallout(false)}
            aria-label="Dismiss assistant greeting"
          >
            ✕
          </button>
        </div>
      )}

      <button
        type="button"
        className="bot-fab"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close Bujji AI assistant" : "Open Bujji AI assistant"}
      >
        {open ? (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        )}
      </button>
    </div>
  );
}
