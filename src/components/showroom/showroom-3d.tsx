"use client";

import { useEffect } from "react";
import Image from "next/image";
import { catalogueCategories } from "@/config/catalogue";
import { LanguageText } from "@/components/language-provider";

const CARDS = ".vh-lookbook-card, .vh-photo-gallery__item, .vh-about__steps article, .vh-about-buyers article, .vh-season-guide article, .vh-contact-topics a";

type Props = { title: string; titleHi: string; text: string; textHi: string };

export function ShowroomHero({ title, titleHi, text, textHi }: Props) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active: HTMLElement | null = null;
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const card = (event.target as Element).closest<HTMLElement>(CARDS);
      if (active && active !== card) active.style.transform = "";
      active = card;
      if (!card) return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg) translateY(-4px)`;
    }
    document.addEventListener("pointermove", move);
    return () => document.removeEventListener("pointermove", move);
  }, []);

  return (
    <header className="s3-hero">
      <style>{css}</style>
      <div>
        <h1><LanguageText en={title} hi={titleHi} /></h1>
        <p><LanguageText en={text} hi={textHi} /></p>
      </div>
      <div className="s3-stage" aria-hidden="true">
        <div className="s3-ring">
          {catalogueCategories.map((item, index) => (
            <div key={item.number} style={{ transform: `rotateY(${(index * 360) / catalogueCategories.length}deg) translateZ(var(--radius))` }}>
              <Image src={item.image} alt="" fill sizes="150px" />
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

const css = `
.s3-hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; overflow: hidden; margin-bottom: 48px; padding: 48px; border-radius: 24px; background: radial-gradient(circle at 75% 50%, #4a403a, var(--charcoal) 65%); color: #f8f0e4; }
.s3-hero h1 { margin: 0 0 18px; color: inherit; font: 400 clamp(40px, 5vw, 68px)/1.02 Georgia, serif; }
.s3-hero p { max-width: 380px; line-height: 1.7; color: #cac4c0; }
.s3-stage { --radius: 200px; display: grid; height: 360px; place-items: center; perspective: 1000px; }
.s3-ring { position: relative; width: 140px; height: 205px; transform-style: preserve-3d; animation: s3-spin 24s linear infinite; }
.s3-ring div { position: absolute; inset: 0; overflow: hidden; border: 1px solid var(--gold-light); border-radius: 14px; }
.s3-ring img { object-fit: cover; }
@keyframes s3-spin { from { transform: rotateX(-8deg) rotateY(0); } to { transform: rotateX(-8deg) rotateY(360deg); } }
.vh-inner .vh-lookbook-card, .vh-inner .vh-photo-gallery__item { overflow: hidden; border-radius: 20px; box-shadow: 0 18px 40px rgba(68,23,30,.14); transition: transform .15s ease-out; }
.vh-inner .vh-about__steps article, .vh-inner .vh-about-buyers article, .vh-inner .vh-season-guide article, .vh-inner .vh-contact-topics a { border: 0; border-radius: 20px; padding: 26px 22px; background: #fcf8f3; box-shadow: 0 18px 40px rgba(68,23,30,.12); transition: transform .15s ease-out; }
.vh-inner .vh-contact-map-card, .vh-inner .vh-contact-phone-panel, .vh-inner .vh-about-feature__photo { overflow: hidden; border-radius: 24px; box-shadow: 0 24px 50px rgba(68,23,30,.18); }
@media (max-width: 760px) { .s3-hero { grid-template-columns: 1fr; padding: 28px 20px; } .s3-stage { --radius: 135px; height: 290px; } .s3-ring { width: 95px; height: 140px; } }
@media (prefers-reduced-motion: reduce) { .s3-ring { animation: none; transform: rotateX(-8deg) rotateY(-20deg); } }
`;