import { shopPhoneNumbers } from "./catalogue";

export const siteConfig = {
  name: "Verma Readymade Garments",
  shortName: "Verma Readymade Garments",
  tagline: "Hosiery and ready-made garments wholesale",
  description:
    "Explore hosiery, garments, and wholesale categories from Verma Readymade Garments.",
  contact: {
    email: "",
    phone: shopPhoneNumbers[0],
    phoneNumbers: shopPhoneNumbers,
    whatsappNumber: "919416753680",
  },
  location: {
    googleMapsUrl: "https://maps.app.goo.gl/Yy63HJkqaMZTk5Lc8",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Verma%20Readymade%20Garments%2C%20Charkhi%20Dadri%2C%20Haryana&z=14&output=embed&hl=en",
  },
  address: "",
  social: {
    instagram: "",
    linkedin: "",
  },
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  // { label: "Lookbook", href: "/lookbook" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
