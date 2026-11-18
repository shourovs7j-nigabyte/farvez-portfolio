const zenexCloud = "https://zenexcloud.com";
const betopia = "https://www.betopialimited.com";
const betopiaMedia = "https://s3.zenex.cloud/nasir-uddin/betopia_limited/products";

export const cloudServices = [
  {
    title: "Web & WordPress Hosting",
    description: "Hosting for websites and WordPress projects.",
    url: `${zenexCloud}/hosting`,
    image: `${zenexCloud}/image-34.webp`,
  },
  {
    title: "Virtual Private Servers",
    description: "Linux and Windows virtual servers for apps and workloads.",
    url: `${zenexCloud}/vps`,
    image: `${zenexCloud}/image-38.webp`,
  },
  {
    title: "S3 Object Storage",
    description: "S3-compatible storage for files, media, and backups.",
    url: `${zenexCloud}/s3-bucket`,
    image: `${zenexCloud}/frame-2085663933.webp`,
  },
  {
    title: "Domains & Business Email",
    description: "Find a domain and set up email at your own address.",
    url: `${zenexCloud}/business-email`,
    image: `${zenexCloud}/ctaimg.webp`,
  },
];

export const betopiaProducts = [
  { name: "Business Brain", slug: "business-brain", logo: `${betopia}/product-logos/bb-icon.png`, accent: "#45bff0" },
  { name: "Beto", slug: "beto-betopia-s-private-ai", logo: `${betopia}/product-logos/beto-fav.svg`, accent: "#aa91fd" },
  { name: "Joya", slug: "joya-intelligent-ai-receptionist", logo: `${betopia}/product-logos/joya-icon.png`, accent: "#f597c8" },
  { name: "QSor", slug: "qsor-cloud", logo: `${betopia}/product-logos/bc-fav.svg`, accent: "#79a8ff" },
  { name: "Mail Campaign", slug: "mail-campaign", logo: `${betopiaMedia}/mail-campaign-logo.png`, accent: "#73baff" },
  { name: "CareOS", slug: "betopia-careos", logo: `${betopiaMedia}/betopia-careos-logo.avif`, accent: "#65d7bb" },
  { name: "EduOS", slug: "betopia-eduos", logo: `${betopiaMedia}/betopia-eduos-logo.png`, accent: "#a7a1fa" },
  { name: "SMart IVR", slug: "smart-ivr", logo: `${betopiaMedia}/smart-ivr-logo.avif`, accent: "#80d0ea" },
  { name: "Smart Class", slug: "betopia-smart-class", logo: `${betopiaMedia}/betopia-smart-class-logo.png`, accent: "#83cbd0" },
  { name: "AI Chatbot", slug: "ai-chatbot", logo: `${betopiaMedia}/ai-chatbot-logo.avif`, accent: "#8ecdf1" },
].map((product) => ({ ...product, url: `${betopia}/products/${product.slug}` }));
