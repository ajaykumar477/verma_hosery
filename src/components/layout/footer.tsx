import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { navigation, siteConfig } from "@/config/site";
import { formatIndianPhone, shopPhoneNumbers } from "@/config/catalogue";
import { LanguageText } from "@/components/language-provider";

const hindi: Record<string, string> = { Home: "होम", Collections: "कलेक्शन", Lookbook: "लुकबुक", About: "हमारे बारे में", Contact: "संपर्क" };

export function Footer() {
  return (
    <footer className="ft">
      <style>{css}</style>
      <div className="container">
        <div className="ft-cta">
          <h2><LanguageText en="Ready to stock your shelves?" hi="अपनी दुकान का स्टॉक भरने को तैयार?" /></h2>
          <div>
            <Link className="ft-button" href="/enquiry"><LanguageText en="Make an enquiry" hi="पूछताछ करें" /> <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <a className="ft-button ft-button--line" href={`https://wa.me/${siteConfig.contact.whatsappNumber}`} target="_blank" rel="noreferrer">
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="ft-grid">
          <div>
            <Link className="ft-brand" href="/">
              <span aria-hidden="true">S&amp;M</span>
              <strong>{siteConfig.name}</strong>
            </Link>
            <p><LanguageText en={siteConfig.description} hi="Verma Readymade Garments में होज़री, कपड़े और थोक श्रेणियाँ देखें।" /></p>
          </div>
          <nav aria-label="Footer">
            <h3><LanguageText en="Explore" hi="देखें" /></h3>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}><LanguageText en={item.label} hi={hindi[item.label] ?? item.label} /></Link>
            ))}
          </nav>
          <div>
            <h3><LanguageText en="Buyer resources" hi="खरीदार संसाधन" /></h3>
            <Link href="/faq"><LanguageText en="Wholesale buyer FAQ" hi="थोक खरीदारों के सवाल" /></Link>
            <Link href="/size-guide"><LanguageText en="Size guide" hi="साइज़ गाइड" /></Link>
            <Link href="/enquiry"><LanguageText en="Your enquiry cart" hi="आपकी पूछताछ सूची" /></Link>
          </div>
          <div>
            <h3><LanguageText en="Call the shop" hi="दुकान को कॉल करें" /></h3>
            {shopPhoneNumbers.map((phone) => (
              <a key={phone} href={`tel:+91${phone}`}><Phone size={14} aria-hidden="true" /> {formatIndianPhone(phone)}</a>
            ))}
            <a href={siteConfig.location.googleMapsUrl} target="_blank" rel="noreferrer">
              <MapPin size={14} aria-hidden="true" /> <LanguageText en="Charkhi Dadri, Haryana" hi="चरखी दादरी, हरियाणा" />
            </a>
          </div>
        </div>


        <div className="ft-bottom">
          <span>© 2026 {siteConfig.name}</span>
          <span><LanguageText en={siteConfig.tagline} hi="होज़री और रेडीमेड गारमेंट्स का थोक व्यापार" /></span>
          <a href="#top"><LanguageText en="Back to top ↑" hi="ऊपर जाएं ↑" /></a>
        </div>
      </div>
    </footer>
  );
}

const css = `
.ft { position: relative; overflow: hidden; padding: 40px 0 20px; border-top: 1px solid rgba(231,196,135,.45); box-shadow: inset 0 24px 50px -30px rgba(231,196,135,.55); background: radial-gradient(ellipse at 80% 0, #521622, #1a090b 60%); color: #f9f2e8; }
.ft-cta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px; padding: 28px; border: 1px solid rgba(252,248,243,.14); border-radius: 24px; background: rgba(252,248,243,.06); }
.ft-cta h2 { max-width: 520px; margin: 0; font: 400 clamp(28px, 3.4vw, 44px)/1.1 Georgia, serif; }
.ft-cta > div { display: flex; flex-wrap: wrap; gap: 12px; }
.ft-button { display: inline-flex; min-height: 48px; align-items: center; gap: 8px; padding: 0 22px; border: 1px solid var(--ui-fresh); border-radius: 999px; background: var(--ui-fresh); color: var(--ui-deep); font-size: 14px; font-weight: 700; }
.ft-button--line { background: transparent; color: #f9f2e8; }
.ft-grid { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1.1fr; gap: 32px; margin: 36px 0 28px; }
.ft-grid > * { display: flex; flex-direction: column; align-items: flex-start; }
.ft h3 { margin: 0 0 16px; color: #d3b17a; font: 400 18px Georgia, serif; }
.ft-grid a:not(.ft-brand) { display: inline-flex; align-items: center; gap: 8px; padding: 7px 0; color: #d1cbc7; font-size: 14px; transition: color .2s, transform .2s; }
.ft-grid a:not(.ft-brand):hover { color: var(--ui-fresh); transform: translateX(4px); }
.ft-brand { display: flex; align-items: center; gap: 14px; }
.ft-brand span { display: grid; width: 56px; height: 56px; flex: 0 0 56px; place-items: center; border: 1px solid var(--ui-fresh); border-radius: 14px; font-family: Georgia, serif; }
.ft-brand strong { font: 400 20px Georgia, serif; }
.ft p { max-width: 300px; color: #b6aea9; font-size: 13px; line-height: 1.8; }
.ft-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding-top: 20px; border-top: 1px solid rgba(252,248,243,.14); color: #b6aea9; font-size: 12px; }
.ft a:focus-visible { outline: 3px solid var(--ui-fresh); outline-offset: 4px; }
.ft-cta { box-shadow: 0 0 40px rgba(231,196,135,.14); border-color: rgba(231,197,139,.3); }
.ft-button:hover { box-shadow: 0 0 24px rgba(231,197,139,.6); }
.ft-bottom a { color: #e7c58b; }
@media (max-width: 900px) { .ft-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 520px) {
  .ft { padding-top: 24px; }
  .ft-cta { gap: 14px; padding: 18px; }
  .ft-cta h2 { font-size: 22px; }
  .ft-button { min-height: 42px; padding: 0 16px; font-size: 13px; }
  .ft-grid { grid-template-columns: 1fr 1fr; gap: 20px 16px; margin: 24px 0 18px; }
  .ft-grid > :first-child, .ft-grid > :last-child { grid-column: 1 / -1; }
  .ft-grid > :first-child p { display: none; }
  .ft-grid > :last-child { flex-direction: row; flex-wrap: wrap; column-gap: 18px; }
  .ft-grid > :last-child h3 { width: 100%; }
  .ft h3 { margin-bottom: 6px; font-size: 16px; }
  .ft-grid a:not(.ft-brand) { padding: 6px 0; font-size: 13px; }
  .ft-brand span { width: 44px; height: 44px; flex-basis: 44px; }
  .ft-brand strong { font-size: 17px; }
}
`;