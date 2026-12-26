"use client";

import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { catalogueCategories } from "@/config/catalogue";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/language-provider";

const options: string[] = catalogueCategories.map((category) => category.title);

export function WholesaleEnquiryForm({
  initialCategory = "",
  initialCategories = [],
}: {
  initialCategory?: string;
  initialCategories?: string[];
}) {
  const { language } = useLanguage();
  const [status, setStatus] = useState("");
  const [selectedCategories, setSelectedCategories] = useState(() =>
    [...new Set([...(initialCategory ? [initialCategory] : []), ...initialCategories])]
      .filter((category) => options.includes(category)),
  );
  const isHindi = language === "hi";

  function toggleCategory(category: string) {
    setSelectedCategories((current) => current.includes(category)
      ? current.filter((value) => value !== category)
      : [...current, category]);
    setStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selectedCategories.length === 0) {
      setStatus(isHindi ? "कृपया कम से कम एक श्रेणी चुनें।" : "Choose at least one category to continue.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const business = String(form.get("business") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const quantity = String(form.get("quantity") || "").trim();
    const message = String(form.get("message") || "").trim();
    // Carry over the lot quantities picked on the Collections page
    let lots: Record<string, number> = {};
    try {
      lots = JSON.parse(localStorage.getItem("vrg-enquiry-cart") || "{}") ?? {};
    } catch {}
    const selectedLabels = selectedCategories.map((title) => {
      const category = catalogueCategories.find((item) => item.title === title);
      const label = isHindi ? category?.titleHi ?? title : title;
      return lots[title] ? `${label} (${lots[title]} ${isHindi ? "लॉट" : "lot(s)"})` : label;
    });

    const body = isHindi ? [
      `${siteConfig.name} के लिए थोक पूछताछ`,
      "",
      `नाम: ${name}`,
      `व्यवसाय: ${business}`,
      `ईमेल: ${email || "नहीं दिया गया"}`,
      `फ़ोन: ${phone || "नहीं दिया गया"}`,
      `श्रेणियाँ: ${selectedLabels.join(", ")}`,
      `अनुमानित मात्रा: ${quantity || "चर्चा करनी है"}`,
      "",
      `ज़रूरत का विवरण: ${message || "अतिरिक्त जानकारी नहीं"}`,
    ].join("\n") : [
      `Wholesale enquiry for ${siteConfig.name}`,
      "",
      `Name: ${name}`,
      `Business: ${business}`,
      `Email: ${email || "Not provided"}`,
      `Phone: ${phone || "Not provided"}`,
      `Categories: ${selectedLabels.join(", ")}`,
      `Estimated quantity: ${quantity || "To discuss"}`,
      "",
      `Notes: ${message || "No additional notes"}`,
    ].join("\n");

    const whatsappNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
    if (!whatsappNumber) {
      setStatus(isHindi ? "WhatsApp संपर्क नंबर उपलब्ध नहीं है। कृपया दुकान को कॉल करें।" : "WhatsApp is not configured yet. Please call the shop.");
      return;
    }

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`;
    window.location.assign(url);
    setStatus(isHindi
      ? "WhatsApp खुल रहा है। संदेश भेजने से पहले आप उसे जाँच और बदल सकते हैं।"
      : "WhatsApp is opening. Review or edit the message there before you send it.");
  }

  return (
    <form className="vh-enquiry-form" onSubmit={handleSubmit}>
      <div className="vh-enquiry-form__grid">
        <label>
          <span>{isHindi ? "आपका नाम" : "Your name"}</span>
          <input name="name" autoComplete="name" required placeholder={isHindi ? "नाम" : "Name"} />
        </label>
        <label>
          <span>{isHindi ? "व्यवसाय का नाम" : "Business name"}</span>
          <input name="business" autoComplete="organization" required placeholder={isHindi ? "दुकान या कंपनी" : "Shop or company"} />
        </label>
        <label>
          <span>{isHindi ? "ईमेल पता" : "Email address"} <small>{isHindi ? "वैकल्पिक" : "optional"}</small></span>
          <input name="email" type="email" autoComplete="email" placeholder="you@business.com" />
        </label>
        <label>
          <span>{isHindi ? "फ़ोन नंबर" : "Phone number"} <small>{isHindi ? "वैकल्पिक" : "optional"}</small></span>
          <input name="phone" type="tel" autoComplete="tel" placeholder={isHindi ? "+91 सहित लिखें" : "Include country code"} />
        </label>
        <fieldset className="vh-enquiry-form__wide vh-enquiry-categories">
          <legend>{isHindi ? "रुचि की श्रेणियाँ" : "Categories of interest"}</legend>
          <div>
            {catalogueCategories.map((category) => (
              <label key={category.number}>
                <input
                  type="checkbox"
                  name="categories"
                  value={category.title}
                  checked={selectedCategories.includes(category.title)}
                  onChange={() => toggleCategory(category.title)}
                />
                <span>{isHindi ? category.titleHi : category.title}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="vh-enquiry-form__wide">
          <span>{isHindi ? "अनुमानित मात्रा" : "Estimated quantity"} <small>{isHindi ? "वैकल्पिक" : "optional"}</small></span>
          <input name="quantity" placeholder={isHindi ? "उदाहरण: 100 पीस" : "For example, 100 pieces"} />
        </label>
        <label className="vh-enquiry-form__wide">
          <span>{isHindi ? "आप क्या ढूंढ रहे हैं?" : "What are you looking for?"}</span>
          <textarea name="message" rows={5} placeholder={isHindi ? "स्टाइल, सामग्री या अन्य ज़रूरी विवरण लिखें।" : "Share the styles, materials, or details you would like to discuss."} />
        </label>
      </div>
      <div className="vh-enquiry-form__bottom">
        <button className="vh-button vh-button--dark" type="submit">
          {isHindi ? "WhatsApp पर पूछताछ भेजें" : "Continue to WhatsApp"}
          {status ? <Check size={16} /> : <ArrowRight size={16} />}
        </button>
        <p><MessageCircle size={15} /> {isHindi ? "WhatsApp में संदेश जाँचने के बाद ही भेजा जाएगा।" : "WhatsApp opens with a draft; it is sent only when you press Send there."}</p>
      </div>
      {status && <p className="vh-enquiry-form__status" role="status">{status}</p>}
    </form>
  );
}
