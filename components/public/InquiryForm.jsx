export default function InquiryForm({ property = null, redirectTo = "/" }) {
  return (
    <form action="/api/inquiries" method="POST" className="bg-light p-4 p-md-5 contact-form">
      <input type="hidden" name="redirectTo" value={redirectTo} />
      <input type="hidden" name="propertySlug" value={property?.slug || ""} />

      <div className="form-group">
        <input type="text" name="name" className="form-control" placeholder="Your Name" required />
      </div>
      <div className="form-group">
        <input type="email" name="email" className="form-control" placeholder="Your Email" required />
      </div>
      <div className="form-group">
        <input type="text" name="phone" className="form-control" placeholder="Phone Number" required />
      </div>
      <div className="form-group">
        <textarea
          name="message"
          cols="30"
          rows="6"
          className="form-control"
          placeholder={property ? `Message about ${property.title}` : "Message"}
          required
        ></textarea>
      </div>
      <div className="form-group">
        <input type="submit" value="Send Inquiry" className="btn btn-primary py-3 px-5" />
      </div>
    </form>
  );
}
