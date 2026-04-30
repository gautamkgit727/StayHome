/* eslint-disable @next/next/no-img-element */

export default function PropertyForm({ property = null, redirectTo = "/dashboard/properties" }) {
  const amenities = property?.amenities?.join(", ") || "";
  const existingGalleryImages = (property?.gallery || []).filter(
    (image, index, items) => image && image !== property?.featuredImage && items.indexOf(image) === index
  );

  return (
    <form action="/api/properties" method="POST" encType="multipart/form-data" className="dashboard-panel">
      <input type="hidden" name="redirectTo" value={redirectTo} />
      <input type="hidden" name="propertySlug" value={property?.slug || ""} />
      <input type="hidden" name="mode" value={property ? "edit" : "create"} />

      <div className="row">
        <div className="col-md-6">
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" className="form-control" defaultValue={property?.title || ""} required />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Slug</label>
            <input type="text" name="slug" className="form-control" defaultValue={property?.slug || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Buy or Rent</label>
            <select name="purpose" className="form-control" defaultValue={property?.purpose || "sale"}>
              <option value="sale">Sale</option>
              <option value="rent">Rent</option>
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Property Type</label>
            <input type="text" name="propertyType" className="form-control" defaultValue={property?.propertyType || ""} required />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Price</label>
            <input type="number" name="price" className="form-control" defaultValue={property?.price || ""} required />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>City</label>
            <input type="text" name="city" className="form-control" defaultValue={property?.city || ""} required />
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <label>Full Address</label>
            <input type="text" name="address" className="form-control" defaultValue={property?.address || ""} required />
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-group">
            <label>Bedrooms</label>
            <input type="number" name="bedrooms" className="form-control" defaultValue={property?.bedrooms || ""} min="0" />
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-group">
            <label>Bathrooms</label>
            <input type="number" name="bathrooms" className="form-control" defaultValue={property?.bathrooms || ""} min="0" />
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-group">
            <label>Area / Size</label>
            <input type="number" name="area" className="form-control" defaultValue={property?.area || ""} min="0" />
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" className="form-control" rows="5" defaultValue={property?.longDescription || ""} required></textarea>
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <label>Amenities</label>
            <input type="text" name="amenities" className="form-control" defaultValue={amenities} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Featured Image</label>
            <input type="file" name="featuredImageFile" className="form-control" accept="image/*" />
            <input type="hidden" name="existingFeaturedImage" value={property?.featuredImage || ""} />
            <small className="form-text text-muted">
              Select an image file to upload. Leave this empty while editing to keep the current featured image.
            </small>
            {property?.featuredImage ? (
              <div className="dashboard-upload-preview mt-3">
                <img src={property.featuredImage} alt={`${property.title || "Property"} featured`} className="img-fluid" />
                <span>Current featured image</span>
              </div>
            ) : null}
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Gallery Images</label>
            <input type="file" name="galleryImageFiles" className="form-control" accept="image/*" multiple />
            {existingGalleryImages.map((image) => (
              <input key={image} type="hidden" name="existingGalleryImages" value={image} />
            ))}
            <small className="form-text text-muted">
              Select one or more files to upload. Leave this empty while editing to keep the current gallery.
            </small>
            {existingGalleryImages.length ? (
              <div className="dashboard-upload-grid mt-3">
                {existingGalleryImages.map((image, index) => (
                  <div key={image} className="dashboard-upload-preview">
                    <img src={image} alt={`${property?.title || "Property"} gallery ${index + 1}`} className="img-fluid" />
                    <span>Gallery image {index + 1}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Contact Phone</label>
            <input type="text" name="contactPhone" className="form-control" defaultValue={property?.contactPhone || ""} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label>Contact Email</label>
            <input type="email" name="contactEmail" className="form-control" defaultValue={property?.contactEmail || ""} />
          </div>
        </div>
      </div>

      <div className="alert alert-warning mb-4">
        Vendor-created and vendor-updated listings are saved with <code>pending</code> status until an admin reviews them.
      </div>

      <button type="submit" className="btn btn-primary py-3 px-5">
        {property ? "Save Property Draft" : "Submit Property Draft"}
      </button>
    </form>
  );
}
