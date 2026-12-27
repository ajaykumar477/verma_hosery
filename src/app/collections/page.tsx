import type { Metadata } from "next";
import { catalogueCategories } from "@/config/catalogue";
import { siteConfig } from "@/config/site";
import { LanguageText } from "@/components/language-provider";
import { CollectionShowcase } from "@/components/showroom/collection-showcase";
import { FlipCards, Ribbon } from "@/components/showroom/future";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore and shortlist wholesale fabric, apparel, and hosiery categories from " + siteConfig.name + ".",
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

export default function CollectionsPage() {
  const credits = [...new Set(catalogueCategories.map((category) => category.photographer))].join(", ");

  return (
    <section className="vh-inner vh-collections-page">
      <div className="vh-container">
        <CollectionShowcase />
        <Ribbon />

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

        <FlipCards
          cards={[
            { front: ["Pick", "चुनें"], back: ["Choose categories and lot quantities on Collections.", "कलेक्शन पर श्रेणियाँ और लॉट चुनें।"] },
            { front: ["Send", "भेजें"], back: ["Send your list to the shop on WhatsApp.", "अपनी सूची WhatsApp पर दुकान को भेजें।"] },
            { front: ["Confirm", "पक्का करें"], back: ["Agree rate, stock and transport with the shop before ordering.", "ऑर्डर से पहले रेट, स्टॉक और ट्रांसपोर्ट तय करें।"] },
          ]}
        />

        <div className="vh-collections-note">
          <p><LanguageText en="Catalogue photos are illustrative. The shop confirms actual products, sizes, availability, and trade terms directly." hi="कैटलॉग की तस्वीरें उदाहरण के लिए हैं। असली उत्पाद, साइज़, उपलब्धता और व्यापार की शर्तें दुकान से पक्की करें।" /></p>
          <p><LanguageText en="Photos" hi="तस्वीरें" />: {credits}</p>
        </div>
      </div>
    </section>
  );
}