import React from 'react'
import { CiMail } from "react-icons/ci";
import { MdOutlineLocalPhone } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";
import { IoMdStopwatch } from "react-icons/io";
import { FaHeadphones } from "react-icons/fa";
import { MdOutlineSecurity } from "react-icons/md";

import { FaRegMessage } from "react-icons/fa6";
import Lastpage from './Lastpage';

function Contact() {
    return (
        <>
            <section className=''>
              
                <div className="container text-center mt-20 mb-20">
                    <p className=''>Get in Touch</p>
                    <p className='text-6xl font-semibold'>We'd love to <span className='text-orange-500'>hear from <br /> you</span> </p>
                    <p className='text-gray-500 tracking-widest pt-3'>Have a question, suggestion, or just want to say hello? We're here to help and <br />would love to hear from you.</p>


                    <div className="mt-20  bg-white flex gap-5">
                        <div className="text-left  w-3/4 rounded-full">
                            <form className='rounded
                             shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                                focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                                transition-shadow duration-300 p-3'>
                                <h3 className='mt-3'>Send us a message</h3><br />
                                <p>Fill out the form below and we'll get back to you as soon as possible.</p>
                                <br />
                                <div className="flex gap-4 w-{700px}">
                                    <span>
                                        <label >YOUR NAME</label>
                                        <br />
                                        <input type="text" placeholder='john doe' className='w-{350px}
                                         rounded-pill bg-white p-2
                                                shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                                focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                                transition-shadow duration-300
                                                 px-3' />
                                    </span>
                                    <span>
                                        <label >YOUR EMAIL</label>
                                        <br />
                                        <input type="email" placeholder='john@example.com' className='w-{350px}
                                               rounded-pill bg-white
                                              p-2
                                                shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                                focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                                transition-shadow duration-300
                                               px-3' />
                                    </span>
                                </div>
                                <label className='mt-3'>SUBJECT</label> <br />
                                <input type="text" placeholder='how can we help you' className='w-full p-2 bg-white
                                         rounded-pill
                                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                         transition-shadow duration-300
                                         outline-none ' />
                                <br />
                                <br />
                                <label>YOUR MESSAGE</label> <br />

                                <textarea placeholder='tell us more about you question and concern' className='w-full text-gray-600 h-{165px}
                                          bg-white
                                         rounded p-2
                                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                         transition-shadow duration-300
                                         outline-none
                                '></textarea>
                                <br />
                                <button type='submit' className='btn btn-warning rounded-full px-5 mt-5'>SEND MESSAGE</button>
                            </form>
                        </div>




                        <div className="text-start w-2/7
                                          mb-5 ">


                            <div className=' bg-white
                                         rounded p-2
                                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                         transition-shadow duration-300
                                         outline-none mb-5' >
                                <h4>Contact Information</h4>


                                <div className="flex gap-3 pt-2 ml-3">
                                    <CiMail className='text-4xl text-warning bg-pink-100  rounded-full p-1' />
                                    <span>
                                        <p className='font-bold'>EMAIL US</p>
                                        <p className='text-xs'>hello@bloomshop.com</p>
                                        <p className='text-xs' >support@bloomshop.com</p>
                                        <p className='text-xs'>Send us an email anytime</p></span>
                                </div>
                                <div className="flex gap-3 pt-2 ml-3">


                                    <MdOutlineLocalPhone className='text-4xl text-warning bg-pink-100  rounded-full p-1' />

                                    <span>
                                        <p className='font-bold'>Call Us</p>
                                        <p className='text-xs'>+1 (555) 123-4567</p>
                                        <p className='text-xs'>+1 (555) 987-6543</p>
                                        <p className='text-xs'>Mon-Fri from 8am to 5pm</p>
                                    </span>
                                </div>
                                <div className="flex gap-3 pt-2 ml-3">


                                    <CiLocationOn className='text-4xl text-warning bg-pink-100  rounded-full p-1' />

                                    <span>
                                        <p className='font-bold'>Visit Us</p>
                                        <p className='text-xs'>123 Fashion Street</p>
                                        <p className='text-xs'>Style City, SC 12345</p>
                                        <p className='text-xs'>Come say hello at our office</p>
                                    </span>
                                </div>
                                <div className="flex gap-3 pt-2 ml-3">


                                    <IoMdStopwatch
                                        className='text-4xl text-warning bg-pink-100  rounded-full p-1' />

                                    <span>
                                        <p className='font-bold'>Working Hours</p>
                                        <p className='text-xs'>Monday - Friday: 9am - 6pm</p>
                                        <p className='text-xs'>Saturday: 10am - 4pm</p>
                                        <p className='text-xs'>Sunday: Closed</p>
                                    </span>
                                </div>
                            </div>

                            <div className=" bg-white
                                       rounded-xl p-4
                                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                         transition-shadow duration-300
                                         outline-none mb-5">
                                <h5>Why Contact Us?</h5>

                                <div className="flex gap-3 pt-2 ml-3">


                                    <FaHeadphones

                                        className='text-xl  text-orange-900 ' />


                                    <p className='text-xs'> <span className=' font-bold'>24/7 Support</span>
                                        <br />
                                        Get help whenever you need it</p>

                                </div>
                                <hr />
                                <div className="flex gap-3 pt-2 ml-3">


                                    <FaRegMessage


                                        className='text-xl  text-orange-900  ' />


                                    <p className='text-xs'> <span className=' font-bold'>Quick Response</span>
                                        <br />
                                        We reply within 2 hours</p>

                                </div>
                                <hr />
                                <div className="flex gap-3 pt-2 ml-3">



                                    < MdOutlineSecurity


                                        className='text-xl text-orange-900 ' />


                                    <p className='text-xs'> <span className=' font-bold'>Secure & Private</span>
                                        <br />
                                        Your information is safe with us</p>

                                </div>
                                <hr />

                            </div>
                        </div>
                    </div>


                    <div className="">
                        <p className=' bg-white rounded'>FAQ</p>
                        <h1>Frequently Asked Questions</h1>
                        <p className='tracking-widest text-gray-500 mt-3'>Find quick answers to common questions about our products and services.</p>
                        <div className="grid grid-cols-2 gap-4 text-start mt-10 ">
                            <div className="  bg-white
                                       rounded-2xl p-4
                                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                         transition-shadow duration-300
                                         outline-none mb-5
                            ">
                                <h5>What are your shipping policies?</h5>
                                <p>We offer free shipping on orders over $50. Standard <br />shipping takes 3-5 business days.</p>
                            </div>
                            <div className="bg-white
                                       rounded-2xl p-4
                                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                         transition-shadow duration-300
                                         outline-none mb-5">
                                <h5>How can I track my order?</h5>
                                <p>Once your order ships, you'll receive a tracking number <br /> via email to monitor your package.</p>
                            </div>
                            <div className="bg-white
                                       rounded-2xl p-4
                                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                         transition-shadow duration-300
                                         outline-none mb-5">
                                <h5>What is your return policy?</h5>
                                <p >We accept returns within 30 days of purchase. Items <br /> must be in original condition..</p>
                            </div>
                            <div className="bg-white
                                       rounded-2xl p-4
                                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                                         transition-shadow duration-300
                                         outline-none mb-5">
                                <h5>Do you offer international shipping?
                                </h5>
                                <p>Yes, we ship worldwide. International shipping rates vary <br />by destination.</p>
                            </div>
                        </div>
                    </div>


                    <div className="gap-3 bg-orange-200 pt-10 pb-10 rounded-3xl ">
                        <h1>Still have questions?</h1>
                        <p className='text-gray-500'>Can't find what you're looking for? Our customer support team is here to help.</p>
                        <span className='flex justify-center'>
                            <button className='btn btn-warning rounded-pill m-3 d-flex '>
                                <MdOutlineLocalPhone className='mt-1 mr-2' />
                                CALL US NOW</button>
                            <button className='btn btn-light rounded-pill m-3 d-flex'>
                                <CiMail className='mt-1 mr-2' />
                                LIVE CHAT</button></span>
                    </div>
                </div>
                <hr />
                <Lastpage />
            </section>
        </>
    )
}

export default Contact


