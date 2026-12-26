import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { formatIndianPhone, shopPhoneNumbers } from "@/config/catalogue";
import { siteConfig } from "@/config/site";
import { LanguageText } from "@/components/language-provider";
import { ShowroomHero } from "@/components/showroom/showroom-3d";
import { FlipCards, Ribbon } from "@/components/showroom/future";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call " + siteConfig.name + " about wholesale garments, hosiery, and visit details.",
};

function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const topics = [
  {
    title: { en: "Ask for rates", hi: "रेट पूछें" },
    message: "Hello Verma Readymade Garments, please share wholesale rates.\nItems:\nQuantity:\nSizes:\nMy city:",
  },
  {
    title: { en: "Place a bulk order", hi: "थोक ऑर्डर दें" },
    message: "Hello Verma Readymade Garments, I want to place a bulk order.\nItems:\nQuantity:\nSizes and colours:\nNeeded by:",
  },
  {
    title: { en: "Check stock", hi: "स्टॉक पता करें" },
    message: "Hello Verma Readymade Garments, is this item available?\nItem:\nSize:\nQuantity:",
  },
  {
    title: { en: "Plan a visit", hi: "दुकान आने की योजना" },
    message: "Hello Verma Readymade Garments, I plan to visit the shop.\nDate and time:\nLooking for:",
  },
];

const checklist = [
  { en: "Call ahead to confirm the shop is open.", hi: "आने से पहले कॉल करके पक्का करें कि दुकान खुली है।" },
  { en: "Bring your item list with sizes and quantities.", hi: "साइज़ और मात्रा के साथ अपनी सामान सूची लाएं।" },
  { en: "Carry a sample or photo if you need a match.", hi: "मिलता-जुलता सामान चाहिए तो सैंपल या फ़ोटो लाएं।" },
  { en: "Ask about payment and transport before ordering.", hi: "ऑर्डर से पहले भुगतान और ट्रांसपोर्ट के बारे में पूछें।" },
];

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Verma Readymade Garments",
  telephone: shopPhoneNumbers.map((phone) => `+91${phone}`),
  hasMap: siteConfig.location.googleMapsUrl,
  address: { "@type": "PostalAddress", addressLocality: "Charkhi Dadri", addressRegion: "Haryana", addressCountry: "IN" },
};

export default function ContactPage() {
  return (
    <section className="vh-inner vh-contact-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      <div className="vh-container">
        <ShowroomHero
          title="Find the showroom."
          titleHi="शोरूम यहाँ है।"
          text="Get directions, call ahead or message the shop on WhatsApp."
          textHi="रास्ता देखें, कॉल करें या WhatsApp पर संदेश भेजें।"
        />

        <Ribbon />

        <div className="vh-contact-layout">
          <section className="vh-contact-map-card" aria-labelledby="vh-contact-map-title">
            <div className="vh-contact-map-frame">
              <iframe
                title="Google Maps search for Verma Readymade Garments"
                src={siteConfig.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <span className="vh-contact-map-frame__label"><MapPin size={14} /> <LanguageText en="CHARKHI DADRI · HARYANA" hi="चरखी दादरी · हरियाणा" /></span>
            </div>
            <div className="vh-contact-map-caption">
              <div>
                <span>VERMA READYMADE GARMENTS · <LanguageText en="CHARKHI DADRI" hi="चरखी दादरी" /></span>
                <h2 id="vh-contact-map-title">Verma Readymade Garments</h2>
                <p><LanguageText en="Open your shared shop pin for the exact location and directions." hi="सटीक जगह और रास्ते के लिए दुकान का मैप खोलें।" /></p>
              </div>
              <a href={siteConfig.location.googleMapsUrl} target="_blank" rel="noreferrer">
                <LanguageText en="Open shop pin" hi="दुकान का मैप खोलें" /> <ArrowUpRight size={16} />
              </a>
            </div>
          </section>

          <aside className="vh-contact-phone-panel" aria-labelledby="vh-contact-phone-title">
            <div className="vh-contact-phone-panel__top">
              <span className="vh-contact-phone-panel__icon"><Phone size={22} strokeWidth={1.35} /></span>
              <span><LanguageText en="SHOP PHONE NUMBERS" hi="दुकान के फ़ोन नंबर" /></span>
            </div>
            <h2 id="vh-contact-phone-title"><LanguageText en="Call ahead." hi="पहले कॉल करें।" /></h2>
            <p><LanguageText en="Ask about the range, a wholesale order, or your visit." hi="रेंज, थोक ऑर्डर या दुकान आने के बारे में पूछें।" /></p>
            <div className="vh-contact-phone-list">
              {shopPhoneNumbers.map((phone, index) => (
                <a href={`tel:+91${phone}`} key={phone}>
                  <span><LanguageText en={`SHOP LINE 0${index + 1}`} hi={`दुकान लाइन 0${index + 1}`} /></span>
                  <strong>{formatIndianPhone(phone)}</strong>
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
            <a className="vh-contact-whatsapp" href={whatsappLink("Hello Verma Readymade Garments, I would like to ask about your wholesale range.")} target="_blank" rel="noreferrer">
              <MessageCircle size={16} /> <LanguageText en="Chat on WhatsApp" hi="WhatsApp पर बात करें" /> · {formatIndianPhone(siteConfig.contact.whatsappNumber.replace(/\D/g, "").slice(-10))} <ArrowUpRight size={15} />
            </a>
            <Link className="vh-contact-phone-cta" href="/enquiry"><LanguageText en="Prepare a buying brief" hi="खरीद सूची बनाएं" /> <ArrowRight size={15} /></Link>
          </aside>
        </div>

        <div className="vh-contact-topics">
          <p className="vh-eyebrow vh-eyebrow--dark"><span>02</span> <LanguageText en="Message us on WhatsApp" hi="WhatsApp पर संदेश भेजें" /></p>
          <div>
            {topics.map((topic) => (
              <a key={topic.title.en} href={whatsappLink(topic.message)} target="_blank" rel="noreferrer">
                <LanguageText {...topic.title} /> <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="vh-visit-list">
          <p className="vh-eyebrow vh-eyebrow--dark"><span>03</span> <LanguageText en="Before you visit" hi="आने से पहले" /></p>
          <ul>
            {checklist.map((item) => (
              <li key={item.en}><LanguageText {...item} /></li>
            ))}
          </ul>
        </div>

        <FlipCards
          cards={[
            { front: ["Call first", "पहले कॉल करें"], back: ["Check that the shop is open before you travel.", "आने से पहले पूछें कि दुकान खुली है।"] },
            { front: ["Bring a list", "सूची लाएं"], back: ["Note your items, sizes and quantities.", "सामान, साइज़ और मात्रा लिखकर लाएं।"] },
            { front: ["Bring a sample", "सैंपल लाएं"], back: ["A sample or photo helps the shop find a match.", "सैंपल या फ़ोटो से मिलता सामान ढूंढना आसान है।"] },
          ]}
        />
      </div>
    </section>
  );
}