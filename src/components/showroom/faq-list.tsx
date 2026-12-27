"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { siteConfig } from "@/config/site";
import { LanguageText, useLanguage } from "@/components/language-provider";

type Item = { question: string; questionHi: string; answer: string; answerHi: string };

export function FaqList({ items }: { items: Item[] }) {
  const { language } = useLanguage();
  const [query, setQuery] = useState("");
  const [own, setOwn] = useState("");
  const term = query.trim().toLowerCase();
  const shown = items.filter((item) => Object.values(item).join(" ").toLowerCase().includes(term));

  return (
    <div className="vh-faq-list">
      <style>{css}</style>
      <label className="fq-search">
        <Search size={16} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={language === "hi" ? "सवाल खोजें" : "Search questions"} aria-label={language === "hi" ? "सवाल खोजें" : "Search questions"} />
      </label>

      {shown.map((item) => (
        <details className="vh-faq-item" key={item.question}>
          <summary>
            <strong><LanguageText en={item.question} hi={item.questionHi} /></strong>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p><LanguageText en={item.answer} hi={item.answerHi} /></p>
        </details>
      ))}

      <div className="fq-ask">
        <h2><LanguageText en="Still have a question?" hi="अभी भी कोई सवाल है?" /></h2>
        <textarea value={own} onChange={(event) => setOwn(event.target.value)} rows={3} aria-label="Your question" placeholder="Type your question" />
        <a href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(own.trim() || "Hello, I have a question.")}`} target="_blank" rel="noreferrer">
          <LanguageText en="Ask on WhatsApp" hi="WhatsApp पर पूछें" />
        </a>
      </div>
    </div>
  );
}

const css = `
.fq-search { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; padding: 0 18px; border: 1px solid var(--line-light); border-radius: 999px; background: #fcf8f3; }
.fq-search:focus-within { outline: 3px solid #a34353; }
.fq-search input { width: 100%; min-height: 48px; border: 0; background: transparent; }
.vh-inner .vh-faq-item { margin-bottom: 14px; border: 0; border-radius: 18px; background: #fcf8f3; box-shadow: 0 14px 34px rgba(68,23,30,.1); }
.vh-inner .vh-faq-item summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 22px; list-style: none; cursor: pointer; }
.vh-inner .vh-faq-item summary::-webkit-details-marker { display: none; }
.vh-inner .vh-faq-item[open] summary svg { transform: rotate(180deg); }
.vh-inner .vh-faq-item p { margin: 0; padding: 0 22px 22px; line-height: 1.75; }
.fq-ask { margin-top: 28px; padding: 26px; border-radius: 24px; background: var(--charcoal); color: #f8f0e4; }
.fq-ask h2 { margin: 0 0 14px; color: inherit; font: 400 24px Georgia, serif; }
.fq-ask textarea { display: block; width: 100%; margin-bottom: 14px; padding: 14px; border: 0; border-radius: 14px; background: #fcf8f3; color: var(--ink); font: inherit; }
.fq-ask a { display: inline-block; padding: 12px 22px; border-radius: 999px; background: var(--ui-fresh); color: var(--ui-deep); font-weight: 700; }
`;