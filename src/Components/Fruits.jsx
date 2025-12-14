import React from 'react';
import { Link } from 'react-router-dom';
import './Fruits.css';
import aboutImage from "/src/assets/freepik__portrait-of-a-woman-with-perfect-skin-touching-her__98515.Webp";
import AnimatedOnScroll from './AnimatedOnScroll';
import { FaLeaf, FaFlask, FaAward, FaHeart } from 'react-icons/fa';

function AboutUs1() {
  return (
    <section className="arch-about-section">
      <div className="container">
        <div className="row align-items-center">
          {/* Image Section */}
          <div className="col-lg-6">
            <AnimatedOnScroll animation={{ opacity: 1, x: 2 }}>
              <div className="arch-about-image-container">
                <img 
                  src={aboutImage} 
                  alt="Arch Beauty Skincare" 
                  className="arch-about-main-image"
                />
                <div className="arch-image-overlay"></div>
                
              
              
              </div>
            </AnimatedOnScroll>
          </div>

          {/* Content Section */}
          <div className="col-lg-6">
            <div className="arch-about-content">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <h6 className="arch-about-subtitle">ABOUT ARCH BEAUTY</h6>
              </AnimatedOnScroll>
              
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <h2 className="arch-about-title">
                  Where Science Meets 
                  <span className="arch-highlight"> Natural Beauty</span>
                </h2>
              </AnimatedOnScroll>

              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <p className="arch-about-description">
                    At Arch Beauty, we believe skincare is about confidence, not just care. As authorized distributors 
      of premium South Korean skincare, we combine natural purity with scientific excellence to deliver 
      visible results. Our products are designed to be both deeply effective and genuinely kind to your skin, 
      helping you radiate beauty that begins from within.
                </p>
              </AnimatedOnScroll>

              {/* Features List */}
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="arch-about-features">
                  <div className="arch-feature-item">
                    <div className="arch-feature-icon">
                      <FaFlask />
                    </div>
                    <div className="arch-feature-text">
                      <h5>Scientifically Advanced</h5>
                      <p>Clinically tested formulas backed by research</p>
                    </div>
                  </div>

                  <div className="arch-feature-item">
                    <div className="arch-feature-icon">
                      <FaLeaf />
                    </div>
                    <div className="arch-feature-text">
                      <h5>Natural Ingredients</h5>
                      <p>Pure, sustainable, and ethically sourced</p>
                    </div>
                  </div>

                  <div className="arch-feature-item">
                    <div className="arch-feature-icon">
                      <FaHeart />
                    </div>
                    <div className="arch-feature-text">
                      <h5>Cruelty Free</h5>
                      <p>Never tested on animals</p>
                    </div>
                  </div>
                </div>
              </AnimatedOnScroll>

              {/* CTA Buttons */}
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="arch-about-actions">
                  <Link to="/About-Us" className="arch-btn arch-btn-primary">
                    Our Story
                  </Link>
                  <Link to="/Our-products" className="arch-btn arch-btn-outline">
                    Shop Products
                  </Link>
                </div>
              </AnimatedOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs1;