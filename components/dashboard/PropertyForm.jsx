export default function PropertyForm({ property = null, redirectTo = "/dashboard/properties" }) {
  const amenities = property?.amenities?.join(", ") || "";

  return (
    <form action="/api/properties" method="POST" className="bg-white p-4 shadow-sm rounded">
      <input type="hidden" name="redirectTo" value={redirectTo} />
      <input type="hidden" name="propertySlug" value={property?.slug || "new-property-draft"} />
      <input type="hidden" name="mode" value={property ? "edit" : "create"} />

      <div className="row">
        <div className="col-md-6">
          <div className="form-group">
            <label>Title</label>
            <input type="text" className="form-control" defaultValue={property?.title || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Slug</label>
            <input type="text" className="form-control" defaultValue={property?.slug || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Buy or Rent</label>
            <select className="form-control" defaultValue={property?.purpose || "sale"}>
              <option value="sale">Sale</option>
              <option value="rent">Rent</option>
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Property Type</label>
            <input type="text" className="form-control" defaultValue={property?.propertyType || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Price</label>
            <input type="number" className="form-control" defaultValue={property?.price || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>City</label>
            <input type="text" className="form-control" defaultValue={property?.city || ""} />
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <label>Full Address</label>
            <input type="text" className="form-control" defaultValue={property?.address || ""} />
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-group">
            <label>Bedrooms</label>
            <input type="number" className="form-control" defaultValue={property?.bedrooms || ""} />
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-group">
            <label>Bathrooms</label>
            <input type="number" className="form-control" defaultValue={property?.bathrooms || ""} />
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-group">
            <label>Area / Size</label>
            <input type="number" className="form-control" defaultValue={property?.area || ""} />
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <label>Description</label>
            <textarea className="form-control" rows="5" defaultValue={property?.longDescription || ""}></textarea>
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <label>Amenities</label>
            <input type="text" className="form-control" defaultValue={amenities} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Featured Image URL</label>
            <input type="text" className="form-control" defaultValue={property?.featuredImage || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Gallery Images</label>
            <input type="text" className="form-control" defaultValue={property?.gallery?.join(", ") || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Contact Phone</label>
            <input type="text" className="form-control" defaultValue={property?.contactPhone || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Contact Email</label>
            <input type="email" className="form-control" defaultValue={property?.contactEmail || ""} />
          </div>
        </div>
      </div>

      <div className="alert alert-warning mb-4">
        Submissions are currently demo-wired. New and updated listings are designed to enter the `pending` review workflow once the API layer is connected.
      </div>

      <button type="submit" className="btn btn-primary py-3 px-5">
        {property ? "Save Property Draft" : "Submit Property Draft"}
      </button>
    </form>
  );
}
