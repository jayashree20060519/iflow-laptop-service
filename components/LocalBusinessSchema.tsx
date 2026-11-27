export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://iflowsystems.co.in/#organization",
        name: "iFLOW Systems",
        url: "https://iflowsystems.co.in",
        telephone: "+91 78240 00011",
        image: "https://iflowsystems.co.in/hero-bg.png",
        description:
          "iFLOW Systems provides professional laptop repair and service in Chennai, including screen replacement, battery replacement, motherboard repair, software support and laptop upgrades.",
        areaServed: {
          "@type": "City",
          name: "Chennai",
        },
        subOrganization: [
          { "@id": "https://iflowsystems.co.in/#omr" },
          { "@id": "https://iflowsystems.co.in/#ecr" },
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://iflowsystems.co.in/#omr",
        name: "iFLOW Systems OMR",
        url: "https://iflowsystems.co.in/omr",
        telephone: "+91 78240 00011",
        parentOrganization: {
          "@id": "https://iflowsystems.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "3/828, Pillayar Kovil St, Mettukuppam, OMR, Thoraipakkam",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          postalCode: "600097",
          addressCountry: "IN",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "11:00",
            closes: "17:00",
          },
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://iflowsystems.co.in/#ecr",
        name: "iFLOW Systems ECR",
        url: "https://iflowsystems.co.in/ecr",
        telephone: "+91 78240 00011",
        parentOrganization: {
          "@id": "https://iflowsystems.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "No.106, New 6th East Street, Vaithiyalingam Salai, Ganesh Nagar, Neelankarai",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          postalCode: "600115",
          addressCountry: "IN",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "11:00",
            closes: "17:00",
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}
