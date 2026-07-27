import React from 'react'
import { BiRightArrowAlt } from "react-icons/bi";
import { CiMail } from "react-icons/ci";
import { SlLocationPin } from "react-icons/sl";
import { IoCallOutline } from "react-icons/io5";
import { FiFacebook } from "react-icons/fi";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { IoLogoOctocat } from "react-icons/io";
import { FaHeart } from "react-icons/fa";


function Lastpage() {
    return (
        <>


            <div className="container  mt-20 mb-20">
                <div className="mb-20 text-center">
                    <h2>Stay in the loop</h2>
                    <p>Subscribe to our newsletter for exclusive offers, new arrivals, and style inspiration.</p>
                    <div className="gap-3 flex justify-center">
                        <input type="email" placeholder='enter your email' className='w-2/5 p-2 bg-white
                         rounded-pill
                         shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                         focus:shadow-[0_4px_25px_rgba(0,0,0,0.10)]
                         transition-shadow duration-300
                         outline-none 
                         ' />
                        <button type='submit' className='btn btn-warning rounded-pill '><BiRightArrowAlt />
                        </button>
                    </div>
                </div>

                <hr />



                <div className="mt-10 flex gap-5 mb-20">

                    <div className="">
                        <h2 >BLOOM<span className='text-warning'>SHOP</span></h2>
                        <p>Discover unique products that inspire your <br /> lifestyle. Quality craftsmanship meets modern <br /> design.</p>
                        <p className='flex gap-3'>
                            <SlLocationPin className='text-warning mt-1' />
                            123 Fashion Street, Style City, SC 12345</p>
                        <p className='flex gap-3'>
                            <IoCallOutline className='text-warning mt-1' />
                            +1 (555) 123-4567</p>
                        <p className='flex gap-3'>
                            <CiMail className='text-warning mt-1' />
                            hello@bloomshop.com
                        </p>


                        <div className="flex gap-3 mt-10">
                            <FiFacebook className='bg-gray-200 rounded-full text-5xl h-{30px} p-1
                             hover:bg-yellow-500' />
                            <CiTwitter className='bg-gray-200 rounded-full  hover:bg-yellow-500 text-5xl h-{30px} p-1' />
                            <FaInstagram className='bg-gray-200 rounded-full  hover:bg-yellow-500 text-5xl h-{30px} p-1' />
                            <IoLogoOctocat className='bg-gray-200 rounded-full  hover:bg-yellow-500 text-5xl h-{30px} p-1' />

                        </div>
                    </div>
                    <div className="flex gap-13">
                        <ul className='space-y-3 text-gray-500'>
                            <li className='font-bold text-black uppercase'>Shop</li>
                            <li>All Products</li>
                            <li>New Arrivals</li>
                            <li>Sale</li>
                            <li>Featured</li>
                        </ul>


                        <ul className='space-y-3 text-gray-500'>
                            <li className='font-bold text-black uppercase '>Customer Care</li>
                            <li>Contact Us</li>
                            <li>Help Center</li>
                            <li>Shipping Info</li>
                            <li>Returns & Exchanges</li>
                        </ul>



                        <ul className='space-y-3 text-gray-500'>
                            <li className='font-bold text-black uppercase'>Company</li>
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>Blog</li>
                            <li>Press</li>

                        </ul>
                        <ul className='space-y-3 text-gray-500'>
                            <li className='font-bold text-black uppercase'>Legal</li>
                            <li>Privacy Policy</li>
                            <li>Terms & Conditions</li>
                            <li>Cookie Policy</li>
                            <li>Accessibility</li>
                        </ul>
                    </div>
                </div>
                <hr />


                <div className="flex gap-100 mt-20">
                    <p className='flex gap-2'>© 2025 BloomShop™. Made with   <FaHeart className='text-red-800 mt-1' /> All Rights Reserved. <br />
                    </p>





                    <div className="">
                        <ul className='flex gap-5'>
                            <li>Privacy
                            </li>
                            <li>Terms
                            </li>
                            <li>Cookies</li>
                        </ul>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Lastpage