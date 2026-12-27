"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { LanguageText } from "@/components/language-provider";

type Item = { name: string; nameHi: string; description: string; descriptionHi: string };

const lines: Record<string, string> = { Chest: "M62 92 H138", Length: "M78 30 V196", Sleeve: "M140 36 L184 76" };

export function SizeTool({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0].name);
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [values, setValues] = useState<Record<string, string>>({});

  function switchUnit(next: "in" | "cm") {
    if (next === unit) return;
    const factor = next === "cm" ? 2.54 : 1 / 2.54;
    setValues(Object.fromEntries(Object.entries(values).map(([key, v]) => [key, v ? String(Math.round(Number(v) * factor * 10) / 10) : ""])));
    setUnit(next);
  }

  const filled = items.filter((item) => values[item.name]);
  const message = "Hello, please suggest a size for these garment measurements:\n" + filled.map((item) => `${item.name}: ${values[item.name]} ${unit}`).join("\n");

  return (
    <div className="sz">
      <style>{css}</style>
      <div className="sz-figure">
        <svg viewBox="0 0 200 220" role="img" aria-label={`Where to measure: ${active}`}>
          <path d="M70 24 Q100 46 130 24 L190 70 L168 100 L142 82 V200 H58 V82 L32 100 L10 70 Z" />
          <path className="sz-line" d={lines[active]} />
        </svg>
      </div>

      <div>
        <div className="sz-units" role="group" aria-label="Unit">
          {(["in", "cm"] as const).map((option) => (
            <button type="button" key={option} aria-pressed={unit === option} onClick={() => switchUnit(option)}>{option}</button>
          ))}
        </div>
        {items.map((item) => (
          <label key={item.name} className={active === item.name ? "sz-row is-active" : "sz-row"}>
            <strong><LanguageText en={item.name} hi={item.nameHi} /></strong>
            <small><LanguageText en={item.description} hi={item.descriptionHi} /></small>
            <input type="number" min="0" inputMode="decimal" placeholder={unit} value={values[item.name] || ""} onFocus={() => setActive(item.name)} onChange={(event) => setValues({ ...values, [item.name]: event.target.value })} />
          </label>
        ))}
        {filled.length > 0 && (
          <a className="sz-send" href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
            <LanguageText en="Send measurements on WhatsApp" hi="माप WhatsApp पर भेजें" />
          </a>
        )}
      </div>
    </div>
  );
}

const css = `
.sz { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin: 32px 0 56px; }
.sz-figure { display: grid; place-items: center; padding: 32px; border-radius: 24px; background: radial-gradient(circle, #4a403a, var(--charcoal) 75%); perspective: 900px; }
.sz-figure svg { width: min(100%, 360px); fill: #f8f0e5; filter: drop-shadow(0 24px 30px rgba(0,0,0,.45)); animation: sz-sway 6s ease-in-out infinite alternate; }
.sz-line { fill: none; stroke: #a9664a; stroke-width: 4; stroke-dasharray: 8 5; }
@keyframes sz-sway { from { transform: rotateY(-16deg); } to { transform: rotateY(16deg); } }
.sz-units { display: flex; gap: 8px; margin-bottom: 16px; }
.sz-units button { min-width: 64px; min-height: 40px; border: 1px solid var(--ui-deep); border-radius: 999px; background: transparent; color: var(--ui-deep); cursor: pointer; }
.sz-units button[aria-pressed="true"] { background: var(--ui-deep); color: #fcf8f3; }
.sz-row { display: grid; gap: 6px; margin-bottom: 14px; padding: 18px 20px; border: 2px solid transparent; border-radius: 18px; background: #fcf8f3; box-shadow: 0 14px 34px rgba(68,23,30,.1); }
.sz-row.is-active { border-color: var(--ui-fresh-deep); }
.sz-row small { color: #6a605a; line-height: 1.6; }
.sz-row input { min-height: 42px; padding: 0 12px; border: 1px solid var(--line-light); border-radius: 10px; font: inherit; }
.sz-send { display: inline-block; padding: 14px 22px; border-radius: 999px; background: var(--ui-fresh); color: var(--ui-deep); font-weight: 700; }
@media (max-width: 760px) { .sz { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .sz-figure svg { animation: none; } }
`;