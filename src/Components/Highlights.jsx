import React from 'react';
import { FaStar, FaShippingFast, FaHeart, FaShieldAlt } from 'react-icons/fa';
import './Highlights.css';
import AnimatedOnScroll from './AnimatedOnScroll';

function Highlights() {
  return (
    <div className="beauty-highlights py-5">
      <div className="container text-center">
        <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
          <h6 className="about-subtitle">WHY CHOOSE ARCH BEAUTY</h6>
        </AnimatedOnScroll>
        <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
          <h2 className="about-title">
            Experience The Difference Of 
            <span className="highlight1"> Premium Skincare</span>
          </h2>
        </AnimatedOnScroll>

        
        <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
          <div className="row g-4 mt-5" >
            <div className="col-md-3">
              <div className="feature-icon mb-3 mx-auto">
                <FaStar className="icon" />
              </div>
              <h5 className="feature-title">PREMIUM QUALITY</h5>
              <p className="feature-text">
                Formulated with scientifically advanced ingredients and rigorous quality control 
                to deliver visible, lasting results for your skin.
              </p>
            </div>

            <div className="col-md-3">
              <div className="feature-icon mb-3 mx-auto">
                <FaShieldAlt className="icon" />
              </div>
              <h5 className="feature-title">CLINICALLY TESTED</h5>
              <p className="feature-text">
                All our products undergo extensive clinical testing to ensure safety, 
                efficacy, and compatibility with all skin types.
              </p>
            </div>

            <div className="col-md-3">
              <div className="feature-icon mb-3 mx-auto">
                <FaShippingFast className="icon" />
              </div>
              <h5 className="feature-title">FAST SHIPPING</h5>
              <p className="feature-text">
              Receive your skincare essentials quickly and reliably, straight to your door.
We ensure every order is packed with care.
              </p>
            </div>

            <div className="col-md-3">
              <div className="feature-icon mb-3 mx-auto">
                <FaHeart className="icon" />
              </div>
              <h5 className="feature-title">CRUELTY FREE</h5>
              <p className="feature-text">
                Committed to ethical beauty. All our products are cruelty-free, vegan-friendly, 
                and never tested on animals.
              </p>
            </div>
          </div>
        </AnimatedOnScroll>
      </div>
    </div>
  );
}

export default Highlights;