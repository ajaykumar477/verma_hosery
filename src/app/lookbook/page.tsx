import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { catalogueCategories } from "@/config/catalogue";
import { siteConfig } from "@/config/site";
import { LanguageText } from "@/components/language-provider";
import { ShowroomHero } from "@/components/showroom/showroom-3d";
import { Coverflow, FlipCards, Ribbon } from "@/components/showroom/future";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "Explore a visual guide to the clothing, fabric, and hosiery categories at " + siteConfig.name + ".",
};

const seasons = [
  {
    name: { en: "Summer", hi: "गर्मी" },
    when: { en: "Plan in February and March", hi: "फ़रवरी-मार्च में योजना बनाएं" },
    ideas: { en: "Cotton basics, vests, light innerwear and nightwear.", hi: "कॉटन बेसिक्स, बनियान, हल्के इनरवियर और नाइटवियर।" },
  },
  {
    name: { en: "Monsoon", hi: "बारिश" },
    when: { en: "Plan in May and June", hi: "मई-जून में योजना बनाएं" },
    ideas: { en: "Quick-drying everyday wear, socks and innerwear.", hi: "जल्दी सूखने वाले रोज़ के कपड़े, मोज़े और इनरवियर।" },
  },
  {
    name: { en: "Festive and weddings", hi: "त्योहार और शादी" },
    when: { en: "Plan in August and September", hi: "अगस्त-सितंबर में योजना बनाएं" },
    ideas: { en: "Ethnic wear, dress materials and gift-friendly items.", hi: "एथनिक वियर, ड्रेस मटीरियल और उपहार वाले सामान।" },
  },
  {
    name: { en: "Winter", hi: "सर्दी" },
    when: { en: "Plan in September and October", hi: "सितंबर-अक्टूबर में योजना बनाएं" },
    ideas: { en: "Thermals, warm innerwear, woollen socks and layers.", hi: "थर्मल, गर्म इनरवियर, ऊनी मोज़े और स्वेटर।" },
  },
];

export default function LookbookPage() {
  const count = catalogueCategories.length.toString().padStart(2, "0");

  return (
    <section className="vh-inner vh-lookbook-page">
      <div className="vh-container">
        <ShowroomHero
          title="A closer look at the range."
          titleHi="रेंज को करीब से देखें।"
          text="Explore the categories, then pick what you want to discuss with the shop."
          textHi="श्रेणियाँ देखें और दुकान से चर्चा के लिए पसंद चुनें।"
        />

        <Ribbon />
        <Coverflow />

        <div className="vh-lookbook__meta">
          <span><LanguageText en={`${count} categories`} hi={`${count} श्रेणियाँ`} /></span>
          <span><LanguageText en="A visual guide for wholesale buyers" hi="थोक खरीदारों के लिए दृश्य गाइड" /></span>
        </div>

        <div className="vh-lookbook-grid">
          {catalogueCategories.map((category) => (
            <Link
              className="vh-lookbook-card"
              href={`/enquiry?categories=${encodeURIComponent(category.title)}`}
              key={category.number}
            >
              <div className="vh-lookbook-card__art">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                  loading={category.number === "01" ? "eager" : "lazy"}
                />
                <span className="vh-lookbook-card__number">S&amp;M / {category.number}</span>
                <span className="vh-lookbook-card__credit">Photo · {category.photographer}</span>
                <div className="vh-lookbook-card__title">
                  <span>{category.number} / <LanguageText en={category.note} hi={category.noteHi} /></span>
                  <strong><LanguageText en={category.title} hi={category.titleHi} /></strong>
                </div>
              </div>
              <span className="vh-lookbook-card__link">
                <LanguageText en="Ask about this category" hi="इस श्रेणी के बारे में पूछें" />
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="vh-season-guide">
          <p className="vh-eyebrow vh-eyebrow--dark"><span>02</span> <LanguageText en="Plan stock by season" hi="मौसम के हिसाब से स्टॉक" /></p>
          <div>
            {seasons.map((season) => (
              <article key={season.name.en}>
                <h2><LanguageText {...season.name} /></h2>
                <span><LanguageText {...season.when} /></span>
                <p><LanguageText {...season.ideas} /></p>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(`Hello, I want to ask about ${season.name.en} stock. Items and quantity:`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <LanguageText en="Ask on WhatsApp" hi="WhatsApp पर पूछें" />
                </a>
              </article>
            ))}
          </div>
          <small><LanguageText en="These are planning ideas, not a stock list. The shop confirms what is available." hi="ये योजना के सुझाव हैं, स्टॉक सूची नहीं। उपलब्धता दुकान बताएगी।" /></small>
        </div>

        <div className="vh-lookbook-note">
          <p>
            <LanguageText en="Images are illustrative. Specific products, colours, sizes, availability, and trade terms are confirmed by the shop." hi="तस्वीरें उदाहरण के लिए हैं। उत्पाद, रंग, साइज़, उपलब्धता और व्यापार की शर्तें दुकान से पक्की करें।" />
          </p>
          <Link className="vh-button" href="/collections">
            <LanguageText en="Browse all collections" hi="सभी कलेक्शन देखें" />
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <FlipCards
          cards={[
            { front: ["Pick", "चुनें"], back: ["Choose categories and lot quantities on Collections.", "कलेक्शन पर श्रेणियाँ और लॉट चुनें।"] },
            { front: ["Send", "भेजें"], back: ["Send your list to the shop on WhatsApp.", "अपनी सूची WhatsApp पर दुकान को भेजें।"] },
            { front: ["Confirm", "पक्का करें"], back: ["Agree rate, stock and transport with the shop before ordering.", "ऑर्डर से पहले रेट, स्टॉक और ट्रांसपोर्ट तय करें।"] },
          ]}
        />
      </div>
    </section>
  );
}