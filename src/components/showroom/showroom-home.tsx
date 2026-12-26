"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Layers3, MessageCircle, Scissors, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";
import { catalogueCategories } from "@/config/catalogue";
import { LanguageText, useLanguage } from "@/components/language-provider";
import type { CharacterAnimationName } from "./showroom-scene";

const LazyShowroomScene = dynamic(
  () => import("./showroom-scene").then((module) => module.ShowroomScene),
  {
    ssr: false,
    loading: () => <div className="vh-stage__fallback" aria-hidden="true" />,
  },
);

const chapters = [
  {
    step: "01",
    span: 0.09,
    stage: "DAWN · A NEW DAY AT THE SHOWROOM",
    eyebrow: "Chapter 01 · Dawn",
    title: <>A new day<br />for your<br /><em>next range.</em></>,
    copy: "Step up to Verma Readymade Garments and discover hosiery, clothing, and wholesale categories for your business.",
    action: "Enter the showroom",
    href: "#showroom-entry",
  },
  {
    step: "02",
    span: 0.11,
    stage: "SHUTTER · WELCOME INSIDE",
    eyebrow: "Chapter 02 · Shutter",
    title: <>Come in.<br />Take a look<br />around <em>with us.</em></>,
    copy: "The doors open onto a wholesale showroom made for exploring colour, fabric, and clothing in one place.",
    action: "See the collections",
    href: "/collections",
  },
  {
    step: "03",
    span: 0.19,
    stage: "COUNTER · THE HEART OF THE RANGE",
    eyebrow: "Chapter 03 · Counter",
    title: <>Begin with<br />the details<br />that <em>matter.</em></>,
    copy: "Take a closer look at fabric finishes, colour choices, and the everyday pieces behind a thoughtful assortment.",
    action: "Explore the range",
    href: "/collections",
  },
  {
    step: "04",
    span: 0.13,
    stage: "FABRICS · COLOUR AND TEXTURE",
    eyebrow: "Chapter 04 · Fabrics",
    title: <>Colour to<br />come back<br />to <em>again.</em></>,
    copy: "Compare warm neutrals, deep tones, and fresh colour stories as you shape a range for your customers.",
    action: "Browse textile categories",
    href: "/collections",
  },
  {
    step: "05",
    span: 0.11,
    stage: "COLLECTIONS · PIECES FOR EVERYDAY",
    eyebrow: "Chapter 05 · Collections",
    title: <>A wardrobe<br />of <em>possibilities.</em></>,
    copy: "Move from materials to apparel, and find styles that make sense for the people who shop with you.",
    action: "See apparel categories",
    href: "/collections",
  },
  {
    step: "06",
    span: 0.16,
    stage: "SHORTLIST · READY FOR YOUR NEXT ORDER",
    eyebrow: "Chapter 06 · Gifting",
    title: <>Bring your<br />next selection<br /><em>together.</em></>,
    copy: "Explore what you need, gather your questions, and let us help you build a wholesale enquiry around your plans.",
    action: "Start a buying list",
    href: "/enquiry",
  },
  {
    step: "07",
    span: 0.10,
    stage: "BILL · A CLEAR WHOLESALE ENQUIRY",
    eyebrow: "Chapter 07 · Bill",
    title: <>Your list.<br />Your quantities.<br /><em>Your terms.</em></>,
    copy: "Share the categories and quantities you have in mind. We will follow up with the information you need to decide.",
    action: "Make an enquiry",
    href: "/enquiry",
  },
  {
    step: "08",
    span: 0.11,
    stage: "VISIT · LET'S TALK BUSINESS",
    eyebrow: "Chapter 08 · Visit",
    title: <>Your next<br />wholesale story<br /><em>starts here.</em></>,
    copy: "Tell us what you are looking for, and let’s talk about a range that fits your business.",
    action: "Get in touch",
    href: "/contact",
  },
];

function characterAnimationAt(progress: number): CharacterAnimationName {
  if (progress < 0.09) return "start-walking";
  if (progress < 0.2) return "opening";
  if (progress < 0.39) return "walking";
  if (progress < 0.52) return "left-turn";
  if (progress < 0.63) return "right-turn";
  if (progress < 0.72) return "walking-left-turn";
  if (progress < 0.79) return "cheering";
  if (progress < 0.83) return "walking-turn-180";
  return "walking";
}

const hindiChapters = [
  {
    stage: "भोर · शोरूम में नया दिन",
    eyebrow: "अध्याय 01 · सुबह",
    title: <>आपकी अगली<br />रेंज के लिए<br /><em>नया दिन।</em></>,
    copy: "Verma Readymade Garments पर अपने व्यवसाय के लिए होज़री, कपड़े और थोक श्रेणियाँ देखें।",
    action: "शोरूम में आएं",
  },
  {
    stage: "शटर · अंदर आपका स्वागत है",
    eyebrow: "अध्याय 02 · शटर",
    title: <>आइए।<br />रेंज को<br /><em>देखें।</em></>,
    copy: "थोक शोरूम में रंग, कपड़े और परिधान एक ही जगह देखें।",
    action: "कलेक्शन देखें",
  },
  {
    stage: "काउंटर · रेंज का केंद्र",
    eyebrow: "अध्याय 03 · काउंटर",
    title: <>उन बातों से<br />शुरू करें जो<br /><em>ज़रूरी हैं।</em></>,
    copy: "कपड़ों की बनावट, रंग और रोज़मर्रा के स्टाइल करीब से देखें।",
    action: "रेंज देखें",
  },
  {
    stage: "कपड़े · रंग और बनावट",
    eyebrow: "अध्याय 04 · कपड़े",
    title: <>ऐसे रंग<br />जो ग्राहक<br /><em>फिर चुनें।</em></>,
    copy: "अपने ग्राहकों के लिए गर्म न्यूट्रल, गहरे रंग और नई रंगतें देखें।",
    action: "टेक्सटाइल श्रेणियाँ देखें",
  },
  {
    stage: "कलेक्शन · रोज़मर्रा के परिधान",
    eyebrow: "अध्याय 05 · कलेक्शन",
    title: <>हर दिन के लिए<br /><em>कई पसंद।</em></>,
    copy: "कपड़ों से परिधानों तक जाएं और अपने ग्राहकों के लिए सही स्टाइल चुनें।",
    action: "परिधान श्रेणियाँ देखें",
  },
  {
    stage: "सूची · अगले ऑर्डर की तैयारी",
    eyebrow: "अध्याय 06 · चयन",
    title: <>अपना अगला<br />चयन साथ<br /><em>बनाएं।</em></>,
    copy: "अपनी ज़रूरतें देखें और थोक पूछताछ के लिए सवाल तैयार करें।",
    action: "खरीद सूची शुरू करें",
  },
  {
    stage: "बिल · साफ़ थोक पूछताछ",
    eyebrow: "अध्याय 07 · पूछताछ",
    title: <>आपकी सूची।<br />आपकी मात्रा।<br /><em>आपकी शर्तें।</em></>,
    copy: "श्रेणियाँ और अनुमानित मात्रा भेजें। हम ज़रूरी जानकारी के साथ जवाब देंगे।",
    action: "पूछताछ करें",
  },
  {
    stage: "मुलाकात · व्यापार पर बात करें",
    eyebrow: "अध्याय 08 · मुलाकात",
    title: <>आपकी अगली<br />थोक कहानी<br /><em>यहाँ से।</em></>,
    copy: "अपनी ज़रूरत बताएं और अपने व्यवसाय के लिए सही रेंज पर बात करें।",
    action: "संपर्क करें",
  },
];

const catalogueTotal = catalogueCategories.length;
const rangeOverview = [
  {
    count: catalogueTotal,
    label: "Catalogue categories",
    labelHi: "कैटलॉग श्रेणियाँ",
    detail: "Across the range shown here",
    detailHi: "यहाँ दिखाई गई पूरी रेंज",
  },
  {
    count: catalogueCategories.filter((category) => category.group === "apparel").length,
    label: "Apparel categories",
    labelHi: "परिधान श्रेणियाँ",
    detail: "Men, women, kids, ethnic and casual",
    detailHi: "पुरुष, महिला, बच्चे, एथनिक और कैज़ुअल",
  },
  {
    count: catalogueCategories.filter((category) => category.group === "fabrics").length,
    label: "Fabric category",
    labelHi: "कपड़ा श्रेणी",
    detail: "Fabrics and textiles",
    detailHi: "कपड़े और टेक्सटाइल",
  },
  {
    count: catalogueCategories.filter((category) => category.group === "hosiery").length,
    label: "Hosiery category",
    labelHi: "होज़री श्रेणी",
    detail: "Everyday essentials",
    detailHi: "रोज़मर्रा की ज़रूरतें",
  },
];

const catalogueMix = [
  {
    count: catalogueCategories.filter((category) => category.group === "apparel").length,
    label: "Apparel",
    labelHi: "परिधान",
  },
  {
    count: catalogueCategories.filter((category) => category.group === "fabrics").length,
    label: "Fabrics & textiles",
    labelHi: "कपड़े और टेक्सटाइल",
  },
  {
    count: catalogueCategories.filter((category) => category.group === "hosiery").length,
    label: "Hosiery",
    labelHi: "होज़री",
  },
];

export function ShowroomHome() {
  const { language } = useLanguage();
  const journeyRef = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const journeyCopyRef = useRef<HTMLDivElement>(null);
  const chapterTrackRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeAnimation, setActiveAnimation] = useState<CharacterAnimationName>("start-walking");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const element = journeyRef.current;
    if (!element) return;

    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: element,
      start: () => `top top+=${window.innerWidth <= 760 ? 72 : 82}`,
      end: () => `+=${chapterTrackRef.current?.scrollHeight ?? window.innerHeight * 8}`,
      onUpdate: (self) => {
        const value = self.progress;
        progress.current = value;
        const nextAnimation = characterAnimationAt(value);
        setActiveAnimation((current) => current === nextAnimation ? current : nextAnimation);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(" + value + ")";
        }
        const chapter = chapters.findIndex((item, index) => {
          const start = chapters.slice(0, index).reduce((sum, current) => sum + current.span, 0);
          return value < start + item.span || index === chapters.length - 1;
        });
        const start = chapters.slice(0, chapter).reduce((sum, current) => sum + current.span, 0);
        const local = Math.max(0, Math.min(1, (value - start) / chapters[chapter].span));
        const fadeIn = chapter === 0 ? 1 : Math.min(1, local / 0.12);
        const fadeOut = chapter === chapters.length - 1
          ? 1
          : 1 - Math.min(1, Math.max(0, (local - 0.62) / 0.11));
        if (journeyCopyRef.current) {
          journeyCopyRef.current.style.opacity = String(Math.min(fadeIn, fadeOut));
        }
        setActiveChapter((current) => current === chapter ? current : chapter);
      },
    });

    return () => trigger.kill();
  }, []);

  const active = chapters[activeChapter];
  const activeHindi = hindiChapters[activeChapter];

  return (
    <div className="vh-home">
      <section className="vh-journey" id="showroom" ref={journeyRef} aria-label="Verma Readymade Garments showroom story">
        <div className="vh-stage">
          <div className="vh-stage__canvas" aria-hidden="true">
            <LazyShowroomScene progress={progress} reducedMotion={reducedMotion} animation={activeAnimation} />
          </div>
          <div className="vh-stage__shade" />
          <div className="vh-stage__topline">
            <span><i /> {siteConfig.name} · <LanguageText en="DIGITAL SHOWROOM" hi="डिजिटल शोरूम" /></span>
            <span className="vh-stage__live"><b>{active.step}</b> / 08</span>
          </div>
          <div className="vh-stage__story" ref={journeyCopyRef}>
            <p className="vh-eyebrow"><span>{active.step}</span>{language === "hi" ? activeHindi.eyebrow : active.eyebrow}</p>
            {activeChapter === 0
              ? <h1>{language === "hi" ? activeHindi.title : active.title}</h1>
              : <h2>{language === "hi" ? activeHindi.title : active.title}</h2>}
            <p className="vh-chapter__copy">{language === "hi" ? activeHindi.copy : active.copy}</p>
            <Link
              className="vh-button"
              href={active.href}
              onClick={activeChapter === 0 ? (event) => {
                event.preventDefault();
                const target = document.getElementById("showroom-entry");
                if (!target) {
                  console.error("Showroom entry scroll target was not found.");
                  return;
                }
                target.scrollIntoView({
                  behavior: reducedMotion ? "auto" : "smooth",
                  block: "start",
                });
              } : undefined}
            >
              {language === "hi" ? activeHindi.action : active.action}
              {activeChapter === 0 ? <ArrowDown size={16} /> : <ArrowUpRight size={16} />}
            </Link>
            <p className="vh-chapter__index"><LanguageText en="SCROLL CHAPTER" hi="अध्याय देखें" /> <span>{active.step}</span> — 08</p>
          </div>
          <div className="vh-stage__caption">
            <span className="vh-stage__caption-kicker"><LanguageText en="NOW EXPLORING" hi="अभी देख रहे हैं" /></span>
            <strong>{language === "hi" ? activeHindi.stage : active.stage}</strong>
            <div className="vh-stage__progress"><span ref={progressBarRef} /></div>
            <span className="vh-stage__caption-foot"><LanguageText en="SCROLL TO MOVE THROUGH THE STORY" hi="आगे बढ़ने के लिए स्क्रॉल करें" /> <ArrowDown size={13} /></span>
          </div>
          <span className="vh-stage__side-note"><LanguageText en="FORM / FIBRE / EVERYDAY LIFE" hi="रूप / कपड़ा / रोज़मर्रा" /></span>
        </div>

        <div className="vh-journey__chapters" ref={chapterTrackRef} aria-hidden="true">
          {chapters.map((chapter) => (
            <div
              className="vh-chapter-spacer"
              id={chapter.step === "02" ? "showroom-entry" : undefined}
              key={chapter.step}
              style={{ height: `calc(${chapter.span * 800}svh - ${chapter.span * 656}px)` }}
            />
          ))}
        </div>
      </section>

      <section className="vh-categories" id="categories" aria-labelledby="vh-categories-title">
        <div className="vh-container">
          <div className="vh-section-head">
            <div>
              <p className="vh-eyebrow vh-eyebrow--dark"><span>01</span> <LanguageText en="Explore the range" hi="रेंज देखें" /></p>
              <h2 id="vh-categories-title"><LanguageText en="A little something" hi="हर कैटेगरी के लिए" /><br /><LanguageText en="for every" hi="कुछ खास" />{" "}<em><LanguageText en="aisle." hi="उपलब्ध।" /></em></h2>
            </div>
            <p className="vh-section-head__aside">
              <LanguageText en="Start with the categories that make sense for your business. Product details can be added as the catalogue is confirmed." hi="अपने व्यवसाय के लिए सही श्रेणी चुनें। उत्पाद विवरण की पुष्टि होने पर कैटलॉग में जोड़े जाएंगे।" />
            </p>
          </div>

          <div className="vh-category-grid">
            {catalogueCategories.map((category) => (
              <Link className="vh-category" href="/collections" key={category.number}>
                <div className={"vh-category__art vh-category__art--" + category.style} aria-hidden="true">
                  <Image className="vh-category__photo" src={category.image} alt="" fill sizes="(max-width: 430px) 100vw, (max-width: 760px) 50vw, 33vw" loading={category.number === "01" ? "eager" : "lazy"} />
                  <span className="vh-category__art-label">S&amp;M / {category.number}</span>
                  <span className="vh-category__photo-credit">Pexels · {category.photographer}</span>
                </div>
                <div className="vh-category__caption">
                  <div>
                    <span>{category.number} / {language === "hi" ? category.noteHi : category.note}</span>
                    <h3>{language === "hi" ? category.titleHi : category.title}</h3>
                  </div>
                  <ArrowUpRight size={19} strokeWidth={1.4} />
                </div>
              </Link>
            ))}
          </div>
          <p className="vh-disclaimer">
            <LanguageText en="Stock photos are illustrative; actual styles and availability may vary. Photos are shared under the" hi="स्टॉक तस्वीरें उदाहरण के लिए हैं; असली स्टाइल और उपलब्धता बदल सकती है। तस्वीरों का लाइसेंस:" />{" "}
            <a href="https://www.pexels.com/license/" target="_blank" rel="noreferrer"><LanguageText en="Pexels License" hi="Pexels लाइसेंस" /></a>.
          </p>
        </div>
      </section>

      <section className="vh-stats" aria-labelledby="vh-stats-title">
        <div className="vh-container">
          <div className="vh-stats__intro">
            <div>
              <p className="vh-eyebrow vh-eyebrow--dark"><span>02</span> <LanguageText en="Range analysis" hi="रेंज का विवरण" /></p>
              <h2 id="vh-stats-title"><LanguageText en="The range, at" hi="रेंज का" /> <em><LanguageText en="a glance." hi="संक्षिप्त विवरण।" /></em></h2>
            </div>
            <p><LanguageText en="A breakdown of the categories currently shown in the catalogue. These figures describe the range structure, not sales or live stock." hi="कैटलॉग में दिखाई गई श्रेणियों का विवरण। ये आँकड़े रेंज की संरचना बताते हैं, बिक्री या लाइव स्टॉक नहीं।" /></p>
          </div>
          <div className="vh-stats__layout">
            <div className="vh-stats__cards">
              {rangeOverview.map((stat) => (
                <article key={stat.label}>
                  <strong>{stat.count.toString().padStart(2, "0")}</strong>
                  <h3><LanguageText en={stat.label} hi={stat.labelHi} /></h3>
                  <p><LanguageText en={stat.detail} hi={stat.detailHi} /></p>
                </article>
              ))}
            </div>
            <div className="vh-stats__mix">
              <div className="vh-stats__mix-head">
                <h3><LanguageText en="Category mix" hi="श्रेणी मिश्रण" /></h3>
                <span><LanguageText en="of 06 categories" hi="06 श्रेणियों में से" /></span>
              </div>
              {catalogueMix.map((item) => (
                <div className="vh-stats__mix-row" key={item.label}>
                  <div><span><LanguageText en={item.label} hi={item.labelHi} /></span><strong>{item.count.toString().padStart(2, "0")} / {catalogueTotal.toString().padStart(2, "0")}</strong></div>
                  <span className="vh-stats__bar"><span style={{ width: `${(item.count / catalogueTotal) * 100}%` }} /></span>
                </div>
              ))}
              <Link className="vh-stats__link" href="/collections"><LanguageText en="Explore every category" hi="सभी श्रेणियाँ देखें" /> <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="vh-wholesale" id="wholesale" aria-labelledby="vh-wholesale-title">
        <div className="vh-container">
          <div className="vh-wholesale__intro">
            <p className="vh-eyebrow"><span>03</span> <LanguageText en="Made for wholesale buyers" hi="थोक खरीदारों के लिए" /></p>
            <h2 id="vh-wholesale-title"><LanguageText en="A clear path from" hi="देखने से" /><br /><LanguageText en="browse to" hi="खरीद सूची तक" />{" "}<em><LanguageText en="buying list." hi="आसान रास्ता।" /></em></h2>
            <p><LanguageText en="Tell us what you are exploring and we can make the next conversation useful from the start." hi="बताएं कि आप क्या देख रहे हैं, ताकि अगली बातचीत उपयोगी हो।" /></p>
          </div>
          <div className="vh-wholesale__steps">
            <article>
              <span className="vh-wholesale__number">01</span>
              <Layers3 size={23} strokeWidth={1.4} />
              <h3><LanguageText en="Choose a direction" hi="श्रेणी चुनें" /></h3>
              <p><LanguageText en="Start with the category or collection you want to explore." hi="अपनी पसंद की श्रेणी या कलेक्शन से शुरुआत करें।" /></p>
            </article>
            <article>
              <span className="vh-wholesale__number">02</span>
              <Scissors size={23} strokeWidth={1.4} />
              <h3><LanguageText en="Share your requirements" hi="अपनी ज़रूरत बताएं" /></h3>
              <p><LanguageText en="Let us know the styles, quantities, or details you need to discuss." hi="स्टाइल, मात्रा और ज़रूरी विवरण बताएं।" /></p>
            </article>
            <article>
              <span className="vh-wholesale__number">03</span>
              <MessageCircle size={23} strokeWidth={1.4} />
              <h3><LanguageText en="Continue the conversation" hi="बातचीत आगे बढ़ाएं" /></h3>
              <p><LanguageText en="Prepare a WhatsApp enquiry and continue directly with the shop." hi="WhatsApp पर पूछताछ तैयार करें और दुकान से सीधे बात करें।" /></p>
            </article>
          </div>
        </div>
      </section>

      <section className="vh-final" aria-labelledby="vh-final-title">
        <div className="vh-container vh-final__inner">
          <div>
            <p className="vh-eyebrow"><span>04</span> <LanguageText en="Your next chapter" hi="आपकी अगली शुरुआत" /></p>
            <h2 id="vh-final-title"><LanguageText en="Good things start" hi="अच्छी शुरुआत" /><br /><LanguageText en="with a" hi="एक" />{" "}<em><LanguageText en="conversation." hi="बातचीत से।" /></em></h2>
          </div>
          <div className="vh-final__action">
            <p><LanguageText en="Tell us what you are sourcing for and which categories you want to explore." hi="बताएं कि आप क्या खरीदना चाहते हैं और कौन सी श्रेणियाँ देखना चाहते हैं।" /></p>
            <Link className="vh-button vh-button--light" href="/enquiry">
              <LanguageText en="Make a wholesale enquiry" hi="थोक पूछताछ करें" /> <ArrowRight size={16} />
            </Link>
            <span><Sparkles size={14} /> <LanguageText en="For retailers, resellers, and trade buyers" hi="खुदरा विक्रेताओं और थोक खरीदारों के लिए" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}