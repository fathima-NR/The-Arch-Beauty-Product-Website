import React from 'react';
import { Link } from 'react-router-dom';
import './Aboutus.css';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaLeaf, FaFlask, FaAward, FaHeart, FaUsers, FaGlobe, FaRecycle, FaShieldAlt, FaRocket } from 'react-icons/fa';

// Import images
import aboutHero from "/src/assets/freepik__portrait-of-a-woman-with-perfect-skin-touching-her__372.Webp";
import AnimatedOnScroll from '../Components/AnimatedOnScroll';

function AboutPage() {
  return (
    <div className="about-page" style={{overflow:"hidden"}}>
      {/* Hero Section */}
           {/* Hero Section */}
      <section className="contact-hero-section">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center pb-4">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <h6 className="contact-subtitle">OUR STORY</h6>
              </AnimatedOnScroll>
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <h1 className="contact-hero-title">
                  Welcome to
            <span className="highlight"> Arch Beauty</span>
                </h1>
              </AnimatedOnScroll>
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
               <p className="contact-hero-text">
  Discover the perfect harmony of science and nature with our premium Korean skincare collections 
  and glow naturally.
</p>
              </AnimatedOnScroll>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="about-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <AnimatedOnScroll animation={{ opacity: 1, x: 3 }}>
                <h6 className="hero-subtitle">OUR STORY</h6>
                <h1 className="hero-title">
                  Beauty That Begins <span className="hero-highlight">With You</span>
                </h1>
                <div className="hero-description">
                  <p>
                    Our journey began with a simple question: What if skincare could be both 
                    deeply effective and genuinely kind — to your skin and your well-being?
                  </p>
                  <p>
                    As an authorized distributor of premium skincare products made in South Korea, 
                    we are honored to bring you formulations that embody excellence, integrity, and 
                    care. Every product we offer reflects our dedication to visible results, 
                    sustainable practices, and the belief that true beauty begins with confidence 
                    and radiates outward.
                  </p>
                  <p>
                    We believe in beauty that begins with you and goes beyond you — creating 
                    a ripple effect of confidence and self-care that touches every aspect of life.
                  </p>
                </div>
              </AnimatedOnScroll>
            </div>
            <div className="col-lg-6">
              <AnimatedOnScroll animation={{ opacity: 1, x: 3 }}>
                <div className="hero-image-container">
                  <img src={aboutHero} alt="Arch Beauty Story" className="hero-image" />
                  <div className="image-overlay-teal"></div>
                </div>
              </AnimatedOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision-section">
        <div className="container">
          <div className="row">
             <h6 className="hero-subtitle text-center">OUR MISSION & VISION</h6>
          <h2 className="hero-title text-center">
            Guiding Principles <span className="arch-highlight">For The Future</span>
          </h2>
          <p className="section-description text-center">
            Our mission and vision are the foundation of everything we do at <br /> Arch Beauty.
          </p>
            <div className="col-lg-6">
              
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="mission-card" >
                  <FaHeart className="mission-icon" />
                  <h3>Our Mission</h3>
                  <p>
                    At Arch Beauty, our mission is to harmonize science and nature to create 
                    skincare that's effective, gentle, and sustainable. As a distributor of 
                    premium skincare, we empower individuals to embrace their natural beauty 
                    with confidence and care — because true beauty begins with you and goes beyond you.
                  </p>
                </div>
              </AnimatedOnScroll>
            </div>
            <div className="col-lg-6">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="vision-card">
                  <FaGlobe className="vision-icon" />
                  <h3>Our Vision</h3>
                  <p>
                    To inspire a global community where science, nature, and self-care come 
                    together — redefining beauty as confidence, balance, and authenticity. 
                    We envision a world where everyone feels empowered to embrace their natural 
                    beauty through innovative, sustainable skincare solutions.
                  </p>
                </div>
              </AnimatedOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
            <h6 className="hero-subtitle text-center">OUR COMMITMENT</h6>
            <h2 className="hero-title text-center">Core Values That <span className="arch-highlight">Define Us </span></h2>
            <p className="section-description text-center">
              These principles guide every decision we make and every product we distribute.
            </p>
          </AnimatedOnScroll>

          <div className="row g-4">
            <div className="col-md-4">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="value-card">
                  <div className="value-icon">
                    <FaShieldAlt />
                  </div>
                  <h4>Integrity</h4>
                  <p>
                    We stand for honesty, transparency, and authenticity — in every partnership 
                    we build, every product we represent, and every promise we make.
                  </p>
                </div>
              </AnimatedOnScroll>
            </div>
            <div className="col-md-4">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="value-card">
                  <div className="value-icon">
                    <FaRocket />
                  </div>
                  <h4>Innovation</h4>
                  <p>
                    We collaborate with forward-thinking brands that blend science and nature, 
                    ensuring our customers have access to the latest advancements in skincare.
                  </p>
                </div>
              </AnimatedOnScroll>
            </div>
            <div className="col-md-4">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="value-card">
                  <div className="value-icon">
                    <FaLeaf />
                  </div>
                  <h4>Sustainability</h4>
                  <p>
                    We are committed to promoting responsible beauty by partnering with brands 
                    that prioritize ethical sourcing, eco-conscious packaging, and environmental care.
                  </p>
                </div>
              </AnimatedOnScroll>
            </div>
            <div className="col-md-6">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="value-card">
                  <div className="value-icon">
                    <FaAward />
                  </div>
                  <h4>Excellence</h4>
                  <p>
                    We uphold the highest standards in every aspect of our distribution — from 
                    product selection to customer experience — ensuring trust and satisfaction.
                  </p>
                </div>
              </AnimatedOnScroll>
            </div>
            <div className="col-md-6">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <div className="value-card">
                  <div className="value-icon">
                    <FaUsers />
                  </div>
                  <h4>Empowerment</h4>
                  <p>
                    We believe beauty is personal and transformative. Through our curated 
                    collections, we empower individuals to embrace skincare that inspires confidence.
                  </p>
                </div>
              </AnimatedOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
              <h2>Ready to Experience Arch Beauty?</h2>
              <p>
                Discover the perfect harmony of science and nature with our premium Korean skincare 
                collections. Join our community and embrace beauty that begins with you.
              </p>
              <div className="cta-buttons">
                <Link to="/Our-products" className="btn btn-primary1">
                  Shop Our Products
                </Link>
                <Link to="/Contact-Us" className="btn btn-outline1">
                  Get In Touch
                </Link>
              </div>
            </AnimatedOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;