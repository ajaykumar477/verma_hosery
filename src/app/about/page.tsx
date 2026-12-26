import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Layers3, MessageCircleMore, Store } from "lucide-react";
import { catalogueCategories, formatIndianPhone, shopPhoneNumbers } from "@/config/catalogue";
import { siteConfig } from "@/config/site";
import { LanguageText } from "@/components/language-provider";
import { ShowroomHero } from "@/components/showroom/showroom-3d";
import { Coverflow, FlipCards, Ribbon } from "@/components/showroom/future";

export const metadata: Metadata = {
  title: "About",
  description: "About " + siteConfig.name + ", a hosiery and ready-made garments wholesale shop.",
};

const buyerSteps = [
  {
    number: "01",
    title: "Browse the range",
    titleHi: "रेंज देखें",
    copy: "Start with fabrics, apparel, hosiery, or the category your customers ask for.",
    copyHi: "कपड़ों, परिधानों, होज़री या आपके ग्राहकों की मांग वाली श्रेणी से शुरुआत करें।",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Make a shortlist",
    titleHi: "अपनी सूची बनाएं",
    copy: "Note the styles, quantities, and details you want the shop to check.",
    copyHi: "वे स्टाइल, मात्रा और विवरण लिखें जिनकी दुकान से पुष्टि करनी है।",
    icon: Store,
  },
  {
    number: "03",
    title: "Ask the shop",
    titleHi: "दुकान से पूछें",
    copy: "Use the enquiry page to prepare your buying brief and continue the conversation directly.",
    copyHi: "खरीद जानकारी तैयार करके सीधे दुकान से बातचीत शुरू करें।",
    icon: MessageCircleMore,
  },
];

const buyers = [
  {
    title: { en: "Retail shops", hi: "रिटेल दुकानें" },
    text: { en: "Restock the everyday items your customers ask for.", hi: "ग्राहकों की मांग वाला रोज़मर्रा का सामान दोबारा भरें।" },
  },
  {
    title: { en: "New sellers", hi: "नए विक्रेता" },
    text: { en: "Starting out? Ask which categories to look at first.", hi: "शुरुआत कर रहे हैं? पूछें कि पहले कौन सी श्रेणी देखें।" },
  },
  {
    title: { en: "Bulk buyers", hi: "थोक खरीदार" },
    text: { en: "Send one list for events, staff or uniform needs.", hi: "आयोजन, स्टाफ़ या यूनिफ़ॉर्म की ज़रूरत के लिए एक सूची भेजें।" },
  },
];

const confirmations = [
  { en: "Current stock, sizes and colours", hi: "मौजूदा स्टॉक, साइज़ और रंग" },
  { en: "Wholesale rate and minimum quantity", hi: "थोक रेट और न्यूनतम मात्रा" },
  { en: "Payment method and billing", hi: "भुगतान का तरीका और बिल" },
  { en: "Pickup or transport arrangement", hi: "पिकअप या ट्रांसपोर्ट की व्यवस्था" },
  { en: "Exchange terms for wrong or damaged pieces", hi: "गलत या खराब पीस की बदली की शर्तें" },
];

export default function AboutPage() {
  return (
    <section className="vh-inner vh-about-page">
      <div className="vh-container">
        <ShowroomHero
          title="A real shop. A closer look."
          titleHi="असली दुकान। करीब से देखें।"
          text="Hosiery and ready-made garments for retailers and wholesale buyers."
          textHi="खुदरा और थोक खरीदारों के लिए होज़री और रेडीमेड कपड़े।"
        />

        <Ribbon />
        <Coverflow />

        <div className="vh-about-feature">
          <figure className="vh-about-feature__photo">
            <Image
              src="/shop-interior.png"
              alt="Inside the Verma Readymade Garments showroom, with apparel and hosiery on display"
              fill
              sizes="(max-width: 760px) 100vw, 56vw"
              priority
            />
            <span className="vh-about-feature__photo-label"><LanguageText en="A LOOK INSIDE" hi="शोरूम की झलक" /></span>
            <figcaption><LanguageText en="VERMA READYMADE GARMENTS · SHOWROOM" hi="VERMA READYMADE GARMENTS · शोरूम" /></figcaption>
          </figure>
          <div className="vh-about-feature__copy">
            <p className="vh-eyebrow vh-eyebrow--dark"><span>02</span> <LanguageText en="A wholesale starting point" hi="थोक खरीद की शुरुआत" /></p>
            <h2><LanguageText en="See the range." hi="रेंज देखें।" /><br /><LanguageText en="Build your" hi="अपनी" />{" "}<em><LanguageText en="shortlist." hi="सूची बनाएं।" /></em></h2>
            <p>
              <LanguageText en="Browse fabrics, apparel, and hosiery, then call to check current styles, sizes, availability, and trade terms. The shop can confirm the details for the order you are planning." hi="कपड़ों, परिधानों और होज़री को देखें। मौजूदा स्टाइल, साइज़, उपलब्धता और व्यापार की शर्तें दुकान से पूछें।" />
            </p>
            <div className="vh-about-feature__tags">
              <span><LanguageText en="HOSIERY" hi="होज़री" /></span><span><LanguageText en="READY-MADE GARMENTS" hi="रेडीमेड कपड़े" /></span><span><LanguageText en="WHOLESALE" hi="थोक" /></span>
            </div>
            <Link href="/collections" className="vh-button vh-button--dark"><LanguageText en="Browse the categories" hi="श्रेणियाँ देखें" /> <ArrowUpRight size={16} /></Link>
          </div>
        </div>

        <div className="vh-about-buyers">
          <p className="vh-eyebrow vh-eyebrow--dark"><span>03</span> <LanguageText en="Who buys here" hi="किसके लिए" /></p>
          <div>
            {buyers.map((buyer) => (
              <article key={buyer.title.en}>
                <h3><LanguageText {...buyer.title} /></h3>
                <p><LanguageText {...buyer.text} /></p>
              </article>
            ))}
          </div>
        </div>

        <div className="vh-about__process-heading">
          <p className="vh-eyebrow vh-eyebrow--dark"><span>04</span> <LanguageText en="Your next steps" hi="आपके अगले कदम" /></p>
          <h2><LanguageText en="A simple way to start." hi="शुरुआत का आसान तरीका।" /></h2>
        </div>
        <div className="vh-about__steps">
          {buyerSteps.map(({ number, title, titleHi, copy, copyHi, icon: Icon }) => (
            <article key={number}>
              <span>{number}</span>
              <Icon size={21} strokeWidth={1.4} />
              <h3><LanguageText en={title} hi={titleHi} /></h3>
              <p><LanguageText en={copy} hi={copyHi} /></p>
            </article>
          ))}
        </div>

        <div className="vh-about-confirm">
          <h2><LanguageText en="Confirm before you order." hi="ऑर्डर से पहले पक्का करें।" /></h2>
          <ul>
            {confirmations.map((item) => (
              <li key={item.en}><LanguageText {...item} /></li>
            ))}
          </ul>
        </div>

        <section className="vh-photo-gallery" aria-labelledby="vh-photo-gallery-title">
          <div className="vh-photo-gallery__head">
            <p className="vh-eyebrow vh-eyebrow--dark"><span>05</span> <LanguageText en="A look at the range" hi="रेंज की झलक" /></p>
            <h2 id="vh-photo-gallery-title"><LanguageText en="Made for the everyday." hi="रोज़मर्रा की ज़रूरतों के लिए।" /></h2>
            <p><LanguageText en="See the showroom and browse illustrative apparel photos. Ask the shop to confirm current stock and styles." hi="शोरूम देखें और कपड़ों की उदाहरण तस्वीरें ब्राउज़ करें। मौजूदा स्टॉक और स्टाइल की पुष्टि दुकान से करें।" /></p>
          </div>
          <div className="vh-photo-gallery__grid">
            {catalogueCategories.slice(0, 6).map((category) => (
              <Link
                href={`/enquiry?categories=${encodeURIComponent(category.title)}`}
                className="vh-photo-gallery__item"
                key={category.number}
              >
                <Image src={category.image} alt={category.imageAlt} fill sizes="(max-width: 480px) 50vw, 24vw" loading="lazy" />
                <span><LanguageText en={category.title} hi={category.titleHi || category.title} /></span>
              </Link>
            ))}
          </div>
          <p className="vh-photo-gallery__note"><LanguageText en="Product photos are illustrative and do not confirm stock." hi="उत्पाद तस्वीरें उदाहरण के लिए हैं और स्टॉक की पुष्टि नहीं करतीं।" /></p>
        </section>

        <div className="vh-about__cta">
          <p><span>{catalogueCategories.length.toString().padStart(2, "0")} <LanguageText en="CATEGORIES" hi="श्रेणियाँ" /></span> <LanguageText en="Pick what you want to discuss." hi="चर्चा के लिए चुनें।" /></p>
          <Link className="vh-button vh-button--dark" href="/enquiry"><LanguageText en="Prepare an enquiry" hi="पूछताछ तैयार करें" /> <ArrowRight size={16} /></Link>
        </div>
        <p className="vh-about-visit">
          {shopPhoneNumbers.map((phone) => (
            <a href={`tel:+91${phone}`} key={phone}>{formatIndianPhone(phone)}</a>
          ))}
          <a href={siteConfig.location.googleMapsUrl} target="_blank" rel="noreferrer"><LanguageText en="Get directions" hi="रास्ता देखें" /></a>
        </p>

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