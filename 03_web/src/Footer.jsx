import React from 'react'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaTwitter, FaInstagram, FaGithub, FaArrowRight } from 'react-icons/fa'


function Footer() {
  return (
    <>
      <footer className="bg-light mt-5">
        {/* Newsletter */}
        <div className="container py-5 border-top">
          <div className="text-center">
            <h2 className="fw-bold mb-3">Stay in the loop</h2>

            <p className="text-secondary fs-5">
              Subscribe to our newsletter for exclusive offers,
              new arrivals, and style inspiration.
            </p>

            <div
              className="d-flex justify-content-center mt-4"
              style={{ maxWidth: "600px", margin: "auto" }}
            >
              <input
                type="email"
                className="form-control rounded-pill py-3"
                placeholder="Enter your email"
              />

              <button className="btn btn-warning rounded-circle ms-2 px-4">
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="container border-top py-5">
          <div className="row g-5">
            {/* About */}
            <div className="col-lg-4">
              <h2 className="fw-bold">
                BLOOM<span className="text-warning">SHOP</span>
              </h2>

              <p className="text-secondary mt-3">
                Discover unique products that inspire your lifestyle.
                Quality craftsmanship meets modern design.
              </p>

              <div className="mt-4">
                <p className="text-secondary">
                  <FaMapMarkerAlt className="text-warning me-2" />
                  123 Fashion Street, Style City, SC 12345
                </p>

                <p className="text-secondary">
                  <FaPhoneAlt className="text-warning me-2" />
                  +1 (555) 123-4567
                </p>

                <p className="text-secondary">
                  <FaEnvelope className="text-warning me-2" />
                  hello@bloomshop.com
                </p>
              </div>

              <div className="d-flex gap-3 mt-4">
                <div className="social-icon">
                  <FaFacebook />
                </div>

                <div className="social-icon">
                  <FaTwitter />
                </div>

                <div className="social-icon">
                  <FaInstagram />
                </div>

                <div className="social-icon">
                  <FaGithub />
                </div>
              </div>
            </div>

            {/* Shop */}
            <div className="col-lg-2 col-md-6">
              <h5 className="fw-bold mb-4">SHOP</h5>

              <ul className="list-unstyled">
                <li className="mb-3">All Products</li>
                <li className="mb-3">New Arrivals</li>
                <li className="mb-3">Sale</li>
                <li className="mb-3">Featured</li>
              </ul>
            </div>

            {/* Customer Care */}
            <div className="col-lg-2 col-md-6">
              <h5 className="fw-bold mb-4">CUSTOMER CARE</h5>

              <ul className="list-unstyled">
                <li className="mb-3">Contact Us</li>
                <li className="mb-3">Help Center</li>
                <li className="mb-3">Shipping Info</li>
                <li className="mb-3">Returns & Exchanges</li>
              </ul>
            </div>

            {/* Company */}
            <div className="col-lg-2 col-md-6">
              <h5 className="fw-bold mb-4">COMPANY</h5>

              <ul className="list-unstyled">
                <li className="mb-3">About Us</li>
                <li className="mb-3">Careers</li>
                <li className="mb-3">Blog</li>
                <li className="mb-3">Press</li>
              </ul>
            </div>

            {/* Legal */}
            <div className="col-lg-2 col-md-6">
              <h5 className="fw-bold mb-4">LEGAL</h5>

              <ul className="list-unstyled">
                <li className="mb-3">Privacy Policy</li>
                <li className="mb-3">Terms & Conditions</li>
                <li className="mb-3">Cookie Policy</li>
                <li className="mb-3">Accessibility</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer