import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Footer.css";
import logo from "/logo-removebg-preview.png";
import {
  FaWhatsapp,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebook ,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

const Footer = () => {
  const location = useLocation();
  const [email, setEmail] = useState("");

  // Scroll to top whenever route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }, [location.pathname]);

  // Handle newsletter submission
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      alert("Please enter your email address");
      return;
    }

    // Create WhatsApp message for newsletter subscription
    const whatsappMessage = `Hello Arch Beauty! 🌟
📧 *Email Address:* ${email}`;
// WhatsApp number
    const whatsappNumber = '971589702107';
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setEmail("");
  };

  return (
    <footer className="beauty-footer">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">

            {/* Brand Column */}
            <div className="footer-column brand-column">
              <div>
              <img src={logo} className="image-fluid pb-3" alt="" style={{width:"150px"}}/>
               
              </div>
              <p className="footer-description">
                Transforming skincare with scientifically advanced formulas
                that deliver visible results. Our commitment to purity,
                efficacy, and sustainable beauty sets us apart.
              </p>
              <div className="social-links">
                <a href="https://wa.me/971589702107" className="social-link"><FaWhatsapp /></a>
                <a href="https://www.instagram.com/thearchbeauty?igsh=MXkwaWg3OGNrcmt4Ng==" className="social-link"><FaInstagram /></a>
                <a href="https://m.facebook.com/thearchbeauty/" className="social-link"><FaFacebook /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/About-us">About Us</Link></li>
                <li><Link to="/Our-products">Products</Link></li>
                <li><Link to="/Contact-Us">Contact Us</Link></li>
              </ul>
            </div>

            {/* Shop - Direct Product Links */}
            <div className="footer-column">
              <h4>Shop Products</h4>
              <ul className="footer-links">
                <li><Link to="/product/2">CLEANSING FOAM</Link></li>
                <li><Link to="/product/3">INTENSE WHITENING TONER</Link></li>
                <li><Link to="/product/4">INTENSE WHITENING CREAM</Link></li>
                <li><Link to="/product/5">WHITE & WRINKLE SPOT CREAM</Link></li>
                <li><Link to="/product/1">BB CREAM FOR WHITENING</Link></li>
                <li><Link to="/product/6">COLLAGEN ESSENCE MASK</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-column contact-column">
              <h4>Contact Info</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>Dubai, United Arab Emirates</span>
                </div>
                <div className="contact-item">
                  <FaPhoneAlt className="contact-icon" />
                  <span>+971-589702107</span>
                </div>
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>archbeauty1@gmail.com<br />info@thearchbeauty.com</span>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="newsletter">
                <h5>Get In Touch</h5>
                <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="newsletter-input"
                    required
                  />
                  <button type="submit" className="newsletter-btn">
                    <FaPaperPlane />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2025 Arch Beauty Company. All rights reserved.</p>
            </div>
            <div className="footer-bottom-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;