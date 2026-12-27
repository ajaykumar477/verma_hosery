"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, siteConfig } from "@/config/site";
import { useLanguage } from "@/components/language-provider";

const hindiNavigation: Record<string, string> = {
  Home: "होम",
  Collections: "कलेक्शन",
  Lookbook: "लुकबुक",
  About: "हमारे बारे में",
  Contact: "संपर्क",
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();

  // Keep the cart badge in step with picks made anywhere on the site
  useEffect(() => {
    function read() {
      try {
        const lots = Object.keys(JSON.parse(localStorage.getItem("vrg-enquiry-cart") || "{}"));
        const list: string[] = JSON.parse(localStorage.getItem("verma-buying-list") || "[]");
        setCount(new Set([...lots, ...list]).size);
      } catch {}
    }
    const later = () => setTimeout(read, 100);
    read();
    document.addEventListener("click", later);
    window.addEventListener("storage", read);
    return () => {
      document.removeEventListener("click", later);
      window.removeEventListener("storage", read);
    };
  }, [pathname]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="site-header">
      <style>{css}</style>
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">S&amp;M</span>
          <span>
            <strong>{siteConfig.shortName}</strong>
            <small>{language === "hi" ? "होज़री और रेडीमेड गारमेंट्स" : "Hosiery & Ready-made Garments"}</small>
          </span>
        </Link>

        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>
              {language === "hi" ? hindiNavigation[item.label] || item.label : item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/enquiry" onClick={() => setOpen(false)}>
            {language === "hi" ? "थोक पूछताछ" : "Wholesale Enquiry"}
          </Link>
        </nav>

        <div className="header-actions">
          <Link className="hd-cart" href="/enquiry" aria-label={language === "hi" ? `पूछताछ सूची, ${count} चुनी गईं` : `Enquiry cart, ${count} selected`} onClick={() => setOpen(false)}>
            <ShoppingBag size={19} aria-hidden="true" />
            {count > 0 && <span key={count}>{count}</span>}
          </Link>
          <button
            className="language-toggle"
            type="button"
            aria-label={language === "en" ? "Switch to Hindi" : "Switch to English"}
            title={language === "en" ? "हिन्दी में देखें" : "View in English"}
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
          >
            <Languages size={16} aria-hidden="true" />
            <span>{language === "en" ? "हिन्दी" : "English"}</span>
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

const css = `
.site-header { box-shadow: 0 8px 30px rgba(68,23,30,.08); }
.site-header .brand-mark { transition: transform .4s ease; }
.site-header .brand:hover .brand-mark { transform: perspective(300px) rotateY(18deg); }
.site-header .header-actions { display: flex; align-items: center; gap: 8px; }
.site-header .main-nav a[aria-current="page"]:not(.nav-cta) { color: var(--ui-deep); font-weight: 700; box-shadow: inset 0 -2px var(--ui-fresh-deep); }
.site-header .main-nav a:not(.nav-cta) { padding-block: 8px; }
.hd-cart { position: relative; display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid var(--line-light); border-radius: 50%; }
.hd-cart span { position: absolute; top: -4px; right: -4px; display: grid; min-width: 19px; height: 19px; place-items: center; border-radius: 999px; background: var(--ui-fresh); color: var(--ui-deep); font-size: 10px; font-weight: 700; }
.site-header::after { content: ""; position: absolute; right: 0; bottom: -1px; left: 0; height: 2px; background: linear-gradient(90deg, transparent, #e7c487, #e7c58b, transparent); }
.site-header .main-nav a:not(.nav-cta):hover { text-shadow: 0 0 14px rgba(231,196,135,.8); }
.site-header .nav-cta:hover, .hd-cart:hover { box-shadow: 0 0 20px rgba(231,196,135,.55); }
.hd-cart span { animation: hd-pop .4s ease; }
@keyframes hd-pop { 50% { transform: scale(1.45); } }
@media (prefers-reduced-motion: reduce) { .hd-cart span { animation: none; } }
@media (max-width: 460px) { .site-header .language-toggle span { display: none; } .hd-cart { width: 36px; height: 36px; } }
`;