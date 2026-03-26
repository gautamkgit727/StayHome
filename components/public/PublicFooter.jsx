import Link from "next/link";

export default function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="ftco-footer ftco-section">
      <div className="container-fluid px-md-5">
        <div className="row mb-5">
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Stayhome</h2>
              <p>Far far away, behind the word mountains, far from the countries.</p>
              <ul className="ftco-footer-social list-unstyled mt-5">
                <li className="ftco-animate"><a href="#"><span className="icon-twitter"></span></a></li>
                <li className="ftco-animate"><a href="#"><span className="icon-facebook"></span></a></li>
                <li className="ftco-animate"><a href="#"><span className="icon-instagram"></span></a></li>
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4 ml-md-4">
              <h2 className="ftco-heading-2">Community</h2>
              <ul className="list-unstyled">
                <li><Link href="/listings"><span className="icon-long-arrow-right mr-2"></span>Search Properties</Link></li>
                <li><Link href="/register"><span className="icon-long-arrow-right mr-2"></span>For Agents</Link></li>
                <li><Link href="/#testimony-section"><span className="icon-long-arrow-right mr-2"></span>Reviews</Link></li>
                <li><Link href="/#contact-section"><span className="icon-long-arrow-right mr-2"></span>FAQs</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4 ml-md-4">
              <h2 className="ftco-heading-2">About Us</h2>
              <ul className="list-unstyled">
                <li><Link href="/#about-section"><span className="icon-long-arrow-right mr-2"></span>Our Story</Link></li>
                <li><Link href="/#agent-section"><span className="icon-long-arrow-right mr-2"></span>Meet the team</Link></li>
                <li><Link href="/register"><span className="icon-long-arrow-right mr-2"></span>Careers</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-md">
             <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Company</h2>
              <ul className="list-unstyled">
                <li><Link href="/#about-section"><span className="icon-long-arrow-right mr-2"></span>About Us</Link></li>
                <li><Link href="/#blog-section"><span className="icon-long-arrow-right mr-2"></span>Press</Link></li>
                <li><Link href="/#contact-section"><span className="icon-long-arrow-right mr-2"></span>Contact</Link></li>
                <li><Link href="/register"><span className="icon-long-arrow-right mr-2"></span>Careers</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Have a Questions?</h2>
              <div className="block-23 mb-3">
                <ul>
                  <li><span className="icon icon-map-marker"></span><span className="text">203 Fake St. Mountain View, San Francisco, California, USA</span></li>
                  <li><a href="tel:+23923929210"><span className="icon icon-phone"></span><span className="text">+2 392 3929 210</span></a></li>
                  <li><a href="mailto:info@yourdomain.com"><span className="icon icon-envelope pr-4"></span><span className="text">info@yourdomain.com</span></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 text-center">
            <p>
              Copyright &copy;{year} All rights reserved | This template is made with{' '}
              <i className="icon-heart color-danger" aria-hidden="true"></i> by{' '}
              <a href="https://colorlib.com" target="_blank" rel="noreferrer">
                Colorlib
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
