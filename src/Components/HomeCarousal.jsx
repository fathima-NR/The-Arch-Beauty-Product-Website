import React from "react";
import { Carousel } from "react-bootstrap";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Homecarousal.css";
import AnimatedOnScroll from "./AnimatedOnScroll";

// ✅ Import your product images
import mask from "/src/assets/ban6-removebg-preview.Webp";     
import cream from "/src/assets/ban5-removebg-preview.Webp";   
import whitening from "/src/assets/ban3-removebg-preview.webp"; 
import foamCleansing from "/src/assets/ban2-removebg-preview.Webp";
import bbCream from "/src/assets/ban4-removebg-preview.Webp";
import whiteningToner from "/src/assets/ban1-removebg-preview.Webp";

const carouselData = [
  {
    title: "Collagen Essence Sheet Mask",
    text: "Revitalize your skin with intense hydration and collagen essence. Designed to smooth fine lines and restore your skin's youthful glow — hypoallergenic and cruelty-free.",
    image: mask,
    alt: "Collagen Essence Mask",
    bgClass: "slide-mask",
  },
  {
    title: "White & Wrinkle Spot Cream",
    text: "Target dark spots and wrinkles with this advanced whitening formula. Infused with Niacinamide and Tea Tree Oil to brighten, soothe, and protect your skin barrier.",
    image: cream,
    alt: "White & Wrinkle Spot Cream",
    bgClass: "slide-cream",
  },
  {
    title: "Intense Whitening Cream",
    text: "Experience the power of deep nourishment and skin clarity. Our rich, non-greasy cream enhances luminosity while reducing pigmentation for radiant confidence.",
    image: whitening,
    alt: "Intense Whitening Cream",
    bgClass: "slide-whitening",
  },
  {
    title: "Intense Whitening Toner",
    text: "Refresh and brighten your skin with our intense whitening toner. Part of our White & Wrinkle line, this toner helps even skin tone while providing essential hydration.",
    image: bbCream,
    alt: "BB Cream for Whitening",
    bgClass: "slide-whitening",
  },
  {
    title: "BB Cream for Whitening",
    text: "Multi-purpose BB cream that whitens, reduces wrinkles, and protects your skin. Infused with natural extracts and free from harmful chemicals. Suitable for all skin types.",
    image: whiteningToner,
    alt: "Intense Whitening Toner",
    bgClass: "slide-toner",
  },
   {
    title: "Cleansing Foam",
    text: "Gentle yet effective foam cleanser for acne-prone skin. Hypoallergenic, vegan friendly, and free from harmful chemicals. Perfect for all skin types in our Acne & Whitening line.",
    image: foamCleansing,
    alt: "Cleansing Foam",
    bgClass: "slide-foam",
  },
];

function BeautyCarousel() {
  return (
    <Carousel
      fade
      interval={1500}
      controls={false}
      indicators={false}
      wrap
      touch
      keyboard
    >
      {carouselData.map((item, index) => (
        <Carousel.Item key={index}>
          <div className={`row align-items-center ${item.bgClass}`}>
            {/* Text Section - Now comes FIRST on mobile */}
            <div className="col-12 col-md-6 text-section order-2 order-md-1">
              <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
                <h3 className="carousel-heading">{item.title}</h3>
              </AnimatedOnScroll>
              <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
                <p className="carousel-text">{item.text}</p>
              </AnimatedOnScroll>

              <div className="d-flex justify-content-center justify-content-lg-start">
                <Link to="/Our-products" style={{textDecoration:"none"}}>
                  <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
                    <button className="product-btn1">Shop Now</button>
                  </AnimatedOnScroll>
                </Link>
              </div>
            </div>

            {/* Image Section - Now comes SECOND on mobile */}
            <div className="col-12 col-md-6 image-section order-1 order-md-2">
              <div className="spotlight-container">
                <div className="big-spotlight"></div>
                <img src={item.image} alt={item.alt} className="carousel-image" />
              </div>
            </div>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default BeautyCarousel;