import Link from "next/link";
import { formatListingPrice } from "@/lib/formatters";

export default function PropertyCard({ property }) {
  return (
    <div className="properties ftco-animate">
      <div className="img">
        <img src={property.featuredImage} className="img-fluid" alt={property.title} />
      </div>
      <div className="desc">
        <div
          className={`text ${property.purpose === "rent" ? "bg-secondary" : "bg-primary"} d-flex text-center align-items-center justify-content-center`}
        >
          <span>{property.purpose === "rent" ? "Rent" : "Sale"}</span>
        </div>
        <div className="d-flex pt-5">
          <div>
            <h3>
              <Link href={`/property/${property.slug}`}>{property.title}</Link>
            </h3>
          </div>
          <div className="pl-md-4">
            <h4 className="price">{formatListingPrice(property)}</h4>
          </div>
        </div>
        <p className="h-info">
          <span className="location">{property.city}</span>{' '}
          <span className="details">&mdash; {property.bedrooms}bds, {property.bathrooms}bath</span>
        </p>
      </div>
    </div>
  );
}
