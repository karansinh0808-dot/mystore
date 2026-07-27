import React from 'react'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaPaperPlane, } from "react-icons/fa";
import Header from './Header';
import Footer from './Footer';

export default function Contact() {
    return (
        <>
            <div className="py-5 bg-light">
                <div className="container text-center">
                    <h1 className="display-3 fw-bold">
                        We'd love to{" "}
                        <span className="text-warning">hear from you</span>
                    </h1>

                    <p className="text-secondary mt-3">
                        Have a question, suggestion, or just want to say hello?
                        <br />
                        We're here to help and would love to hear from you.
                    </p>
                </div>
            </div>

            {/* Contact Section */}
            <div className="py-5">
                <div className="container">
                    <div className="row g-4">

                        {/* Contact Form */}
                        <div className="col-lg-8">
                            <div className="card shadow-sm border-0 rounded-4 p-4">

                                <h2 className="fw-bold mb-2">
                                    Send us a message
                                </h2>

                                <p className="text-muted">
                                    Fill out the form below and we'll get back to you as soon as possible.
                                </p>

                                <form>

                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Your Name
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control rounded-pill"
                                                placeholder='Enter your name'
                                            />
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Your Email
                                            </label>

                                            <input
                                                type="email"
                                                className="form-control rounded-pill"
                                                placeholder='Enter your email'
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Subject
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control rounded-pill"
                                            placeholder="How can we help you?"
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label">
                                            Your Message
                                        </label>

                                        <textarea
                                            rows="6"
                                            className="form-control rounded-4"
                                            placeholder="Tell us more about your question or concern..."
                                        ></textarea>
                                    </div>

                                    <button className="btn btn-warning rounded-pill px-4 py-2">
                                        <FaPaperPlane className="me-2" />
                                        Send Message
                                    </button>

                                </form>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="col-lg-4">
                            <div className="card shadow-sm border-0 rounded-4 p-4">

                                <h3 className="fw-bold mb-4">
                                    Contact Information
                                </h3>

                                {/* Email */}
                                <div className="d-flex mb-4">
                                    <div className="icon-circle">
                                        <FaEnvelope />
                                    </div>

                                    <div className="ms-3">
                                        <h6 className="fw-bold mb-1">
                                            Email Us
                                        </h6>

                                        <p className="mb-1 text-secondary">
                                            hello@bloomshop.com
                                        </p>

                                        <p className="text-secondary">
                                            support@bloomshop.com
                                        </p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="d-flex mb-4">
                                    <div className="icon-circle">
                                        <FaPhoneAlt />
                                    </div>

                                    <div className="ms-3">
                                        <h6 className="fw-bold mb-1">
                                            Call Us
                                        </h6>

                                        <p className="mb-1 text-secondary">
                                            +1 (555) 123-4567
                                        </p>

                                        <p className="text-secondary">
                                            Mon-Fri 8am-5pm
                                        </p>
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="d-flex mb-4">
                                    <div className="icon-circle">
                                        <FaMapMarkerAlt />
                                    </div>

                                    <div className="ms-3">
                                        <h6 className="fw-bold mb-1">
                                            Visit Us
                                        </h6>

                                        <p className="text-secondary">
                                            123 Fashion Street
                                            <br />
                                            Style City, SC 12345
                                        </p>
                                    </div>
                                </div>

                                {/* Working Hours */}
                                <div className="d-flex">
                                    <div className="icon-circle">
                                        <FaClock />
                                    </div>

                                    <div className="ms-3">
                                        <h6 className="fw-bold mb-1">
                                            Working Hours
                                        </h6>

                                        <p className="text-secondary">
                                            Monday - Friday: 9am - 6pm
                                            <br />
                                            Saturday: 10am - 4pm
                                            <br />
                                            Sunday: Closed
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}
