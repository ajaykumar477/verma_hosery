"use client";

import { useEffect, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Minus, Plus, Search, ShoppingBag } from "lucide-react";
import { catalogueCategories } from "@/config/catalogue";
import { siteConfig } from "@/config/site";
import { LanguageText, useLanguage } from "@/components/language-provider";

const STORAGE_KEY = "vrg-enquiry-cart";

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - 0.5) * 16}deg`);
  card.style.setProperty("--rx", `${(0.5 - (event.clientY - box.top) / box.height) * 16}deg`);
}

function reset(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}

export function CollectionShowcase() {
  const { language } = useLanguage();
  const [query, setQuery] = useState("");
  const [onlyPicked, setOnlyPicked] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        setCart(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
      } catch {}
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, ready]);

  function change(title: string, step: number) {
    setCart((current) => {
      const next = { ...current, [title]: (current[title] || 0) + step };
      if (next[title] <= 0) delete next[title];
      return next;
    });
  }

  const term = query.trim().toLowerCase();
  const shown = catalogueCategories.filter(
    (item) =>
      (!onlyPicked || cart[item.title]) &&
      [item.title, item.titleHi, item.note, item.noteHi].join(" ").toLowerCase().includes(term),
  );
  const picked = Object.entries(cart);
  const message = "Hello, please share details for:\n" + picked.map(([title, qty]) => `- ${title}: ${qty} lot(s)`).join("\n");

  return (
    <div className="cs">
      <style>{css}</style>

      <header className="cs-hero">
        <div>
          <h1><LanguageText en="Step into the showroom." hi="शोरूम में आइए।" /></h1>
          <p><LanguageText en="Pick categories, set quantities and send your list to the shop." hi="श्रेणियाँ चुनें, मात्रा तय करें और अपनी सूची दुकान को भेजें।" /></p>
          <a href="#cs-range"><LanguageText en="Start picking" hi="चुनना शुरू करें" /></a>
        </div>
        <div className="cs-stage" aria-hidden="true">
          <div className="cs-ring">
            {catalogueCategories.map((item, index) => (
              <div key={item.number} style={{ transform: `rotateY(${(index * 360) / catalogueCategories.length}deg) translateZ(var(--radius))` }}>
                {/* <Image src={item.image} alt="" fill sizes="160px" />  */}
                <Image src={item.image} alt="" fill sizes="160px" loading={item.number === "01" ? "eager" : "lazy"} />
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="cs-tools" id="cs-range">
        <label>
          <Search size={16} />
          <input name="category-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={language === "hi" ? "श्रेणियाँ खोजें" : "Search categories"} aria-label={language === "hi" ? "श्रेणियाँ खोजें" : "Search categories"} />
        </label>
        <button type="button" aria-pressed={onlyPicked} onClick={() => setOnlyPicked(!onlyPicked)}>
          <LanguageText en="Show my picks" hi="मेरी पसंद दिखाएं" />
        </button>
      </div>

      <div className="cs-grid">
        {shown.map((item) => (
          <article key={item.number} className="cs-card" onPointerMove={tilt} onPointerLeave={reset}>
            <div className="cs-photo">
              {/* <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" /> */}
              <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" loading={item.number === "01" ? "eager" : "lazy"} />
            </div>
            <div className="cs-info">
              <h2><LanguageText en={item.title} hi={item.titleHi || item.title} /></h2>
              <p><LanguageText en={item.note} hi={item.noteHi || item.note} /></p>
              {cart[item.title] ? (
                <div className="cs-qty">
                  <button type="button" onClick={() => change(item.title, -1)} aria-label={`Remove one lot of ${item.title}`}><Minus size={14} /></button>
                  <strong aria-live="polite">{cart[item.title]}</strong>
                  <button type="button" onClick={() => change(item.title, 1)} aria-label={`Add one lot of ${item.title}`}><Plus size={14} /></button>
                </div>
              ) : (
                <button type="button" className="cs-add" onClick={() => change(item.title, 1)}>
                  <Plus size={14} /> <LanguageText en="Add to list" hi="सूची में जोड़ें" />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && <p><LanguageText en="Nothing matches. Clear the search or show all categories." hi="कुछ नहीं मिला। खोज हटाएं या सभी श्रेणियाँ देखें।" /></p>}

      {picked.length > 0 && (
        <div className="cs-cart">
          <span><ShoppingBag size={18} /> {picked.length} <LanguageText en="selected" hi="चुनी गईं" /></span>
          <button type="button" onClick={() => setCart({})}><LanguageText en="Clear" hi="हटाएं" /></button>
          <a href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
            <LanguageText en="Send on WhatsApp" hi="WhatsApp पर भेजें" />
          </a>
        </div>
      )}
    </div>
  );
}

const css = `
.cs button, .cs-hero a, .cs-cart a { cursor: pointer; font: inherit; }
.cs-hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; overflow: hidden; padding: 48px; border-radius: 24px; background: radial-gradient(circle at 75% 50%, #4a403a, var(--charcoal) 65%); color: #f8f0e4; }
.cs-hero h1 { margin: 0 0 18px; color: inherit; font: 400 clamp(40px, 5vw, 68px)/1.02 Georgia, serif; }
.cs-hero p { max-width: 360px; line-height: 1.7; color: #cac4c0; }
.cs-hero a { display: inline-block; margin-top: 16px; padding: 14px 24px; border-radius: 999px; background: var(--ui-fresh); color: var(--ui-deep); font-weight: 700; }
.cs-stage { --radius: 210px; display: grid; height: 380px; place-items: center; perspective: 1000px; }
.cs-ring { position: relative; width: 150px; height: 220px; transform-style: preserve-3d; animation: cs-spin 24s linear infinite; }
.cs-ring div { position: absolute; inset: 0; overflow: hidden; border: 1px solid var(--gold-light); border-radius: 14px; }
.cs-ring img, .cs-photo img { object-fit: cover; }
@keyframes cs-spin { from { transform: rotateX(-8deg) rotateY(0); } to { transform: rotateX(-8deg) rotateY(360deg); } }
.cs-tools { display: flex; flex-wrap: wrap; gap: 12px; margin: 40px 0 24px; }
.cs-tools label { display: flex; flex: 1; align-items: center; gap: 10px; padding: 0 18px; border: 1px solid var(--line-light); border-radius: 999px; background: #fcf8f3; }
.cs-tools input { width: 100%; min-height: 48px; border: 0; background: transparent; }
.cs-tools label:focus-within { outline: 3px solid #a34353; }
.cs-tools button { padding: 12px 22px; border: 1px solid var(--ui-deep); border-radius: 999px; background: transparent; color: var(--ui-deep); }
.cs-tools button[aria-pressed="true"] { background: var(--ui-deep); color: #fcf8f3; }
.cs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; perspective: 1200px; }
.cs-card { overflow: hidden; border-radius: 20px; background: #fcf8f3; box-shadow: 0 18px 40px rgba(68,23,30,.12); transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform .15s ease-out; }
.cs-photo { position: relative; height: 320px; }
.cs-info { padding: 20px; }
.cs-info h2 { margin: 0 0 6px; color: var(--ink); font: 400 24px Georgia, serif; }
.cs-info p { margin: 0 0 16px; color: #6e645d; font-size: 13px; }
.cs-add, .cs-qty button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 42px; min-width: 42px; padding: 0 16px; border: 0; border-radius: 999px; background: var(--ui-deep); color: #fcf8f3; }
.cs-qty { display: flex; align-items: center; gap: 16px; }
.cs-cart { position: sticky; z-index: 20; bottom: 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 28px; padding: 14px 20px; border-radius: 18px; background: var(--charcoal); color: #fcf8f3; box-shadow: 0 12px 30px rgba(0,0,0,.3); }
.cs-cart span { display: flex; flex: 1; align-items: center; gap: 8px; }
.cs-cart button { border: 0; background: transparent; color: #cac4c0; }
.cs-cart a { padding: 12px 20px; border-radius: 999px; background: var(--ui-fresh); color: var(--ui-deep); font-weight: 700; }
@media (max-width: 760px) { .cs-hero { grid-template-columns: 1fr; padding: 28px 20px; } .cs-stage { --radius: 140px; height: 300px; } .cs-ring { width: 100px; height: 150px; } }
@media (max-width: 520px) { .cs-tools label { flex-basis: 100%; } .cs-tools button { width: 100%; } }
@media (prefers-reduced-motion: reduce) { .cs-ring { animation: none; transform: rotateX(-8deg) rotateY(-20deg); } .cs-card { transform: none; } }
`;
