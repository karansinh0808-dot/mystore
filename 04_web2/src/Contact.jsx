import React from 'react'
import'./Contact.css'
import { FaMapMarkedAlt, FaRegClock, FaAddressBook } from 'react-icons/fa'

export default function Contact() {
    return (
        <>
            <div className="row mt-2">
                <div className='bg-dark text-center p-5'>
                    <h4 className='text-warning'>GET 24/7 SUPPORT</h4>
                    <h1 className='text-light'>Contactus</h1>
                </div>
            </div>
            <div className="contact-form-section py-5 bg-white">
                <div className="container py-3">
                    <div className="row g-5">

                        {/* Left Column: Form Content */}
                        <div className="col-lg-7 col-12">
                            <h2 className="fw-bold text-dark-blue mb-3 main-heading">
                                Have you any question?
                            </h2>
                            <p className="text-muted mb-4 description-text">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur, ratione!
                                Laboriosam est, assumenda. Perferendis, quo alias quaerat aliquid. Corporis
                                ipsam minus voluptate? Dolore, esse natus!
                            </p>

                            <form lassName="contact-form">
                                <div className="row g-3">
                                    <div className="col-md-6 col-12">
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control custom-input"
                                            placeholder="Name"  
                                        />
                                    </div>
                                    <div className="col-md-6 col-12">
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control custom-input"
                                            placeholder="Email"
                                        />
                                    </div>
                                    <div className="col-md-6 col-12">
                                        <input
                                            type="tel"
                                            name="phone"
                                            className="form-control custom-input"
                                            placeholder="Phone"
                                        />
                                    </div>
                                    <div className="col-md-6 col-12">
                                        <input
                                            type="text"
                                            name="subject"
                                            className="form-control custom-input"
                                            placeholder="Subject"
                                        />
                                    </div>
                                    <div className="col-12">
                                        <textarea
                                            name="message"
                                            className="form-control custom-input textarea-input"
                                            placeholder="Message"
                                            rows="6"
                                        ></textarea>
                                    </div>
                                    <div className="col-12 mt-4">
                                        <button type="submit" className="btn btn-submit rounded-pill px-4 py-2.5 fw-bold text-uppercase">
                                            Submit
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>

                        {/* Right Column: Contact Info Sidebar */}
                        <div className="col-lg-5 col-12">
                            <div className="info-sidebar p-4 p-md-5 h-100">

                                {/* Shop Address */}
                                <div className="d-flex align-items-start gap-3 mb-4">
                                    <div className="info-icon text-orange mt-1">
                                        <FaMapMarkedAlt size={24} />
                                    </div>
                                    <div>
                                        <h4 className="fw-bold text-dark-blue info-title mb-2">Shop Address</h4>
                                        <p className="text-muted info-content mb-0">
                                            34/8, East Hukupara<br />
                                            Gifirtok, Sadan.<br />
                                            Country Name
                                        </p>
                                    </div>
                                </div>

                                {/* Shop Hours */}
                                <div className="d-flex align-items-start gap-3 mb-4">
                                    <div className="info-icon text-orange mt-1">
                                        <FaRegClock size={24} />
                                    </div>
                                    <div>
                                        <h4 className="fw-bold text-dark-blue info-title mb-2">Shop Hours</h4>
                                        <p className="text-muted info-content mb-0">
                                            MON - FRIDAY: 8 to 9 PM<br />
                                            SAT - SUN: 10 to 8 PM
                                        </p>
                                    </div>
                                </div>

                                {/* Contact Info */}
                                <div className="d-flex align-items-start gap-3">
                                    <div className="info-icon text-orange mt-1">
                                        <FaAddressBook size={24} />
                                    </div>
                                    <div>
                                        <h4 className="fw-bold text-dark-blue info-title mb-2">Contact</h4>
                                        <p className="text-muted info-content mb-0">
                                            Phone: +00 111 222 3333<br />
                                            Email: support@RkElectric.com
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
