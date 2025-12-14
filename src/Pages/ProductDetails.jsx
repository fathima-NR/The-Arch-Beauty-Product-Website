import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Tabs, Tab, Form } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { FaStar, FaWhatsapp, FaShoppingCart, FaShare, FaTruck,FaShieldAlt, FaAllergies, FaHeart, FaBan, FaLeaf, FaGem } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './ProductDetails.css';

// Import product images
import product1 from '/src/assets/ban1-removebg-preview.Webp';
import product2 from '/src/assets/BB Cream for Whitening.Webp';
import product3 from '/src/assets/ban2-removebg-preview.Webp';
import product4 from '/src/assets/Cleansing Foam.Webp';
import product5 from '/src/assets/Whitening & Wrinkle Spot Cream.Webp';
import product6 from '/src/assets/ban5-removebg-preview.Webp';
import product7 from '/src/assets/Collagen Essence White & Wrinkle Sheet Mask (1).webp';
import product8 from '/src/assets/ban6-removebg-preview.Webp';
import product9 from '/src/assets/ban3-removebg-preview.Webp';
import product10 from '/src/assets/Intense Whitening Cream.Webp';
import product11 from '/src/assets/ban4-removebg-preview.Webp';
import product12 from '/src/assets/Intense Whitening Toner.Webp';
import ProductSlider from '../Components/Slider';

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Complete product data with usage instructions
  const products = [
    {
      id: 1,
      name: 'BB CREAM FOR WHITENING',
      category: 'Makeup & Protection',
      price: 'AED 89',
      originalPrice: 'AED 120',
      images: [product1, product2],
      description: 'A lightweight, all-in-one beauty balm that evens out skin tone, conceals imperfection, and provides whitening benefits.',
      fullDescription: 'Our multi-functional BB cream combines makeup coverage with skincare benefits. This lightweight formula evens out skin tone, conceals imperfections, and provides whitening benefits while serving as the perfect daily makeup base. Enriched with Morus Alba, Multi EX BSASM, Kerasgen, Niacinamide, Collagen, and Snail Oil, it gives you a natural, flawless glow with skincare advantages.',
      features: ['Lightweight', 'Even Coverage', 'Whitening', 'Natural Finish', 'Skincare Benefits'],
      benefits: [
        'Morus Alba (White Mulberry) Extract: Rich in antioxidants that help neutralize free radicals and protect against oxidative stress. Inhibits melanin production for brightening and reducing hyperpigmentation',
        'Multi EX BSASM: Patented blend of 7 botanical extracts offering anti-inflammatory, antioxidant, and skin-soothing properties',
        'Kerasgen: Helps improve skin elasticity and firmness by stimulating collagen and elastin production. Has wound-healing and anti-inflammatory properties',
        'Niacinamide (Vitamin B3): Brightens skin tone, helps fade dark spots and hyperpigmentation, strengthens the skin barrier and minimizes pores',
        'Collagen: Reduces the appearance of wrinkles and fine lines, promoting a more youthful and plumper complexion',
        'Snail Oil/Mucin: Rich in hyaluronic acid, allantoin, glycolic acid, and peptides. Known for moisturizing, wound-healing, and anti-inflammatory properties'
      ],
      usage: [
        "Dab a small amount of the product on your chin, forehead, nose bridge and under your eyes.",
        "Pat in a light way while going through each section of your face.",
        "Blend evenly for a natural, flawless finish.",
        "Can be used as a standalone product or as a makeup base."
      ],
      isNew: false,
      isBestSeller: true,
      inStock: true,
      sku: 'ABB-BB005',
      size: '50ml'
    },
    {
      id: 2,
      name: 'CLEANSING FOAM',
      category: 'Cleanser',
      price: 'AED 75',
      originalPrice: 'AED 95',
      images: [product3, product4],
      description: 'A gentle yet powerful cleanser that removes dirt, oil and make-up up to 3rd deep layers without stripping the skin\'s natural moisture.',
      fullDescription: 'Our premium cleansing foam is specially formulated to deeply cleanse your skin while maintaining its natural moisture barrier. Enriched with plant-based ingredients like Rose Water, Green Tea Extract, Niacinamide, and Sciadopitys Verticillata Root Extract, it leaves your skin fresh, soft and ready to absorb skincare products more effectively. Perfect for all skin types, it controls excess oil while keeping skin balanced and refreshed.',
      features: ['Deep Cleansing', 'Makeup Removal', 'Oil Control', 'Hydrating', 'Gentle Formula', 'Plant-Based Ingredients'],
      benefits: [
        'Rose Water: Soothes irritation, calms redness, and hydrates for a healthy glow',
        'Green Tea Extract: Rich in antioxidants to protect skin from free radicals and premature aging',
        'Niacinamide (Vit.B3): Brightens skin tone, helps fade dark spots and hyperpigmentation, strengthens the skin barrier and minimizes pores',
        'Sciadopitys Verticillata Root Extract: Anti-inflammatory and nourishing; helps reduce redness and improve skin resilience'
      ],
      usage: [
        "Wet face with water.",
        "Apply a small amount on fingertips and mix with little water.",
        "Massage on your face in a circular motion.",
        "Start from the inner part of your face going outwards.",
        "Rinse thoroughly with water."
      ],
      isNew: true,
      isBestSeller: true,
      inStock: true,
      sku: 'ABB-CF001',
      size: '150ml'
    },
    {
      id: 3,
      name: 'INTENSE WHITENING TONER',
      category: 'Toner',
      price: 'AED 82',
      originalPrice: 'AED 105',
      images: [product11, product12],
      description: 'Hydrates, tightens pores, and helps even out skin tone while fading dark spots. Preps skin for better product absorption.',
      fullDescription: 'This advanced whitening toner is formulated to deliver intense hydration while targeting uneven skin tone and dark spots. With a powerful blend of Neofinetia Falcata Callus Extract, Hyaluronic Acid, Collagen, Allantoin, Centella Asiatica Extract, Niacinamide, and Green Tea Extract, it prepares your skin to better absorb subsequent skincare products while providing a radiant, youthful glow with regular use.',
      features: ['Hydrating', 'Pore Tightening', 'Skin Brightening', 'Dark Spot Reduction', 'Antioxidant Protection'],
      benefits: [
        'Neofinetia Falcata Callus Extract: Rich in antioxidants that protect skin from environmental stress, promote cell renewal, and help maintain a youthful, radiant appearance',
        'Hyaluronic Acid: Deeply hydrates and locks in moisture, improving skin plumpness and reducing the appearance of fine lines',
        'Collagen: Helps improve skin elasticity, firmness, and smoothness for a more supple complexion',
        'Allantoin: Soothes irritation, promotes skin healing and supports gentle exfoliation for smoother texture',
        'Centella Asiatica Extract: Calms inflammation, strengthens the skin barrier, and promotes faster skin repair',
        'Niacinamide (Vit.B3): Brightens skin tone, helps fade dark spots and hyperpigmentation, strengthens the skin barrier and minimizes pores'
      ],
      usage: [
        "Put 3 drops in a cotton pad or cotton ball.",
        "Apply first under the eye area going outward.",
        "Proceed to the nose bridge making a way upwards then outwards again.",
        "Lastly proceed to the chin and make a circular motion outward.",
        "Use twice daily after cleansing."
      ],
      isNew: true,
      isBestSeller: true,
      inStock: true,
      sku: 'ABB-IWT002',
      size: '200ml'
    },
    {
      id: 4,
      name: 'INTENSE WHITENING CREAM',
      category: 'Moisturizer',
      price: 'AED 89',
      originalPrice: 'AED 110',
      images: [product9,product10],
      description: 'A powerful brightening cream that targets pigmentation, melasma, and dullness while moisturizing deeply.',
      fullDescription: 'Our intense whitening cream is specially formulated to combat pigmentation, melasma, and skin dullness. Enriched with Centella Asiatica, Rosemary, Chamomile Flower Extract, and Green Tea Extract, it works gradually to reveal a smoother, more even complexion while providing deep moisture and antioxidant protection.',
      features: ['Brightening', 'Anti-Pigmentation', 'Deep Moisturizing', 'Anti-Aging', 'Soothing'],
      benefits: [
        'Centella Asiatica or Gotu Kola: Widely applied for acne treatment, healing burns, scars and stretch marks remover. It has anti-aging & anti-wrinkle properties including psoriasis, scleroderma & acne. Rich in antioxidant and anti-inflammatory properties',
        'Rosemary: A true multitasker ingredient that contains potent antioxidant, good source of vital nutrients for skin like iron, calcium and vitamin B6, which essential for a healthy, glowing complexion',
        'Chamomile Recutita (Matricaria) Flower Extract: It has soothing and calming effect, which helps to reduce redness, irritation, and inflammation. It also possesses antioxidant properties, protecting the skin from environmental damage',
        'Camellia Sinensis (Green Tea Extract): Provides antioxidant protection, reduces redness, and helps control excess oil'
      ],
      usage: [
        "Dab a small amount of the cream to your forehead, nose bridge, chin and under your eyes.",
        "Spread and massage evenly on the face using upward circular motions.",
        "Focus on areas with pigmentation or uneven skin tone.",
        "Use morning and night for best results."
      ],
      isNew: false,
      isBestSeller: true,
      inStock: true,
      sku: 'ABB-IWC003',
      size: '50ml'
    },
    {
      id: 5,
      name: 'WHITE AND WRINKLE SPOT CREAM',
      category: 'Treatment',
      price: 'AED 95',
      originalPrice: 'AED 120',
      images: [product6,product5],
      description: 'Designed to combat stubborn dark spots, fine lines, and wrinkles. This spot treatment is fast-absorbing and targets specific areas to restore skin clarity and youthful texture.',
      fullDescription: 'This advanced spot treatment is specifically designed to target stubborn dark spots, fine lines, and wrinkles. Formulated with Tea Tree Oil, Niacinamide, Adenosine, Multi EX BSASM, Keratin, Collagen, and Snail Oil, it works to restore skin clarity and youthful texture with its fast-absorbing formula that targets specific areas of concern.',
      features: ['Spot Treatment', 'Wrinkle Reduction', 'Fast Absorbing', 'Anti-Aging', 'Skin Clarifying'],
      benefits: [
        'Tea Tree Oil: Primarily known for its antimicrobial and anti-inflammatory properties, making it effective against acne and other skin infections',
        'Niacinamide (Vitamin B3): Brightens skin tone, helps fade dark spots and hyperpigmentation, strengthens the skin barrier and minimizes pores. Reduces trans epidermal water loss (TEWL) and improving hydration',
        'Adenosine: Promotes collagen and elastin production, leading to firmer and more youthful-looking skin',
        'Multi EX BSASM: This patented blend of 7 botanical extracts (Centella, Tea, Chamomile, Licorice, Rosemary, Skullcap, and Japanese Knotweed) offers anti-inflammatory, antioxidant, and skin-soothing properties',
        'Kerasgen (Keratin): Helps improve skin elasticity and firmness by stimulating collagen and elastin production. Also has wound-healing and anti-inflammatory properties',
        'Collagen: Reduces the appearance of wrinkles and fine lines, promoting a more youthful and plumper complexion',
        'Snail Oil/Mucin: Rich in hyaluronic acid, allantoin, glycolic acid, and peptides. Known for moisturizing, wound-healing, and anti-inflammatory properties'
      ],
      usage: [
        "Dab a small amount of the White & wrinkle spot cream on your forehead, nose bridge, chin and under your eyes.",
        "Spread and massage evenly on the face, focusing on problem areas.",
        "Can be used as a spot treatment on specific dark spots or wrinkles.",
        "Apply twice daily for optimal results."
      ],
      isNew: true,
      isBestSeller: true,
      inStock: true,
      sku: 'ABB-WWS004',
      size: '30ml'
    },
    {
      id: 6,
      name: 'COLLAGEN ESSENCE WHITE & WRINKLE SHEET MASK',
      category: 'Mask',
      price: 'AED 25',
      originalPrice: 'AED 35',
      images: [product8,product7],
      description: 'A deeply hydrating sheet mask soaked in collagen & whitening essence targeting dryness, dullness, and fine lines.',
      fullDescription: 'Experience instant rejuvenation with our collagen essence sheet mask. Soaked in a potent blend of collagen and whitening essence, this mask targets dryness, dullness, and fine lines to revive tired skin and deliver a youthful, radiant glow in just 15-20 minutes. Formulated with Phellinus Linteus Extract, Snail Oil, Niacinamide, Collagen, Coenzyme Q10, and Multi EX BSASM for comprehensive skincare benefits.',
      features: ['Deep Hydration', 'Brightening', 'Anti-Aging', 'Quick Results', 'Skin Revitalizing'],
      benefits: [
        'Phellinus Linteus Extract: Rich in bioactive compounds like triterpenoids with anti-inflammatory and antioxidant properties',
        'Snail Oil/Mucin: Rich in hyaluronic acid, allantoin, glycolic acid, and peptides. Known for moisturizing, wound-healing, and anti-inflammatory properties',
        'Niacinamide (Vitamin B3): Brightens skin tone, helps fade dark spots and hyperpigmentation, strengthens the skin barrier and minimizes pores',
        'Collagen: Reduces the appearance of wrinkles and fine lines, promoting a more youthful and plumper complexion',
        'Coenzyme Q10 (CoQ10): Powerful antioxidant that protects the skin from damage caused by free radicals. Supports cellular energy production and promotes collagen and elastin production',
        'Multi EX BSASM: Patented blend of 7 botanical extracts offering anti-inflammatory, antioxidant, and skin-soothing properties'
      ],
      usage: [
        "After cleansing your face, apply the sheet mask directly to your face.",
        "Gently adjust the mask to fit your facial contours properly.",
        "Leave it for 10-20 minutes.",
        "Remove the mask and gently pat the remaining essence into your skin.",
        "Do not rinse your face after removing the mask. Let your skin absorb the essence overnight.",
        "Use 2-3 times per week for best results."
      ],
      isNew: true,
      isBestSeller: true,
      inStock: true,
      sku: 'ABB-CM006',
      size: '1 mask (30ml essence)'
    }
  ];

  const product = products.find(p => p.id === parseInt(id)) || products[0];
  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  const handleQuantityChange = (value) => {
    if (value >= 1 && value <= 10) {
      setQuantity(value);
    }
  };

  const addToCart = () => {
    console.log(`Added ${quantity} of ${product.name} to cart`);
  };

  return (
    <div className="arch-product-detail">
      {/* Product Main Section */}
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
      
      <section className="arch-product-main-section py-5">
        <Container>
          <Row className="g-5">
            {/* Product Images */}
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="arch-product-gallery">
                  <div className="arch-main-image-container">
                    <img 
                      src={product.images[selectedImage]} 
                      alt={product.name}
                      className="arch-main-product-image"
                    />
                    <div className="arch-product-badges">
                    
                      {product.isBestSeller && <Badge className="arch-badge-bestseller">BESTSELLER</Badge>}
                    </div>
                    <div className="arch-image-overlay">
                      <div className="arch-overlay-content">
                        <h5>Premium Quality</h5>
                       
                      </div>
                    </div>
                  </div>
                  <div className="arch-image-thumbnails">
                    {product.images.map((image, index) => (
                      <div 
                        key={index}
                        className={`arch-thumbnail ${selectedImage === index ? 'arch-thumbnail-active' : ''}`}
                        onClick={() => setSelectedImage(index)}
                      >
                        <img src={image} alt={`${product.name} ${index + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Col>

            {/* Product Info */}
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="arch-product-info">
                  <div className="arch-product-category">{product.category}</div>
                  <h1 className="arch-product-title">{product.name}</h1>
                  
                  <p className="arch-product-description">{product.description}</p>

                {/* Trust Features */}
<div className="arch-trust-features mt-4">
  <div className="arch-trust-item">
    <div className="arch-trust-icon">
      <FaShieldAlt /> {/* You may need to import this icon */}
    </div>
    <div className="arch-trust-content">
      <strong>Hypo Allergenic</strong>
    </div>
  </div>
  <div className="arch-trust-item">
    <div className="arch-trust-icon">
      <FaLeaf /> {/* Reusing the leaf icon for vegan */}
    </div>
    <div className="arch-trust-content">
      <strong>Vegan Friendly</strong>
    </div>
  </div>
  <div className="arch-trust-item">
    <div className="arch-trust-icon">
      <FaHeart /> {/* You may need to import this icon */}
    </div>
    <div className="arch-trust-content">
      <strong>Cruelty Free</strong>
    </div>
  </div>
  <div className="arch-trust-item">
    <div className="arch-trust-icon">
      <FaBan /> {/* You may need to import this icon */}
    </div>
    <div className="arch-trust-content">
      <strong>No Harmful Chemicals</strong>
    </div>
  </div>
</div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Product Details Tabs */}
      <section className="arch-product-tabs-section py-5">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="arch-tabs-container">
              <div className="arch-tabs-header">
                <h2 className="arch-section-title mb-5">Product <span className="arch-highlight">Details </span> </h2>
                <div className="arch-tabs-navigation">
                  {['description', 'howToUse', 'benefits'].map(tab => (
                    <button
                      key={tab}
                      className={`arch-tab-btn ${activeTab === tab ? 'arch-tab-active' : ''}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab === 'howToUse' ? 'How to Use' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="arch-tab-content">
                {activeTab === 'description' && (
                  <div className="arch-tab-panel">
                    <h3 className="arch-tab-title" style={{fontFamily:"poppins"}}>About This Product</h3>
                    <p className="arch-product-full-desc">{product.fullDescription}</p>
                    
                
                  </div>
                )}

                {activeTab === 'howToUse' && (
                  <div className="arch-tab-panel">
                    <h3 className="arch-tab-title" style={{fontFamily:"poppins"}}>How to Use</h3>
                    <p>Follow these simple steps for optimal results:</p>
                    <div className="arch-benefits-detailed">
                      {product.usage.map((step, index) => (
                        <div key={index} className="arch-benefit-detailed-item">
                          <div className="arch-benefit-detailed-icon arch-step-number">{index + 1}</div>
                          <div className="arch-benefit-detailed-content">
                            <span>{step}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                  
                  </div>
                )}

                {activeTab === 'benefits' && (
                  <div className="arch-tab-panel">
                    <h3 className="arch-tab-title" style={{fontFamily:"poppins"}}>Key Benefits</h3>
                    <p>Discover the powerful benefits of our active ingredients:</p>
                    <div className="arch-benefits-detailed">
                      {product.benefits.map((benefit, index) => (
                        <div key={index} className="arch-benefit-detailed-item">
                          <div className="arch-benefit-detailed-icon arch-benefit-icon">
                            <FaGem />
                          </div>
                          <div className="arch-benefit-detailed-content">
                            <span>{benefit}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
 
      <ProductSlider/>
    </div>
  );
};

export default ProductDetail;