export default function StructuredData() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Mmary Wild Expedition",
    description:
      "Trusted Tanzania-based tour company offering unforgettable safari experiences, Zanzibar holidays, cultural tours, and mountain trekking adventures.",
    url: "https://www.mmarywildexpedition.com",
    logo: "https://www.mmarywildexpedition.com/MMARY%20LOGO.png",
    image: "https://www.mmarywildexpedition.com/og-image.jpg",
    telephone: "+255750562208",
    email: "mmarywildexpedition@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mbezi Africana",
      addressLocality: "Dar es Salaam",
      addressCountry: "TZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.7924,
      longitude: 39.2083,
    },
    sameAs: [
      "https://instagram.com/mmarywildexpedition",
      "https://facebook.com/mmarywildexpedition",
    ],
    priceRange: "$$$",
    areaServed: {
      "@type": "Country",
      name: "Tanzania",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
    />
  )
}
