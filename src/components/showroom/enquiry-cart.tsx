"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import { LanguageText } from "@/components/language-provider";

const STORAGE_KEY = "vrg-enquiry-cart";

export function EnquiryCart() {
  const [cart, setCart] = useState<Record<string, number>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        setCart(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
      } catch {}
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function remove(title: string) {
    const next = { ...cart };
    delete next[title];
    setCart(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  const items = Object.entries(cart);
  const query = items.map(([title]) => `categories=${encodeURIComponent(title)}`).join("&");

  return (
    <>
      <style>{css}</style>
      {items.length > 0 && (
        <div className="ec">
          <h2><ShoppingBag size={18} /> <LanguageText en="Your picks" hi="आपकी पसंद" /></h2>
          <ul>
            {items.map(([title, qty]) => (
              <li key={title}>
                {title} × {qty}
                <button type="button" onClick={() => remove(title)} aria-label={`Remove ${title}`}><X size={14} /></button>
              </li>
            ))}
          </ul>
          {/* A full page load lets the form pick up these categories */}
          <a href={`/enquiry?${query}`}><LanguageText en="Add these to the form" hi="इन्हें फ़ॉर्म में जोड़ें" /></a>
        </div>
      )}
    </>
  );
}

const css = `
.ec { margin-bottom: 32px; padding: 22px; border-radius: 20px; background: var(--charcoal); color: #f4f1e8; }
.ec h2 { display: flex; align-items: center; gap: 10px; margin: 0 0 14px; font: 400 22px Georgia, serif; }
.ec ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 18px; padding: 0; list-style: none; }
.ec li { display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 14px; border: 1px solid var(--line-dark); border-radius: 999px; font-size: 13px; }
.ec button { display: grid; width: 26px; height: 26px; place-items: center; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; }
.ec a { display: inline-block; padding: 12px 20px; border-radius: 999px; background: var(--ui-fresh); color: var(--ui-deep); font-weight: 700; }
.vh-inner .vh-enquiry-form-wrap, .vh-inner .vh-enquiry-aside { border-radius: 24px; box-shadow: 0 24px 50px rgba(25,55,36,.16); }
`;