import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Slider.css";
import { Link } from "react-router-dom";
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";
import AnimatedOnScroll from "./AnimatedOnScroll";

// Product Images
import s1 from "/src/assets/ban6-removebg-preview.Webp";
import s2 from "/src/assets/ban2-removebg-preview.Webp";
import s3 from "/src/assets/ban3-removebg-preview.Webp";
import s4 from "/src/assets/ban1-removebg-preview.Webp";
import s5 from "/src/assets/ban5-removebg-preview.Webp";
import s6 from "/src/assets/ban4-removebg-preview.Webp";
import s7 from "/src/assets/ban1-removebg-preview.Webp"; // Using existing image for BB Cream

const products = [
  {
    id: 6,
    name: "Collagen Mask",
    image: s1,
    category: "Face Care",
 
    desc: "Hydrates and revitalizes your skin for a fresh Look and glow.",
  },
  {
    id: 2,
    name: "Foam Cleansing",
    image: s2,
    category: "Cleansers",

    desc: "Deep cleans pores while maintaining natural moisture.",
  },
  {
    id: 4,
    name: "Whitening Cream",
    image: s3,
    category: "Moisturizers",

    desc: "Brightens complexion and evens skin tone effectively.",
  },
  {
    id: 1,
    name: "BB Cream",
    image: s7,
    category: "Serums & Base",
  
    desc: "Lightweight coverage with skincare benefits and SPF protection.",
  },
 
  {
    id: 5,
    name: "Spot Treatment",
    image: s5,
    category: "Treatments",
   
    desc: "Fades dark spots and blemishes with precision care.",
  },
  {
    id: 3,
    name: "Hydrating Toner",
    image: s6,
    category: "Toners",
    
    desc: "Restores pH balance and refreshes your skin instantly.",
  },
];

const ProductSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="aps-products-section mt-0">
      <div className="container text-center mt-0">
        <AnimatedOnScroll animation={{ opacity: 1, y: 0 }}>
          <h6 className="aps-slider-subtitle">OUR COLLECTION</h6>
          <h2 className="aps-slider-title" style={{ fontFamily: "Playfair Display" }}>
            Discover Our <span className="aps-highlight1">Best Sellers</span>
          </h2>
          <p className="aps-slider-description">
            A curated selection of our most loved skincare essentials.
          </p>
        </AnimatedOnScroll>

        <Slider {...settings} className="aps-beauty-slider">
          {products.map((product) => (
            <div className="aps-product-slide" key={product.id}>
              <div className="aps-product-card">
                <div className="aps-product-image-wrapper">
                  <div className="aps-image-spotlight"></div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aps-product-image"
                  />
                  <div className="aps-product-icons">
                    <button className="aps-icon-btn"><FaHeart /></button>
              
                  </div>
                </div>

                <div className="aps-product-info">
                  <p className="aps-product-category">{product.category}</p>
                  <h4 className="aps-product-name">{product.name}</h4>
                  <p className="aps-product-desc">{product.desc}</p>
                
                  <Link to={`/product/${product.id}`} className="aps-btn-buy">Shop Now</Link>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default ProductSlider;