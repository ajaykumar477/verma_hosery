import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { FaqList } from "@/components/showroom/faq-list";
import { ShowroomHero } from "@/components/showroom/showroom-3d";
import { LanguageText } from "@/components/language-provider";
import { FlipCards, Ribbon } from "@/components/showroom/future";

export const metadata: Metadata = {
  title: "Wholesale Buyer FAQ",
  description: "Answers to common questions about browsing the catalogue and contacting Verma Readymade Garments.",
};

const questions = [
  {
    question: "What does the online catalogue show?",
    questionHi: "ऑनलाइन कैटलॉग में क्या दिखाया गया है?",
    answer: "It introduces the clothing, fabric, and hosiery categories to help you plan a conversation. Catalogue photos are illustrative and may not show the exact products currently available.",
    answerHi: "यह कपड़े, टेक्सटाइल और होज़री श्रेणियों का परिचय देता है। तस्वीरें उदाहरण के लिए हैं और ज़रूरी नहीं कि मौजूदा उपलब्ध उत्पाद दिखाएं।",
  },
  {
    question: "How do I ask about a category?",
    questionHi: "किसी श्रेणी के बारे में कैसे पूछें?",
    answer: "Open Collections, add the categories you are interested in to your list, then send it on WhatsApp or add it to the enquiry form. Include the styles and quantities you want to discuss.",
    answerHi: "कलेक्शन खोलें, पसंद की श्रेणियाँ सूची में जोड़ें, फिर WhatsApp पर भेजें या पूछताछ फ़ॉर्म में जोड़ें। स्टाइल और मात्रा भी बताएं।",
  },
  {
    question: "Are prices, minimum quantities, and stock listed here?",
    questionHi: "क्या कीमत, न्यूनतम मात्रा और स्टॉक यहाँ दिया गया है?",
    answer: "No. These details are not published in the catalogue. Contact the shop to confirm current availability, pricing, minimum quantities, and trade terms before placing an order.",
    answerHi: "नहीं। ये विवरण कैटलॉग में प्रकाशित नहीं हैं। ऑर्डर से पहले मौजूदा उपलब्धता, कीमत, न्यूनतम मात्रा और व्यापार की शर्तें दुकान से पक्की करें।",
  },
  {
    question: "How can I confirm colours and sizes?",
    questionHi: "रंग और साइज़ कैसे पक्के करें?",
    answer: "Share the category or product you have in mind and ask the shop for current options and product-specific measurements. The website does not contain a live inventory or a universal size chart.",
    answerHi: "अपनी पसंद की श्रेणी या उत्पाद बताएं और मौजूदा विकल्पों व उत्पाद-विशिष्ट माप के लिए दुकान से पूछें। वेबसाइट पर लाइव स्टॉक या एक सामान्य साइज़ चार्ट नहीं है।",
  },
  {
    question: "Can I visit the showroom?",
    questionHi: "क्या मैं शोरूम आ सकता हूँ?",
    answer: "Contact the shop for visit directions and to check a suitable time. Use the Contact page to find the shop phone numbers.",
    answerHi: "रास्ते और सही समय जानने के लिए दुकान से संपर्क करें। फोन नंबर के लिए संपर्क पेज देखें।",
  },
  {
    question: "Can you send goods to my town?",
    questionHi: "क्या सामान मेरे शहर भेजा जा सकता है?",
    answer: "Tell the shop your town and order size, and ask which pickup or transport options are possible and what they cost.",
    answerHi: "दुकान को अपना शहर और ऑर्डर का आकार बताएं, और पिकअप या ट्रांसपोर्ट के विकल्प और खर्च पूछें।",
  },
  {
    question: "What about payment and exchanges?",
    questionHi: "भुगतान और बदली के बारे में क्या?",
    answer: "Confirm the payment method, billing, and terms for wrong or damaged pieces with the shop before you order.",
    answerHi: "ऑर्डर से पहले भुगतान का तरीका, बिल और गलत या खराब पीस की शर्तें दुकान से पक्की करें।",
  },
];

export default function BuyerFaqPage() {
  return (
    <section className="vh-inner vh-faq-page">
      <div className="vh-container">
        <ShowroomHero
          title="Good questions. Clear answers."
          titleHi="ज़रूरी सवाल। साफ़ जवाब।"
          text="A practical guide to browsing the range and preparing a wholesale enquiry."
          textHi="रेंज देखने और थोक पूछताछ तैयार करने के लिए उपयोगी जानकारी।"
        />

        <Ribbon />

        <div className="vh-faq-layout">
          <FaqList items={questions} />

          <aside className="vh-faq-contact">
            <span className="vh-faq-contact__icon"><MessageCircle size={20} aria-hidden="true" /></span>
            <p className="vh-eyebrow vh-eyebrow--dark"><span>02</span> <LanguageText en="Need a hand?" hi="मदद चाहिए?" /></p>
            <h2><LanguageText en="Let’s talk about your range." hi="अपनी रेंज पर बात करें।" /></h2>
            <p><LanguageText en="For product-specific details, speak directly with the shop before you order." hi="उत्पाद की जानकारी और ऑर्डर से पहले दुकान से सीधे बात करें।" /></p>
            <Link className="vh-button" href="/contact">
              <LanguageText en="Contact the shop" hi="दुकान से संपर्क करें" />
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="vh-faq-contact__secondary" href="/size-guide">
              <LanguageText en="Read the size guide" hi="साइज़ गाइड पढ़ें" />
            </Link>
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