import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaWhatsapp } from 'react-icons/fa';
import './Productspage.css';

import product1 from '/src/assets/ban1-removebg-preview.Webp';
import product2 from '/src/assets/ban2-removebg-preview.Webp';
import product3 from '/src/assets/ban3-removebg-preview.Webp';
import product4 from '/src/assets/ban4-removebg-preview.Webp';
import product5 from '/src/assets/ban5-removebg-preview.Webp';
import product6 from '/src/assets/ban6-removebg-preview.Webp';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: 'BB Cream',
      category: 'Others',
      image: product1,
      description: 'Multi-purpose BB cream that provides coverage, sun protection, and skincare.',
      features: ['SPF 30', 'Whitening', 'Wrinkle Care', 'Natural Finish'],
      isNew: true,
      isBestSeller: true
    },
    {
      id: 2,
      name: 'Cleansing Foam',
      category: 'Cleanser',
      image: product2,
      description: 'Gentle foam cleanser that removes impurities without stripping natural oils.',
      features: ['Acne Control', 'Deep Clean', 'pH Balanced', 'Vegan'],
      isNew: false,
      isBestSeller: true
    },
    {
      id: 3,
      name: 'Whitening Toner',
      category: 'Toners',
      image: product4,
      description: 'Brightening toner that evens skin tone and refreshes complexion.',
      features: ['Brightening', 'Hydrating', 'Pore Care', 'Alcohol Free'],
      isBestSeller: true
    },
    {
      id: 4,
      name: 'Whitening Cream',
      category: 'Whitening, Moisturizer', // Fixed: removed space before comma
      image: product3,
      description: 'Intense whitening cream for radiant and even-toned skin.',
      features: ['Whitening', '24h Moisture', 'Non-Greasy', 'Fast Absorbing'],
      isNew: false,
      isBestSeller: true
    },
    {
      id: 5,
      name: 'Wrinkle Spot Cream',
      category: 'Others',
      image: product5,
      description: 'Targeted treatment for wrinkles and fine lines with advanced formula.',
      features: ['Anti-Aging', 'Firming'],
      isNew: false,
      isBestSeller: true
    },
    {
      id: 6,
      name: 'Sheet Mask Pack',
      category: 'Facial',
      image: product6,
      description: 'Hydrating sheet mask with collagen essence for instant glow.',
      features: ['Hydrating', 'Collagen'],
      isNew: true,
      isBestSeller: true
    },
  ];

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'cleanser', name: 'Cleanser' },
    { id: 'facial', name: 'Facial' },
    { id: 'whitening', name: 'Whitening' },
    { id: 'moisturizer', name: 'Moisturizer' },
    { id: 'toners', name: 'Toners' },
    { id: 'others', name: 'Others' }
  ];

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handleCardClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleWishlistClick = (e, productId) => {
    e.stopPropagation();
    console.log(`Added product ${productId} to wishlist`);
  };

  // ✅ Fixed filtering to handle multiple categories
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => {
        const productCategories = product.category.toLowerCase().split(',').map(cat => cat.trim());
        return productCategories.includes(selectedCategory.toLowerCase());
      });

  return (
    <div className="beauty-products">
      {/* Hero Section */}
      <section className="products-hero-section">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h6 className="products-subtitle">ARCH BEAUTY COLLECTION</h6>
              <h1 className="products-hero-title">
                Premium Skincare 
                <span className="highlight"> Products</span>
              </h1>
              <p className="products-hero-text">
                Discover our carefully crafted skincare products designed to enhance your natural beauty. 
                Made with premium ingredients and backed by years of expertise.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Products Section */}
      <section className="products-main-section py-5">
        <Container>
          <Row>
            <Col lg={3}>
              {/* Sidebar Filters */}
              <div className="products-sidebar">
                <h4 className="sidebar-title">Categories</h4>
                <div className="category-filter">
                  {categories.map((category) => (
                    <div key={category.id} className="category-checkbox-item ps-3 mb-sm-3 mb-0">
                      <Form.Check 
                        type="radio"
                        name="category-filter"
                        id={`category-${category.id}`}
                        className="category-checkbox"
                      >
                        <Form.Check.Input 
                          type="radio"
                          name="category-filter"
                          checked={selectedCategory === category.id}
                          onChange={() => handleCategoryChange(category.id)}
                          className="checkbox-input"
                        />
                        <Form.Check.Label className="checkbox-label">
                          <span className="category-name ">{category.name}</span>
                        </Form.Check.Label>
                      </Form.Check>
                    </div>
                  ))}
                </div>
              </div>
            </Col>

            <Col lg={9}>
              {/* Products Count */}
              <div className="products-count mb-4">
                <p className="count-text">
                  Showing {filteredProducts.length} of {products.length} products
                  {selectedCategory !== 'all' && (
                    <span className="filter-indicator">
                      • Filtered by {categories.find(cat => cat.id === selectedCategory)?.name}
                    </span>
                  )}
                </p>
              </div>

              {/* Products Grid */}
              <Row className="g-4">
                {filteredProducts.map((product) => (
                  <Col key={product.id} lg={4} md={6}>
                    <Card 
                      className="product-card h-100 clickable-card"
                      onClick={() => handleCardClick(product.id)}
                    >
                      <div className="product-image-container">
                        <Card.Img 
                          variant="top" 
                          src={product.image} 
                          className="product-image"
                          alt={product.name}
                        />
                        <div className="product-badges">
                          {product.isBestSeller && <Badge className="badge-bestseller">BESTSELLER</Badge>}
                        </div>
                        <div className="product-actions">
                          <button 
                            className="action-btn wishlist-btn"
                            onClick={(e) => handleWishlistClick(e, product.id)}
                          >
                            <FaHeart />
                          </button>
                        </div>
                      </div>
                      
                      <Card.Body className="product-card-body d-flex flex-column">
                        <div className="product-category text-center">
                          {product.category.split(',')[0]} {/* Show only first category */}
                        </div>
                        <Card.Title className="product-title text-center">{product.name}</Card.Title>
                        <Card.Text className="product-description">
                          {product.description}
                        </Card.Text>
                  
                        <div className="product-features text-center">
                          {product.features.slice(0, 2).map((feature, index) => (
                            <span key={index} className="feature-tag">#{feature}</span>
                          ))}
                        </div>

                        <div className="product-actions-bottom mt-auto">
                          <div className="text-center mt-2">
                            <div 
                              className="view-details-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCardClick(product.id);
                              }}
                            >
                              View Details
                            </div>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>

              {/* No Products Message */}
              {filteredProducts.length === 0 && (
                <div className="no-products text-center py-5">
                  <h5>No products found</h5>
                  <p>Try selecting a different category</p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => setSelectedCategory('all')}
                  >
                    Show All Products
                  </button>
                </div>
              )}
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="products-cta-section py-5">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h2 className="cta-title">Need Help Choosing Products?</h2>
              <p className="cta-text">
                Get personalized recommendations and professional advice.
              </p>
              <div className="cta-buttons">
                <a href="https://wa.me/971504776120" className="cta-btn whatsapp-cta">
                  <FaWhatsapp className="me-2" />
                  Chat on WhatsApp
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Products;