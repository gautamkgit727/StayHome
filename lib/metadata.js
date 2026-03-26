const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

function buildPropertyMetadata(property) {
  const title = `${property.title} in ${property.city}`;
  const description = `${property.description} ${property.bedrooms} bedrooms, ${property.bathrooms} bathrooms, ${property.area} sq ft.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/property/${property.slug}`,
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/property/${property.slug}`),
      type: "website",
      images: [
        {
          url: absoluteUrl(property.featuredImage),
          width: 1200,
          height: 630,
          alt: property.title,
        },
      ],
    },
  };
}

export { absoluteUrl, buildPropertyMetadata, siteUrl };
