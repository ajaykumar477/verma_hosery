import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers3, Shirt, Sparkles } from "lucide-react";
import { WholesaleEnquiryForm } from "@/components/showroom/wholesale-enquiry-form";
import { ShowroomHero } from "@/components/showroom/showroom-3d";
import { EnquiryCart } from "@/components/showroom/enquiry-cart";
import { catalogueCategories } from "@/config/catalogue";
import { siteConfig } from "@/config/site";
import { LanguageText } from "@/components/language-provider";
import { FlipCards } from "@/components/showroom/future";

export const metadata: Metadata = {
  title: "Wholesale Enquiry",
  description: "Prepare a wholesale enquiry with " + siteConfig.name + ".",
};

type EnquiryPageProps = {
  searchParams: Promise<{ category?: string | string[]; categories?: string | string[] }>;
};

export default function EnquiryPage({ searchParams }: EnquiryPageProps) {
  return (
    <Suspense fallback={<section className="vh-inner vh-enquiry-page"><div className="vh-container"><p>Preparing your enquiry…</p></div></section>}>
      <EnquiryContent searchParams={searchParams} />
    </Suspense>
  );
}

async function EnquiryContent({ searchParams }: EnquiryPageProps) {
  const params = await searchParams;
  const requestedCategory = Array.isArray(params.category) ? params.category[0] : params.category;
  const requestedCategories = Array.isArray(params.categories) ? params.categories : params.categories ? [params.categories] : [];
  const initialCategories = [...new Set([...(requestedCategory ? [requestedCategory] : []), ...requestedCategories])];

  return (
    <section className="vh-inner vh-enquiry-page">
      <div className="vh-container">
        <ShowroomHero
          title="Let’s make the next conversation useful."
          titleHi="आइए बातचीत को काम की बनाएं।"
          text="Tell us about your business and categories. The form prepares a buying brief for WhatsApp."
          textHi="अपने व्यवसाय और श्रेणियों के बारे में बताएं। फ़ॉर्म WhatsApp के लिए खरीद जानकारी तैयार करता है।"
        />


        <EnquiryCart />

        <div className="vh-enquiry-layout">
          <div className="vh-enquiry-form-wrap">
            <div className="vh-inner__section-title">
              <span><LanguageText en="YOUR BUYING BRIEF" hi="आपकी खरीद जानकारी" /></span>
              <span>01 — 02</span>
            </div>
            <WholesaleEnquiryForm initialCategory={requestedCategory} initialCategories={initialCategories} />
          </div>
          <aside className="vh-enquiry-aside">
            <div className="vh-enquiry-aside__mark"><Layers3 size={24} strokeWidth={1.35} /></div>
            <p className="vh-eyebrow"><span>02</span> <LanguageText en="Where to start" hi="कहाँ से शुरू करें" /></p>
            <h2><LanguageText en="Bring us" hi="अपनी" /><br /><em><LanguageText en="your shortlist." hi="सूची लाएं।" /></em></h2>
            <p><LanguageText en="Choose from the categories currently shown on the site. If you are still exploring, share what your customers usually ask for." hi="वेबसाइट पर दिखाई गई श्रेणियों में से चुनें। अभी तय नहीं है तो बताएं कि आपके ग्राहक क्या पूछते हैं।" /></p>
            <ul>{catalogueCategories.map((category) => <li key={category.number}><Shirt size={14} /><LanguageText en={category.title} hi={category.titleHi} /></li>)}</ul>
            <Link href="/collections" className="vh-enquiry-aside__link"><LanguageText en="Browse the categories" hi="श्रेणियाँ देखें" /> <ArrowUpRight size={15} /></Link>
            <span className="vh-enquiry-aside__note"><Sparkles size={13} /> <LanguageText en="Product availability and trade terms are confirmed in conversation." hi="उत्पादों की उपलब्धता और व्यापार की शर्तें बातचीत में तय होंगी।" /></span>
          </aside>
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