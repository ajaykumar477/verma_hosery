"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { catalogueCategories } from "@/config/catalogue";
import { LanguageText, useLanguage } from "@/components/language-provider";

const enquiry = (title: string) => `/enquiry?categories=${encodeURIComponent(title)}`;

// Endless tilted band of categories. It pauses on hover or keyboard focus.
export function Ribbon() {
  return (
    <div className="fu-ribbon">
      <style>{css}</style>
      <div className="fu-track">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1}>
            {catalogueCategories.map((item) => (
              <Link key={item.number} href={enquiry(item.title)} tabIndex={copy ? -1 : undefined}>
                <LanguageText en={item.title} hi={item.titleHi} />
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// 3D carousel: arrows, swipe, or click a side card to bring it forward
export function Coverflow() {
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const { language } = useLanguage();
  const total = catalogueCategories.length;
  if (!total) return null;
  const go = (step: number) => setActive((current) => (current + step + total) % total);
  const current = catalogueCategories[active];

  return (
    <div className="fu-flow">
      <style>{css}</style>
      <div
        className="fu-stage"
        onPointerDown={(event) => { start.current = event.clientX; }}
        onPointerUp={(event) => {
          const moved = start.current === null ? 0 : event.clientX - start.current;
          start.current = null;
          if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
        }}
      >
        {catalogueCategories.map((item, index) => {
          let offset = (index - active + total) % total;
          if (offset > total / 2) offset -= total;
          const far = Math.abs(offset);
          return (
            <button
              type="button"
              key={item.number}
              className="fu-slide"
              onClick={() => setActive(index)}
              tabIndex={-1}
              aria-hidden="true"
              style={{
                transform: `translateX(${offset * 62}%) translateZ(${-far * 140}px) rotateY(${offset * -28}deg)`,
                opacity: far > 2 ? 0 : 1 - far * 0.25,
                zIndex: 10 - far,
                pointerEvents: far > 2 ? "none" : "auto",
              }}
            >
              <Image src={item.image} alt="" fill sizes="260px" draggable={false} />
            </button>
          );
        })}
      </div>
      <div className="fu-controls">
        <button type="button" onClick={() => go(-1)} aria-label={language === "hi" ? "पिछला" : "Previous"}><ChevronLeft size={20} /></button>
        <Link href={enquiry(current.title)} aria-live="polite">
          <strong><LanguageText en={current.title} hi={current.titleHi} /></strong>
          <span><LanguageText en="Ask about this" hi="इसके बारे में पूछें" /></span>
        </Link>
        <button type="button" onClick={() => go(1)} aria-label={language === "hi" ? "अगला" : "Next"}><ChevronRight size={20} /></button>
      </div>
    </div>
  );
}

type Text = [en: string, hi: string];
export type Flip = { front: Text; back: Text };

export function FlipCards({ cards }: { cards: Flip[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="fu-flips">
      <style>{css}</style>
      {cards.map(({ front, back }, index) => (
        <button type="button" key={front[0]} aria-pressed={open === index} onClick={() => setOpen(open === index ? null : index)}>
          <span className="fu-card">
            <span aria-hidden={open === index}>
              <strong><LanguageText en={front[0]} hi={front[1]} /></strong>
              <small><LanguageText en="Tap to see" hi="देखने के लिए छुएं" /></small>
            </span>
            <span aria-hidden={open !== index}><LanguageText en={back[0]} hi={back[1]} /></span>
          </span>
        </button>
      ))}
    </div>
  );
}

const css = `
.fu-ribbon { overflow: hidden; margin: 0 0 48px; padding: 18px 0; transform: rotate(-1.2deg); border-block: 1px solid rgba(111,232,255,.4); background: #07110e; box-shadow: 0 0 34px rgba(111,232,255,.25); }
.fu-track { display: flex; width: max-content; animation: fu-run 30s linear infinite; }
.fu-ribbon:hover .fu-track, .fu-ribbon:focus-within .fu-track { animation-play-state: paused; }
.fu-track > div { display: flex; gap: 40px; padding-right: 40px; }
.fu-track a { white-space: nowrap; color: #f2f7ee; font: 400 clamp(20px, 3vw, 32px) Georgia, serif; }
.fu-track a::after { content: "✦"; margin-left: 40px; color: #c9ef83; font-size: .6em; }
@keyframes fu-run { to { transform: translateX(-50%); } }
.fu-flow { overflow: hidden; margin: 0 0 56px; padding: 40px 16px 24px; border-radius: 24px; background: radial-gradient(ellipse at 50% 30%, #1d4030, #07110e 70%); color: #f2f7ee; }
.fu-stage { position: relative; height: clamp(300px, 40vw, 420px); perspective: 1100px; transform-style: preserve-3d; touch-action: pan-y; cursor: grab; }
.fu-slide { position: absolute; top: 0; bottom: 0; left: calc(50% - min(130px, 30vw)); width: min(260px, 60vw); overflow: hidden; padding: 0; border: 1px solid rgba(201,239,131,.6); border-radius: 20px; background: #13261d; box-shadow: 0 0 34px rgba(111,232,255,.3); cursor: pointer; transition: transform .6s cubic-bezier(.2,.7,.2,1), opacity .6s; }
.fu-slide img { object-fit: cover; }
.fu-controls { display: flex; align-items: center; justify-content: center; gap: 20px; margin-top: 24px; }
.fu-controls > button { display: grid; width: 46px; height: 46px; place-items: center; border: 1px solid #c9ef83; border-radius: 50%; background: transparent; color: #c9ef83; cursor: pointer; }
.fu-controls a { display: grid; min-width: 190px; gap: 4px; text-align: center; }
.fu-controls strong { font: 400 24px Georgia, serif; }
.fu-controls span { color: #c9ef83; font-size: 12px; text-decoration: underline; }
.fu-flips { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px; margin: 64px 0 0; }
.fu-flips button { padding: 0; border: 0; background: transparent; font: inherit; cursor: pointer; perspective: 900px; }
.fu-card { display: grid; min-height: 210px; height: 100%; transform-style: preserve-3d; transition: transform .6s; }
.fu-flips button[aria-pressed="true"] .fu-card { transform: rotateY(180deg); }
.fu-card > span { grid-area: 1 / 1; display: grid; place-content: center; gap: 12px; padding: 24px; border: 1px solid rgba(201,239,131,.35); border-radius: 20px; background: linear-gradient(145deg, #13261d, #07110e); color: #f2f7ee; line-height: 1.6; backface-visibility: hidden; }
.fu-card > span + span { transform: rotateY(180deg); background: #c9ef83; color: #10241a; font-weight: 700; }
.fu-card strong { font: 400 24px Georgia, serif; }
.fu-card small { color: #c9ef83; }
.fu-ribbon a:focus-visible, .fu-flow a:focus-visible, .fu-flow button:focus-visible, .fu-flips button:focus-visible { outline: 3px solid #6fe8ff; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .fu-track { animation: none; } .fu-ribbon { overflow-x: auto; } .fu-slide, .fu-card { transition: none; } }
`;