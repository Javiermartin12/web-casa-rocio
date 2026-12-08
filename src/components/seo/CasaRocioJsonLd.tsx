const SITE = "https://casarociodenerja.com";

const property = {
  "@type": "LodgingBusiness",
  "@id": SITE + "/#alojamiento",
  name: "Casa Rocío de Nerja",
  url: SITE,
  email: "info@casarociodenerja.com",
  identifier: "VUT/MA/03996",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C/ Sorolla 5",
    postalCode: "29780",
    addressLocality: "Nerja",
    addressRegion: "Málaga",
    addressCountry: "ES",
  },
  image: [
    SITE + "/images/home/salon.webp",
    SITE + "/images/home/piscina.webp",
    SITE + "/images/apartment/Terraza/Terraza.webp",
  ],
  containsPlace: {
    "@type": "Apartment",
    "@id": SITE + "/#apartamento",
    name: "Casa Rocío",
    numberOfBedrooms: 2,
    numberOfBathroomsTotal: 1,
    occupancy: {
      "@type": "QuantitativeValue",
      value: 4,
    },
    amenityFeature: [
      "Wi-Fi",
      "Air conditioning",
      "Heating",
      "Kitchen",
      "Private terrace",
      "Seasonal swimming pool",
      "Workspace",
      "Washing machine",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  },
};

export default function CasaRocioJsonLd({
  home = false,
}: {
  home?: boolean;
}) {
  const website = {
    "@type": "WebSite",
    "@id": SITE + "/#website",
    name: "Casa Rocío de Nerja",
    url: SITE,
    inLanguage: [
      "es", "en", "fr", "de",
      "it", "pt", "nl", "pl"
    ],
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": home ? [website, property] : [property],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
