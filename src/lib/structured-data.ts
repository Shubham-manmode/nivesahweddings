import { FAQS, SERVICE_DETAILS, SITE_URL } from "./site-content";

const businessId = `${SITE_URL}/#business`;
const serviceArea = { "@type": "Country", name: "India" } as const;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: "Nivesah Weddings",
      alternateName: "Nivesah Weddings by iFilms Media",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/favicon-512.png`,
      image: `${SITE_URL}/og-image.jpg`,
      description:
        "Wedding photography, cinematic wedding films, pre-wedding shoots, luxury albums, and event coverage in Pune and across India.",
      telephone: "+91 84467 52571",
      email: "connect@nivesahweddings.in",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 18.610908,
        longitude: 73.8189019,
      },
      hasMap: "https://www.google.com/maps?q=18.610908,73.8189019",
      areaServed: serviceArea,
      parentOrganization: {
        "@type": "Organization",
        name: "iFilms Media Productions Pvt. Ltd.",
        url: "https://ifilmsmedia.in",
      },
      sameAs: [
        "https://www.instagram.com/nivesahweddings/",
        "https://www.facebook.com/nivesahweddings/",
        "https://www.youtube.com/@nivesahweddings3728",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Nivesah Weddings Services",
        itemListElement: SERVICE_DETAILS.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@id": `${SITE_URL}/#${service.id}` },
        })),
      },
    },
    ...SERVICE_DETAILS.map((service) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/#${service.id}`,
      url: `${SITE_URL}/#${service.id}`,
      name: service.title,
      serviceType: service.title,
      description: service.desc,
      provider: { "@id": businessId },
      areaServed: serviceArea,
    })),
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      url: `${SITE_URL}/#faq`,
      inLanguage: "en-IN",
      publisher: { "@id": businessId },
      mainEntity: FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};
