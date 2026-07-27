import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram,  FaLinkedin,  FaDribbble,  FaPaperPlane,  FaChevronRight,} from "react-icons/fa"
import'./Footer.css'

export default function Footer() {
  return (
  <>
  <footer className="footer">
        <div className="container footer-grid">
            
            <div className="footer-col">
                <h3>About us</h3>
                <div className="underline"></div>
                <p>Ut enim ad minim veniam perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae.</p>
            </div>

            <div className="footer-col">
                <h3>Get in Touch</h3>
                <div className="underline"></div>
                <p>34/8, East Hukupara, Gifirtok, Sadan.</p>
                <p>support@fruitkha.com</p>
                <p>+00 111 222 3333</p>
            </div>

            <div className="footer-col">
                <h3>Pages</h3>
                <div className="underline"></div>
                <ul className="pages-list">
                    <li><a href="#"><i className="fa-solid fa-chevron-right"></i> Home</a></li>
                    <li><a href="#"><i className="fa-solid fa-chevron-right"></i> About</a></li>
                    <li><a href="#"><i className="fa-solid fa-chevron-right"></i> Shop</a></li>
                    <li><a href="#"><i className="fa-solid fa-chevron-right"></i> News</a></li>
                    <li><a href="#"><i className="fa-solid fa-chevron-right"></i> Contact</a></li>
                </ul>
            </div>

            <div className="footer-col">
                <h3>Subscribe</h3>
                <div className="underline"></div>
                <p>Subscribe to our mailing list to get the latest updates.</p>
                <form className="subscribe-form">
                    <input type="Email" placeholder="Email"/>
                    <button type="submit"><i className="fa-solid fa-paper-plane"></i></button>
                </form>
            </div>

        </div>

        <div className="copyright-bar text-light">
            <div className="container copyright-container">
                <p>Copyrights © 2019 - <a href="#" className="highlight">Imran Hossain</a>, All Rights Reserved.</p>
                <p>Distributed By - <a href="#" className="highlight">Themewagon</a></p>


                <FaFacebookF />
                <FaTwitter />
                <FaInstagram />
                <FaLinkedin />
                <FaDribbble />

            </div>
            
        </div>
    </footer>
  </>
  )
}
