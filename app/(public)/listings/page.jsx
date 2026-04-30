import Link from "next/link";
import PublicShell from "@/components/public/PublicShell";
import PropertyCard from "@/components/public/PropertyCard";
import { filterPublicProperties, getCities, getPropertyTypes, priceRanges } from "@/lib/site-data";

export const metadata = {
  title: "Property Listings",
  description: "Browse approved properties for sale and rent on Stayhome.",
};

export default async function ListingsPage({ searchParams }) {
  const params = await searchParams;
  const [result, cities, propertyTypes] = await Promise.all([
    filterPublicProperties(params),
    getCities(),
    getPropertyTypes(),
  ]);

  const queryForPage = (page) => {
    const next = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
      if (value) {
        next.set(key, value);
      }
    });
    next.set("page", page);
    return `/listings?${next.toString()}`;
  };

  return (
    <PublicShell>
      <section className="hero-wrap hero-wrap-2" style={{ backgroundImage: "url('/images/bg_2-2.jpg')" }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row no-gutters slider-text align-items-end justify-content-start">
            <div className="col-md-9 ftco-animate pb-5">
              <p className="breadcrumbs">
                <span className="mr-2"><Link href="/">Home</Link></span>
                <span>Listings</span>
              </p>
              <h1 className="mb-3 bread">Approved Properties</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light">
        <div className="container">
          <form className="bg-white p-4 shadow-sm rounded mb-5" method="GET">
            <div className="row">
              <div className="col-md-3">
                <div className="form-group">
                  <label>Search</label>
                  <input type="text" name="search" className="form-control" defaultValue={params?.search || ""} />
                </div>
              </div>
              <div className="col-md-2">
                <div className="form-group">
                  <label>Buy / Rent</label>
                  <select name="purpose" className="form-control" defaultValue={params?.purpose || ""}>
                    <option value="">Any</option>
                    <option value="sale">Buy</option>
                    <option value="rent">Rent</option>
                  </select>
                </div>
              </div>
              <div className="col-md-2">
                <div className="form-group">
                  <label>City</label>
                  <select name="city" className="form-control" defaultValue={params?.city || ""}>
                    <option value="">All Cities</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-2">
                <div className="form-group">
                  <label>Type</label>
                  <select name="propertyType" className="form-control" defaultValue={params?.propertyType || ""}>
                    <option value="">Any Type</option>
                    {propertyTypes.map((propertyType) => (
                      <option key={propertyType} value={propertyType}>{propertyType}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-1">
                <div className="form-group">
                  <label>Bedrooms</label>
                  <select name="bedrooms" className="form-control" defaultValue={params?.bedrooms || ""}>
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                </div>
              </div>
              <div className="col-md-2">
                <div className="form-group">
                  <label>Price Range</label>
                  <select name="priceRange" className="form-control" defaultValue={params?.priceRange || ""}>
                    {priceRanges.map((range) => (
                      <option key={range.value || "all"} value={range.value}>{range.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <p className="mb-0 text-muted">{result.total} approved properties found.</p>
              <button className="btn btn-primary px-4 py-2">Apply Filters</button>
            </div>
          </form>

          <div className="row">
            {result.items.map((property) => (
              <div key={property.id} className="col-md-6 col-lg-4 mb-4 d-flex">
                <PropertyCard property={property} />
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-center align-items-center mt-4">
            {result.currentPage > 1 ? (
              <Link href={queryForPage(result.currentPage - 1)} className="btn btn-outline-primary mr-2">
                Previous
              </Link>
            ) : null}
            <span className="mx-3">Page {result.currentPage} of {result.totalPages}</span>
            {result.currentPage < result.totalPages ? (
              <Link href={queryForPage(result.currentPage + 1)} className="btn btn-outline-primary ml-2">
                Next
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
