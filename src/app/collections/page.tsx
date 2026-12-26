import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { CollectionShowcase } from "@/components/showroom/collection-showcase";
import { LanguageText } from "@/components/language-provider";
import { FlipCards, Ribbon } from "@/components/showroom/future";

export const metadata: Metadata = {
  title: "Collections",
  description: "Browse wholesale fabric, apparel, and hosiery categories from " + siteConfig.name + ".",
};

export default function CollectionsPage() {
  return (
    <section className="vh-inner vh-collections-page">
      <div className="vh-container">
        <CollectionShowcase />
        <Ribbon />
        <div className="vh-collections-note">
          <p><LanguageText en="Catalogue photos are illustrative. The shop confirms actual products, sizes, availability, and trade terms directly." hi="कैटलॉग की तस्वीरें उदाहरण के लिए हैं। असली उत्पाद, साइज़, उपलब्धता और व्यापार की शर्तें दुकान से पक्की करें।" /></p>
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