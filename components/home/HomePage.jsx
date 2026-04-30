import Link from "next/link";
import PublicShell from "@/components/public/PublicShell";
import PropertyCard from "@/components/public/PropertyCard";
import ThemeCarousel from "@/components/public/ThemeCarousel";
import MapEmbed from "@/components/public/MapEmbed";
import {
  getAgents,
  getBlogPosts,
  getCities,
  getFeaturedProperties,
  getPropertyTypes,
  getServices,
  getTestimonials,
  getWorkflowSteps,
} from "@/lib/site-data";

export default async function HomePage() {
  const [featuredProperties, agents, cities, propertyTypes, services, workflowSteps, blogPosts, testimonials] =
    await Promise.all([
      getFeaturedProperties(5),
      getAgents(),
      getCities(),
      getPropertyTypes(),
      getServices(),
      getWorkflowSteps(),
      getBlogPosts(),
      getTestimonials(),
    ]);

  return (
    <PublicShell showAuthModals showLoader>
      <section
        id="home-section"
        className="hero-wrap js-fullheight"
        style={{ backgroundImage: "url('/images/bg_2.jpg')" }}
        data-section="home"
      >
        <div className="overlay"></div>
        <div className="container">
          <div className="row no-gutters slider-text js-fullheight align-items-center justify-content-start">
            <div className="col-md-5 ftco-animate mt-4">
              <h1 className="mb-5">Get your way home worldwide</h1>
              <p className="mb-5">
                A small river named Duden flows by their place and supplies it with the necessary regelialia.
              </p>
            </div>
            <div className="col-md-10">
              <form className="search-location mt-5" action="/listings" method="GET">
                <div className="container">
                  <div className="row justify-content-center">
                    <div className="col-md-10">
                      <div className="bg-white p-3 rounded shadow-lg">
                        <div className="row align-items-center">
                          <div className="col-md-4">
                            <select id="citySearch" name="city" className="form-control">
                              <option value="">Select City</option>
                              {cities.map((city) => (
                                <option key={city} value={city}>
                                  {city}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-md-3">
                            <select name="propertyType" className="form-control" defaultValue="">
                              <option value="">Property Type</option>
                              {propertyTypes.map((propertyType) => (
                                <option key={propertyType} value={propertyType}>
                                  {propertyType}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-md-3">
                            <select name="purpose" className="form-control" defaultValue="">
                              <option value="">Buy/Rent</option>
                              <option value="sale">Buy</option>
                              <option value="rent">Rent</option>
                            </select>
                          </div>
                          <div className="col-md-2">
                            <button className="btn btn-primary btn-block search-btn">Search</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-services-2 bg-light" id="services-section">
        <div className="container">
          <div className="row justify-content-center pb-5">
            <div className="col-md-12 heading-section text-center ftco-animate">
              <h2 className="mb-4">Our Services</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>
          </div>
          <div className="row">
            {services.map((service) => (
              <div key={service.title} className="col-md d-flex align-self-stretch ftco-animate">
                <div
                  className={`media block-6 services text-center d-block ${service.offset ? "mt-lg-5 pt-lg-4" : ""}`}
                >
                  <div className="icon justify-content-center align-items-center d-flex">
                    <span className={service.icon}></span>
                  </div>
                  <div className="media-body">
                    <h3 className="heading mb-3">{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-properties" id="properties-section">
        <div className="container">
          <div className="row justify-content-center pb-5">
            <div className="col-md-12 heading-section text-center ftco-animate">
              <h2 className="mb-4">Our Property</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <ThemeCarousel className="carousel-properties" showArrows ariaLabel="Featured properties">
                {featuredProperties.map((property) => (
                  <div key={property.id} className="item">
                    <PropertyCard property={property} />
                  </div>
                ))}
              </ThemeCarousel>
              <div className="text-center mt-5">
                <Link href="/listings" className="btn btn-primary py-3 px-5">
                  Browse All Listings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-intro img" id="about-section" style={{ backgroundImage: "url('/images/bg_1.jpg')" }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-9 text-center">
              <h2>Choose Your Dream House</h2>
              <p>We can manage your dream building A small river named Duden flows by their place</p>
              <p className="mb-0">
                <Link href="/listings" className="btn btn-white px-4 py-3">
                  Search Places
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-counter img ftco-section ftco-no-pt ftco-no-pb">
        <div className="container">
          <div className="row no-gutters d-flex">
            <div className="col-md-6 col-lg-5 d-flex">
              <div
                className="img d-flex align-self-stretch align-items-center"
                style={{ backgroundImage: "url('/images/about.jpg')" }}
              ></div>
            </div>
            <div className="col-md-6 col-lg-7 px-lg-5 py-md-5">
              <div className="py-md-5">
                <div className="row justify-content-start pb-3">
                  <div className="col-md-12 heading-section ftco-animate p-4 p-lg-5">
                    <h2 className="mb-4">Stayhome Real Estate Agency</h2>
                    <p>
                      A small river named Duden flows by their place and supplies it with the necessary regelialia. It
                      is a paradisematic country, in which roasted parts of sentences fly into your mouth.
                    </p>
                    <p>
                      Even the all-powerful Pointing has no control about the blind texts it is an almost
                      unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided
                      to leave for the far World of Grammar.
                    </p>
                    <p>
                      A small river named Duden flows by their place and supplies it with the necessary regelialia. It
                      is a paradisematic country, in which roasted parts of sentences fly into your mouth.
                    </p>
                    <p>
                      <Link href="/register" className="btn btn-primary py-3 px-4">
                        Book now
                      </Link>{" "}
                      <Link href="/#contact-section" className="btn btn-secondary py-3 px-4">
                        Contact us
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-services-2 bg-light" id="workflow-section">
        <div className="container">
          <div className="row">
            <div className="col-md-4 heading-section ftco-animate">
              <h2 className="mb-4">How it works</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
              <div className="media block-6 services text-center d-block pt-md-5 mt-md-5">
                <div className="icon justify-content-center align-items-center d-flex">
                  <span>1</span>
                </div>
                <div className="media-body p-md-3">
                  <h3 className="heading mb-3">{workflowSteps[0]?.title}</h3>
                  <p className="mb-5">
                    Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live
                    the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large
                    language ocean.
                  </p>
                  <hr />
                </div>
              </div>
            </div>
            <div className="col-md-4 d-flex align-self-stretch ftco-animate mt-lg-5">
              <div className="media block-6 services text-center d-block mt-lg-5 pt-md-5 pt-lg-4">
                <div className="icon justify-content-center align-items-center d-flex">
                  <span>2</span>
                </div>
                <div className="media-body p-md-3">
                  <h3 className="heading mb-3">{workflowSteps[1]?.title}</h3>
                  <p className="mb-5">
                    Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live
                    the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large
                    language ocean.
                  </p>
                  <hr />
                </div>
              </div>
            </div>
            <div className="col-md-4 d-flex align-self-stretch ftco-animate">
              <div className="media block-6 services text-center d-block">
                <div className="icon justify-content-center align-items-center d-flex">
                  <span>3</span>
                </div>
                <div className="media-body p-md-3">
                  <h3 className="heading mb-3">{workflowSteps[2]?.title}</h3>
                  <p className="mb-5">
                    Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live
                    the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large
                    language ocean.
                  </p>
                  <hr />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-intro img" id="hotel-section" style={{ backgroundImage: "url('/images/bg_4.jpg')" }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row justify-content-end">
            <div className="col-md-7">
              <h2 className="mb-4">
                Choose Your House for Only <span>$120,000</span>
              </h2>
              <p>
                Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live
                the blind texts.
              </p>
              <p className="mb-0">
                <Link href="/listings" className="btn btn-white px-4 py-3">
                  Advance Search
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-agent" id="agent-section">
        <div className="container">
          <div className="row justify-content-center pb-5">
            <div className="col-md-12 heading-section text-center ftco-animate">
              <h2 className="mb-4">Our Agents</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <ThemeCarousel className="carousel-agent" showArrows ariaLabel="Featured agents">
                {agents.map((agent) => (
                  <div key={agent.id} className="item">
                    <div className="agent">
                      <div className="img">
                        <img src={agent.image} className="img-fluid" alt={agent.name} />
                        <div>
                          <h3>I&apos;m an agent</h3>
                        </div>
                      </div>
                      <div className="desc pt-3">
                        <div>
                          <h3>
                            <Link href="/register">{agent.name}</Link>
                          </h3>
                          <p className="h-info">
                            <span className="location">Listing</span>{" "}
                            <span className="details">&mdash; {agent.propertyCount} Properties</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </ThemeCarousel>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light" id="blog-section">
        <div className="container">
          <div className="row justify-content-center mb-5 pb-5">
            <div className="col-md-7 heading-section text-center ftco-animate">
              <h2 className="mb-4">Our Blog</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>
          </div>
          <div className="row d-flex">
            {blogPosts.map((post, index) => (
              <div key={post.id} className="col-md-6 col-lg-4 d-flex ftco-animate">
                <div className={`blog-entry ${index % 3 === 2 ? "" : "justify-content-end"}`}>
                  <Link href="/listings" className="block-20" style={{ backgroundImage: `url('${post.image}')` }}></Link>
                  <div className="text float-right d-block">
                    <div className="d-flex align-items-center pt-2 mb-4 topp">
                      <div className="one mr-2">
                        <span className="day">{post.day}</span>
                      </div>
                      <div className="two">
                        <span className="yr">{post.year}</span>
                        <span className="mos">{post.month}</span>
                      </div>
                    </div>
                    <h3 className="heading">
                      <Link href="/listings">{post.title}</Link>
                    </h3>
                    <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
                    <div className="d-flex align-items-center mt-4 meta">
                      <p className="mb-0">
                        <Link href="/listings" className="btn btn-primary">
                          Read More <span className="ion-ios-arrow-round-forward"></span>
                        </Link>
                      </p>
                      <p className="ml-auto mb-0">
                        <Link href="/admin" className="mr-2">
                          Admin
                        </Link>
                        <span className="meta-chat">
                          <span className="icon-chat"></span> 3
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section testimony-section">
        <div className="container">
          <div className="row justify-content-center pb-3">
            <div className="col-md-7 text-center heading-section heading-section-white ftco-animate">
              <span className="subheading">Read testimonials</span>
              <h2 className="mb-4">What Client Says</h2>
            </div>
          </div>
          <div className="row ftco-animate justify-content-center">
            <div className="col-md-12">
              <ThemeCarousel className="carousel-testimony ftco-owl" showDots showArrows ariaLabel="Client testimonials">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="item">
                    <div className="testimony-wrap text-center py-4 pb-5">
                      <div className="user-img" style={{ backgroundImage: `url(${testimonial.image})` }}>
                        <span className="quote d-flex align-items-center justify-content-center">
                          <i className="icon-quote-left"></i>
                        </span>
                      </div>
                      <div className="text px-4 pb-5">
                        <p className="mb-4">
                          Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
                          there live the blind texts.
                        </p>
                        <p className="name">{testimonial.name}</p>
                        <span className="position">{testimonial.position}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </ThemeCarousel>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section contact-section ftco-no-pb" id="contact-section">
        <div className="container">
          <div className="row justify-content-center mb-5 pb-3">
            <div className="col-md-7 heading-section text-center ftco-animate">
              <span className="subheading">Contact</span>
              <h2 className="mb-4">Contact Me</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>
          </div>

          <div className="row block-9">
            <div className="col-md-7 order-md-last d-flex ftco-animate">
              <form action="/api/inquiries" method="POST" className="bg-light p-4 p-md-5 contact-form">
                <input type="hidden" name="redirectTo" value="/#contact-section" />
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
                    rows="7"
                    className="form-control"
                    placeholder="Message"
                    required
                  ></textarea>
                </div>
                <div className="form-group">
                  <input type="submit" value="Send Message" className="btn btn-primary py-3 px-5" />
                </div>
              </form>
            </div>

            <div className="col-md-5 d-flex">
              <div className="row d-flex contact-info mb-5">
                <div className="col-md-12 ftco-animate">
                  <div className="box p-2 px-3 bg-light d-flex">
                    <div className="icon mr-3">
                      <span className="icon-map-signs"></span>
                    </div>
                    <div>
                      <h3 className="mb-3">Address</h3>
                      <p>198 West 21th Street, Suite 721 New York NY 10016</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 ftco-animate">
                  <div className="box p-2 px-3 bg-light d-flex">
                    <div className="icon mr-3">
                      <span className="icon-phone2"></span>
                    </div>
                    <div>
                      <h3 className="mb-3">Contact Number</h3>
                      <p>
                        <a href="tel:+1235235598">+ 1235 2355 98</a>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 ftco-animate">
                  <div className="box p-2 px-3 bg-light d-flex">
                    <div className="icon mr-3">
                      <span className="icon-paper-plane"></span>
                    </div>
                    <div>
                      <h3 className="mb-3">Email Address</h3>
                      <p>
                        <a href="mailto:info@yoursite.com">info@yoursite.com</a>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 ftco-animate">
                  <div className="box p-2 px-3 bg-light d-flex">
                    <div className="icon mr-3">
                      <span className="icon-globe"></span>
                    </div>
                    <div>
                      <h3 className="mb-3">Website</h3>
                      <p>
                        <a href="https://yoursite.com" target="_blank" rel="noreferrer">
                          yoursite.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-no-pt ftco-no-pb">
        <MapEmbed />
      </section>
    </PublicShell>
  );
}

