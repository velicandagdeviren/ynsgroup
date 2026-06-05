import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/components/HomePage";

const TITLE = "İstanbul Böcek İlaçlama | YNS Group - 7/24 Profesyonel Haşere Kontrolü";
const DESCRIPTION =
  "İstanbul'un güvenilir böcek ilaçlama uzmanı YNS Group. Hamamböceği, fare, tahtakurusu, karınca ilaçlama. 7/24 acil servis, garantili hizmet, 5.0 Google puanı. Ücretsiz keşif: 0542 429 46 34";

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "PestControlService",
  name: "YNS Group Böcek İlaçlama",
  image: "/og-image.jpg",
  telephone: "+90 542 429 46 34",
  priceRange: "₺₺",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Siyavuşpaşa Mahallesi, Gülhatmi Sokak No:5",
    addressLocality: "Bahçelievler",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  areaServed: "İstanbul",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "228",
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "İlaçlama ne kadar sürer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standart bir daire uygulaması 30-60 dakika arasında tamamlanır. Uygulama sonrası 2-4 saat havalandırma önerilir.",
      },
    },
    {
      "@type": "Question",
      name: "Evcil hayvanlar için güvenli mi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kullandığımız ürünler Sağlık Bakanlığı onaylıdır ve insan ile evcil hayvan sağlığına zarar vermez.",
      },
    },
    {
      "@type": "Question",
      name: "Garantili hizmet veriyor musunuz?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tüm uygulamalarımız yazılı garanti kapsamındadır. Garanti süresince ücretsiz tekrar uygulama yapılır.",
      },
    },
    {
      "@type": "Question",
      name: "Hangi bölgelere hizmet veriyorsunuz?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "İstanbul'un tüm Avrupa ve Anadolu yakası ilçelerine 7/24 hizmet vermekteyiz.",
      },
    },
    {
      "@type": "Question",
      name: "Fiyatlar nasıl belirleniyor?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fiyatlandırma; alan büyüklüğü, haşere türü ve uygulama yöntemine göre belirlenir. Ücretsiz keşif sonrası net fiyat verilir.",
      },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "istanbul böcek ilaçlama, bahçelievler böcek ilaçlama, hamamböceği ilaçlama istanbul, fare ilaçlama istanbul, profesyonel haşere kontrolü, tahtakurusu ilaçlama, apartman ilaçlama",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "tr_TR" },
      { property: "og:site_name", content: "YNS Group Böcek İlaçlama" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "theme-color", content: "#0b2a4a" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(LOCAL_BUSINESS_SCHEMA) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_SCHEMA) },
    ],
  }),
  component: HomePage,
});
