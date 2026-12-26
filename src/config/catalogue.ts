export const catalogueCategories: Array<{
  number: string;
  title: string;
  titleHi: string;
  note: string;
  noteHi: string;
  detail: string;
  detailHi: string;
  group: string;
  style: string;
  image: string;
  imageAlt: string;
  photographer: string;
}> = [
  {
    number: "01",
    title: "Fabrics & textiles",
    titleHi: "कपड़े और टेक्सटाइल",
    note: "Materials for your range",
    noteHi: "आपकी रेंज के लिए सामग्री",
    detail: "Compare fabric colours, textures, and materials for the ranges you are sourcing.",
    detailHi: "अपनी रेंज के लिए कपड़ों के रंग, बनावट और सामग्री देखें।",
    group: "fabrics",
    style: "fabric",
    image: "/images/catalogue/fabrics-and-textiles.jpg",
    imageAlt: "Colorful fabric rolls stacked in a textile shop",
    photographer: "Magda Ehlers",
  },
  {
    number: "02",
    title: "Men's apparel",
    titleHi: "पुरुषों के कपड़े",
    note: "Everyday to occasion",
    noteHi: "रोज़मर्रा से खास मौकों तक",
    detail: "Share the menswear styles and quantities you would like to discuss.",
    detailHi: "पुरुषों के कपड़ों की पसंद और मात्रा पर चर्चा करें।",
    group: "apparel",
    style: "mens",
    image: "/images/catalogue/mens-apparel.jpg",
    imageAlt: "Men's shirts and clothing displayed on retail racks",
    photographer: "Daniel Maurício Bertoli",
  },
  {
    number: "03",
    title: "Women's apparel",
    titleHi: "महिलाओं के कपड़े",
    note: "A range of silhouettes",
    noteHi: "अलग-अलग स्टाइल",
    detail: "Tell us which women's apparel directions suit your customer base.",
    detailHi: "बताएं कि आपके ग्राहकों के लिए महिलाओं के कौन से स्टाइल सही हैं।",
    group: "apparel",
    style: "womens",
    image: "/images/catalogue/womens-apparel.jpg",
    imageAlt: "Colorful women's dresses hanging in a boutique",
    photographer: "Mariya Eskina",
  },
  {
    number: "04",
    title: "Kids' apparel",
    titleHi: "बच्चों के कपड़े",
    note: "Growing wardrobes",
    noteHi: "बच्चों की बढ़ती ज़रूरतें",
    detail: "Add the children's clothing types and quantities you want to explore.",
    detailHi: "बच्चों के कपड़ों के प्रकार और अनुमानित मात्रा लिखें।",
    group: "apparel",
    style: "kids",
    image: "/images/catalogue/kids-apparel.jpg",
    imageAlt: "Children's clothing hanging on a wooden rack",
    photographer: "Ruxanda Scutelnic",
  },
  {
    number: "05",
    title: "Hosiery",
    titleHi: "होज़री",
    note: "Everyday essentials",
    noteHi: "रोज़मर्रा की ज़रूरतें",
    detail: "Share the hosiery styles and quantities you want to check with the shop.",
    detailHi: "होज़री के स्टाइल और मात्रा बताएं जिनके बारे में दुकान से पूछना है।",
    group: "hosiery",
    style: "hosiery",
    image: "/images/catalogue/hosiery.jpg",
    imageAlt: "A colorful retail display of socks",
    photographer: "Julio Lopez",
  },
  {
    number: "06",
    title: "Ethnic & casual wear",
    titleHi: "एथनिक और कैज़ुअल वियर",
    note: "More apparel directions",
    noteHi: "और कपड़ों के स्टाइल",
    detail: "Describe the traditional or casual styles you want to source.",
    detailHi: "जिन पारंपरिक या कैज़ुअल स्टाइल की तलाश है, उनका विवरण दें।",
    group: "apparel",
    style: "ethnic",
    image: "/images/catalogue/ethnic-casual-wear.jpg",
    imageAlt: "A woman wearing a richly colored traditional Indian outfit",
    photographer: "Gajiwala Saree",
  },
] ;

export const shopPhoneNumbers = ["9416319604", "9416753680", "9991921717"] as const;

export function formatIndianPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : phone;
}
