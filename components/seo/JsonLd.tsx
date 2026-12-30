import { contact } from "@/data/contact";
import { services } from "@/data/services";

const siteUrl = "https://hesukalogistics.com";

export function JsonLd() {
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${siteUrl}/#webpage`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": organizationId,
        name: "PT Helau Sukses Abadi",
        alternateName: "HSA Logistics",
        url: siteUrl,
        image: `${siteUrl}/images/logo.png`,
        logo: `${siteUrl}/images/logo.png`,
        description:
          "PT Helau Sukses Abadi (HSA Logistics) provides freight forwarding, PPJK customs clearance, warehousing, distribution, and industrial logistics solutions in Indonesia.",
        email: contact.email,
        telephone: contact.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Ruko Hollywood 2 A5A, Jalan Arifin C Noor A5/A No.18, Jababeka, Mekar Mukti, Cikarang Utara",
          addressLocality: "Bekasi",
          addressRegion: "Jawa Barat",
          postalCode: "17534",
          addressCountry: "ID",
        },
        areaServed: {
          "@type": "Country",
          name: "Indonesia",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: contact.phone,
            email: contact.email,
            contactType: "customer service",
            areaServed: "ID",
            availableLanguage: ["en", "id"],
          },
        ],
        hasMap: contact.mapLink,
        knowsAbout: [
          "Freight forwarding",
          "Customs clearance",
          "PPJK",
          "Warehousing",
          "Distribution",
          "Import-export licensing",
          "Industrial logistics",
        ],
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            areaServed: {
              "@type": "Country",
              name: "Indonesia",
            },
            provider: {
              "@id": organizationId,
            },
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: "HSA Logistics",
        alternateName: "PT Helau Sukses Abadi",
        publisher: {
          "@id": organizationId,
        },
        inLanguage: ["en", "id"],
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: siteUrl,
        name: "PT Helau Sukses Abadi | HSA Logistics - Freight Forwarding Indonesia",
        description:
          "PT Helau Sukses Abadi provides freight forwarding, PPJK customs clearance, warehousing, distribution, and industrial logistics solutions in Indonesia.",
        isPartOf: {
          "@id": websiteId,
        },
        about: {
          "@id": organizationId,
        },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
