import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { catalogueCategories, formatIndianPhone, shopPhoneNumbers } from "@/config/catalogue";
import { siteConfig } from "@/config/site";
import { LanguageText } from "@/components/language-provider";
import { ShowroomHero } from "@/components/showroom/showroom-3d";

export const metadata: Metadata = {
  title: "About",
  description: "About " + siteConfig.name + ", a hosiery and ready-made garments wholesale shop.",
};

const purpose = [
  {
    title: { en: "Our mission", hi: "हमारा लक्ष्य" },
    text: { en: "To make wholesale buying simple for shopkeepers, with a clear range, honest answers and easy ordering.", hi: "साफ़ रेंज, सच्चे जवाब और आसान ऑर्डर से दुकानदारों के लिए थोक खरीद सरल बनाना।" },
  },
  {
    title: { en: "Our vision", hi: "हमारी सोच" },
    text: { en: "To be a wholesale partner that retailers around Charkhi Dadri trust and return to.", hi: "ऐसा थोक साथी बनना जिस पर चरखी दादरी और आसपास के दुकानदार भरोसा करें और बार-बार आएं।" },
  },
];

const values = [
  { title: { en: "Clear terms", hi: "साफ़ शर्तें" }, text: { en: "Rate, quantity and transport are agreed before you order.", hi: "रेट, मात्रा और ट्रांसपोर्ट ऑर्डर से पहले तय होते हैं।" } },
  { title: { en: "Everyday range", hi: "रोज़मर्रा की रेंज" }, text: { en: "Hosiery, garments and fabrics that customers ask for.", hi: "होज़री, रेडीमेड और कपड़े, जिनकी ग्राहकों में मांग है।" } },
  { title: { en: "Direct contact", hi: "सीधा संपर्क" }, text: { en: "Speak to the shop by phone, WhatsApp or in person.", hi: "फ़ोन, WhatsApp या दुकान पर सीधे बात करें।" } },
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
          title="Stocking local shops, the simple way."
          titleHi="दुकानों का स्टॉक, आसान तरीके से।"
          text="Hosiery and ready-made garments for retailers and wholesale buyers."
          textHi="खुदरा और थोक खरीदारों के लिए होज़री और रेडीमेड कपड़े।"
        />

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
            <p className="vh-eyebrow vh-eyebrow--dark"><span>01</span> <LanguageText en="Who we are" hi="हम कौन हैं" /></p>
            <h2><LanguageText en="Your wholesale shop in" hi="आपकी थोक दुकान," />{" "}<em><LanguageText en="Charkhi Dadri." hi="चरखी दादरी में।" /></em></h2>
            <p>
              <LanguageText en="Verma Readymade Garments is a wholesale shop for hosiery and ready-made garments in Charkhi Dadri, Haryana. We supply retail shops, new sellers and bulk buyers. Browse the range online, then talk to us to confirm stock, sizes and rates." hi="Verma Readymade Garments, चरखी दादरी (हरियाणा) में होज़री और रेडीमेड कपड़ों की थोक दुकान है। हम रिटेल दुकानों, नए विक्रेताओं और थोक खरीदारों को सामान देते हैं। रेंज ऑनलाइन देखें, फिर स्टॉक, साइज़ और रेट के लिए हमसे बात करें।" />
            </p>
            <div className="vh-about-feature__tags">
              <span><LanguageText en="HOSIERY" hi="होज़री" /></span><span><LanguageText en="READY-MADE GARMENTS" hi="रेडीमेड कपड़े" /></span><span><LanguageText en="WHOLESALE" hi="थोक" /></span>
            </div>
            <Link href="/collections" className="vh-button vh-button--dark"><LanguageText en="Browse the categories" hi="श्रेणियाँ देखें" /> <ArrowUpRight size={16} /></Link>
          </div>
        </div>

        <div className="vh-about-buyers">
          <p className="vh-eyebrow vh-eyebrow--dark"><span>02</span> <LanguageText en="Mission and vision" hi="लक्ष्य और सोच" /></p>
          <div>
            {purpose.map((item) => (
              <article key={item.title.en}>
                <h3><LanguageText {...item.title} /></h3>
                <p><LanguageText {...item.text} /></p>
              </article>
            ))}
          </div>
        </div>

        <div className="vh-about-buyers">
          <p className="vh-eyebrow vh-eyebrow--dark"><span>03</span> <LanguageText en="What we stand for" hi="हमारे मूल्य" /></p>
          <div>
            {values.map((item) => (
              <article key={item.title.en}>
                <h3><LanguageText {...item.title} /></h3>
                <p><LanguageText {...item.text} /></p>
              </article>
            ))}
          </div>
        </div>

        <div className="vh-about-buyers">
          <p className="vh-eyebrow vh-eyebrow--dark"><span>04</span> <LanguageText en="Who buys here" hi="किसके लिए" /></p>
          <div>
            {buyers.map((item) => (
              <article key={item.title.en}>
                <h3><LanguageText {...item.title} /></h3>
                <p><LanguageText {...item.text} /></p>
              </article>
            ))}
          </div>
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
      </div>
    </section>
  );
}