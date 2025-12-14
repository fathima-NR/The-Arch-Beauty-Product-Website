import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp, FaLeaf, FaFlask, FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import AnimatedOnScroll from '/src/Components/AnimatedOnScroll';
import './ContactUs.css';

const Contactus = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [showAlert, setShowAlert] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create the WhatsApp message with form data
    const whatsappMessage = `Hello Arch Beauty!%0A%0A*New Contact Form Submission*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Subject:* ${formData.subject}%0A*Message:* ${formData.message}%0A%0A_Please get back to me as soon as possible._`;
    
    // WhatsApp number (replace with your actual number)
    const whatsappNumber = '971589702107'; // Remove the + sign
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
    
    // Show success message
    setShowAlert(true);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    
    setTimeout(() => setShowAlert(false), 5000);
  };

  return (
    <div className="beauty-contact-us">
      {/* Hero Section */}
      <section className="contact-hero-section">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center pb-4">
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <h6 className="contact-subtitle">CONNECT WITH US</h6>
              </AnimatedOnScroll>
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <h1 className="contact-hero-title">
                  Get In Touch With 
                  <span className="highlight"> Arch Beauty</span>
                </h1>
              </AnimatedOnScroll>
              <AnimatedOnScroll animation={{ opacity: 1, y: 30 }}>
                <p className="contact-hero-text">
                  We're here to help you achieve radiant, healthy skin. Reach out for product inquiries or
                 wholesale opportunities.
                </p>
              </AnimatedOnScroll>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main-section py-5">
        <Container>
          <Row className="g-5 align-items-start py-5">
            {/* Left Side - Company Details */}
            <Col lg={6}>
              <AnimatedOnScroll animation={{ opacity: 1, x:0 }}>
                <div className="company-details-wrapper ">
                  {/* Contact Information */}
                  <div className="contact-info-main">
                    <h3 className="info-title-main">Contact Details</h3>
                    <div className="contact-info-list-main">
                      <div className="contact-info-item-main">
                        <div className="contact-icon-main">
                          <FaPhone />
                        </div>
                        <div className="contact-details-main">
                          <h5>Phone & WhatsApp</h5>
                          <a href="tel:+971589702107" className="contact-link-main">
                            +971 58 970 2107                       
                          </a>
                          <span className="contact-note">Available 24/7</span>
                        </div>
                      </div>

                      <div className="contact-info-item-main">
                        <div className="contact-icon-main">
                          <FaEnvelope />
                        </div>
                        <div className="contact-details-main">
                          <h5>Email Address</h5>
                          <a href="mailto:archbeauty1@gmail.com" className="contact-link-main">
                            archbeauty1@gmail.com
                          </a>
                          <a href="mailto:info@thearchbeauty.com" className="contact-link-main d-block mt-1">
                            info@thearchbeauty.com
                          </a>
                          <span className="contact-note">Reply within 2 hours</span>
                        </div>
                      </div>

                      <div className="contact-info-item-main">
                        <div className="contact-icon-main">
                          <FaMapMarkerAlt />
                        </div>
                        <div className="contact-details-main">
                          <h5>Our Location</h5>
                          <p>Dubai, United Arab Emirates</p>
                         
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="quick-actions-main mt-4">
                    <h5>Quick Connect</h5>
                    <div className="action-buttons-main">
                      <a href="https://wa.me/971589702107" className="action-btn-main whatsapp-main">
                        <FaWhatsapp className="me-2" />
                        WhatsApp Now
                      </a>
                      <a href="tel:+971589702107" className="action-btn-main call-main">
                        <FaPhone className="me-2" />
                        Call Instantly
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedOnScroll>
            </Col>

            {/* Right Side - Contact Form */}
            <Col lg={6}>
              <AnimatedOnScroll animation={{ opacity: 1, x: 0 }}>
                <Card className="beauty-contact-card pb-5 pb-md-0">
                  <Card.Body className="p-4 p-md-5">
                    <div className="form-header text-center mb-4">
                      <h3 className="form-title">Send Us a Message</h3>
                      <p className="form-subtitle">We'll get back to you within 24 hours</p>
                    </div>
                    
                    {showAlert && (
                      <Alert variant="success" className="beauty-alert">
                        <FaHeart className="me-2" />
                        Thank you for your message! We're redirecting you to WhatsApp to complete your inquiry.
                      </Alert>
                    )}

                    <Form onSubmit={handleSubmit}>
                      <Row className="g-3">
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="form-label">Full Name *</Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="beauty-form-control"
                              placeholder="Enter your full name"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="form-label">Email Address *</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="beauty-form-control"
                              placeholder="Enter your email"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="form-label">Phone Number</Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="beauty-form-control"
                              placeholder="Enter your phone number"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="form-label">Subject *</Form.Label>
                            <Form.Select 
                              name="subject"
                              value={formData.subject}
                              onChange={handleChange}
                              required
                              className="beauty-form-control"
                            >
                              <option value="">Select a subject</option>
                              <option value="Product Inquiry">Product Inquiry</option>
                              <option value="Wholesale Order">Wholesale Order</option>
                              <option value="Partnership">Partnership</option>
                              <option value="Other">Other</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Form.Group className="mb-4">
                            <Form.Label className="form-label">Message *</Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={5}
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              required
                              className="beauty-form-control"
                              placeholder="Your Messages"
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Button type="submit" className="beauty-btn-primary1 w-100 py-3">
                            <FaWhatsapp className="me-2" />
                            Send via WhatsApp
                          </Button>
                        </Col>
                      </Row>
                    </Form>
                  </Card.Body>
                </Card>
              </AnimatedOnScroll>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Contactus;