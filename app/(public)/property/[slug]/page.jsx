import Link from "next/link";
import { notFound } from "next/navigation";
import PublicShell from "@/components/public/PublicShell";
import InquiryForm from "@/components/public/InquiryForm";
import PropertyCard from "@/components/public/PropertyCard";
import { formatListingPrice } from "@/lib/formatters";
import { buildPropertyMetadata } from "@/lib/metadata";
import { getApprovedProperties, getPublicPropertyBySlug, getRelatedProperties } from "@/lib/site-data";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const property = await getPublicPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Property Not Found",
    };
  }

  return buildPropertyMetadata(property);
}

export async function generateStaticParams() {
  const properties = await getApprovedProperties();
  return properties.map((property) => ({ slug: property.slug }));
}

export default async function PropertyDetailPage({ params, searchParams }) {
  const { slug } = await params;
  const query = await searchParams;
  const property = await getPublicPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const relatedProperties = await getRelatedProperties(slug, 3);

  return (
    <PublicShell>
      <section className="hero-wrap hero-wrap-2" style={{ backgroundImage: `url('${property.featuredImage}')` }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row no-gutters slider-text align-items-end justify-content-start">
            <div className="col-md-9 ftco-animate pb-5">
              <p className="breadcrumbs">
                <span className="mr-2"><Link href="/">Home</Link></span>
                <span className="mr-2"><Link href="/listings">Listings</Link></span>
                <span>{property.title}</span>
              </p>
              <h1 className="mb-3 bread">{property.title}</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          {query?.submitted ? <div className="alert alert-success">Your inquiry has been captured for follow-up.</div> : null}
          <div className="row">
            <div className="col-lg-8">
              <img src={property.featuredImage} className="img-fluid rounded mb-4" alt={property.title} />
              <div className="row mb-4">
                {property.gallery?.map((image) => (
                  <div key={image} className="col-md-4 mb-3">
                    <img src={image} className="img-fluid rounded" alt={property.title} />
                  </div>
                ))}
              </div>

              <div className="bg-light p-4 rounded mb-4">
                <div className="d-flex justify-content-between align-items-start flex-wrap">
                  <div>
                    <span className={`badge ${property.purpose === "rent" ? "badge-secondary" : "badge-primary"} mb-3`}>
                      {property.purpose === "rent" ? "Rent" : "Sale"}
                    </span>
                    <h2>{property.title}</h2>
                    <p className="mb-0">{property.address}</p>
                  </div>
                  <h3 className="text-primary">{formatListingPrice(property)}</h3>
                </div>
              </div>

              <div className="row mb-4">
                <div className="col-md-4 mb-3"><div className="bg-light rounded p-3"><strong>Type</strong><br />{property.propertyType}</div></div>
                <div className="col-md-4 mb-3"><div className="bg-light rounded p-3"><strong>Bedrooms</strong><br />{property.bedrooms}</div></div>
                <div className="col-md-4 mb-3"><div className="bg-light rounded p-3"><strong>Bathrooms</strong><br />{property.bathrooms}</div></div>
                <div className="col-md-4 mb-3"><div className="bg-light rounded p-3"><strong>Area</strong><br />{property.area} sq ft</div></div>
                <div className="col-md-4 mb-3"><div className="bg-light rounded p-3"><strong>City</strong><br />{property.city}</div></div>
                <div className="col-md-4 mb-3"><div className="bg-light rounded p-3"><strong>Status</strong><br />Publicly Approved</div></div>
              </div>

              <div className="mb-5">
                <h3 className="mb-3">Description</h3>
                <p>{property.longDescription}</p>
              </div>

              <div className="mb-5">
                <h3 className="mb-3">Amenities</h3>
                <div className="row">
                  {property.amenities?.map((amenity) => (
                    <div key={amenity} className="col-md-6 mb-2">
                      <div className="bg-light rounded px-3 py-2">{amenity}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-light p-4 rounded mb-5">
                <h3 className="mb-3">Agent / Vendor Details</h3>
                <p className="mb-1"><strong>Name:</strong> {property.vendor?.name}</p>
                <p className="mb-1"><strong>Company:</strong> {property.vendor?.company}</p>
                <p className="mb-1"><strong>Phone:</strong> {property.contactPhone}</p>
                <p className="mb-0"><strong>Email:</strong> {property.contactEmail}</p>
              </div>

              <div>
                <h3 className="mb-4">Related Properties</h3>
                <div className="row">
                  {relatedProperties.map((item) => (
                    <div key={item.id} className="col-md-6 mb-4 d-flex">
                      <PropertyCard property={item} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="bg-white shadow-sm rounded p-3 mb-4">
                <h3 className="mb-3">Send Inquiry</h3>
                <InquiryForm property={property} redirectTo={`/property/${property.slug}?submitted=1`} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
