import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Ruler } from "lucide-react";
import { ShowroomHero } from "@/components/showroom/showroom-3d";
import { SizeTool } from "@/components/showroom/size-tool";
import { LanguageText } from "@/components/language-provider";
import { FlipCards, Ribbon } from "@/components/showroom/future";

export const metadata: Metadata = {
  title: "Size Guide",
  description: "Guidance for requesting product-specific garment measurements from Verma Readymade Garments.",
};

const measurements = [
  {
    name: "Chest",
    nameHi: "छाती",
    description: "For many tops, measure straight across the garment below the armholes while it lies flat.",
    descriptionHi: "कई टॉप के लिए, कपड़े को समतल रखकर आर्महोल के नीचे सीधा माप लें।",
  },
  {
    name: "Length",
    nameHi: "लंबाई",
    description: "Measure from the high shoulder point to the bottom hem, following the garment’s shape.",
    descriptionHi: "कपड़े के आकार के अनुसार, कंधे के ऊपरी बिंदु से निचले किनारे तक मापें।",
  },
  {
    name: "Sleeve",
    nameHi: "आस्तीन",
    description: "When relevant, measure from the shoulder seam to the sleeve opening.",
    descriptionHi: "जहाँ लागू हो, कंधे की सिलाई से आस्तीन के खुले सिरे तक मापें।",
  },
];

export default function SizeGuidePage() {
  return (
    <section className="vh-inner vh-size-page">
      <div className="vh-container">
        <ShowroomHero
          title="A better fit starts with good details."
          titleHi="बेहतर फिट की शुरुआत सही जानकारी से।"
          text="Use this measurement reference when discussing apparel, and confirm the exact chart with the shop."
          textHi="कपड़ों पर चर्चा करते समय इस माप गाइड का उपयोग करें और सटीक चार्ट दुकान से पक्का करें।"
        />

        <Ribbon />

        <div className="vh-size-notice" role="note">
          <Ruler size={21} aria-hidden="true" />
          <div>
            <strong><LanguageText en="There is no universal size chart for this range." hi="इस रेंज के लिए कोई एक सामान्य साइज़ चार्ट नहीं है।" /></strong>
            <p><LanguageText en="Measurements vary by garment, fabric, and fit. The guidance below is a general reference—not a confirmed chart or a substitute for checking product-specific measurements." hi="माप कपड़े, फैब्रिक और फिट के अनुसार बदलते हैं। नीचे दी गई जानकारी सामान्य संदर्भ है—यह पक्का चार्ट नहीं है। उत्पाद-विशिष्ट माप ज़रूर पूछें।" /></p>
          </div>
        </div>

        <SizeTool items={measurements} />

        <div className="vh-size-help">
          <div>
            <p className="vh-eyebrow vh-eyebrow--dark"><span>02</span> <LanguageText en="Before you order" hi="ऑर्डर से पहले" /></p>
            <h2><LanguageText en="Ask for the exact garment measurements." hi="कपड़े का सटीक माप पूछें।" /></h2>
            <p><LanguageText en="Share the category and style you’re considering. Ask whether measurements are taken on the body or on the garment laid flat, and confirm the size options currently available." hi="अपनी पसंद की श्रेणी और स्टाइल बताएं। पूछें कि माप शरीर का है या समतल रखे कपड़े का, और मौजूदा साइज़ विकल्प पक्के करें।" /></p>
          </div>
          <div className="vh-size-help__actions">
            <Link className="vh-button" href="/enquiry">
              <LanguageText en="Ask about sizing" hi="साइज़ के बारे में पूछें" />
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="vh-size-help__link" href="/collections">
              <LanguageText en="Browse the collections" hi="कलेक्शन देखें" />
            </Link>
          </div>
        </div>

        <FlipCards
          cards={[
            { front: ["Lay it flat", "समतल रखें"], back: ["Smooth the garment on a table before measuring.", "मापने से पहले कपड़ा मेज़ पर सीधा करें।"] },
            { front: ["Use one unit", "एक इकाई रखें"], back: ["Keep every measurement in inches or in centimetres.", "सभी माप इंच या सेंटीमीटर में रखें।"] },
            { front: ["Ask the shop", "दुकान से पूछें"], back: ["Fit differs by garment, so confirm before ordering.", "फिट अलग होता है, ऑर्डर से पहले पक्का करें।"] },
          ]}
        />
      </div>
    </section>
  );
}