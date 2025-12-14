import React, { useState, useEffect } from "react";
import { FaWhatsapp, FaInstagram, FaArrowUp } from "react-icons/fa";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "/logo-removebg-preview.png";
import mask from "/src/assets/ban6-removebg-preview.webp";
import cream from "/src/assets/ban5-removebg-preview.webp";
import whitening from "/src/assets/ban4-removebg-preview.webp";
import foamCleansing from "/src/assets/ban2-removebg-preview.webp";
import bbCream from "/src/assets/ban3-removebg-preview.webp";
import whiteningToner from "/src/assets/ban1-removebg-preview.webp";
import { Container, Navbar, Nav, Dropdown } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import { AiOutlinePhone } from "react-icons/ai";
import "./Navbar.css";
import SearchBar from "./SearchBar";

const CustomNavbar = () => {
  const [expanded, setExpanded] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeCategory, setActiveCategory] = useState("evergreen");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll to top functionality
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeMenu = () => setExpanded(false);
  const handleNavClick = () => {
    scrollToTop();
    closeMenu();
  };

  return (
    <>
      <header>
       

        {/* Main Navbar */}
        <Navbar
          expanded={expanded}
          onToggle={setExpanded}
          expand="lg"
         
        >
          <Container
            fluid
            className="d-flex justify-content-between align-items-center  navbar1" 
          >
            {/* Left: Logo */}
            <div className="d-flex align-items-center mt-sm-5">
              <Navbar.Brand
                href="#"
                className="p-0  ms-2 ms-sm-5 d-flex flex-column align-items-center"
              >
                <img
                  src={logo}
                  alt="Arch Beauty"
                  height="135"
                  style={{ display: "block" }}
                />
              </Navbar.Brand>
              <Navbar.Toggle
                aria-controls="navbar-nav"
                className="bg-white custom-toggle"
              />
            </div>

            {/* Floating Buttons Container */}
            <div className="floating-buttons-container">
              <a
                href="tel:+971589702107"
                className="floating-btn call-btn"
                aria-label="Call us"
              >
                <AiOutlinePhone size={24} />
              </a>

              <a
                href="https://wa.me/971589702107
"
                className="floating-btn whatsapp-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
              >
                <FaWhatsapp size={24} />
              </a>

              {/* Up Arrow Button - Only shows when scrolled down */}
              {showScrollTop && (
                <button
                  className="floating-btn call-btn"
                  aria-label="Scroll to top"
                  onClick={scrollToTop}
                >
                  <FaArrowUp size={20} />
                </button>
              )}
            </div>

            {/* SearchBar (for large screens) */}
            <SearchBar />

            {/* Right side contact info (desktop only) */}
            <div className="d-none d-lg-flex justify-content-end align-items-center pe-5 py-1 mt-4 " >
              <div
                className="rounded-circle d-flex justify-content-center align-items-center me-3"
                style={{ width: "50px", height: "50px",  background: "linear-gradient(135deg, #d4b849, #796204)" }}
              >
                <AiOutlinePhone size={30} className="text-white" />
              </div>
              <div className="d-flex flex-column">
                <span className="fw-bold text-dark">Call Us Now:</span>
                <a
                  href="tel:+971589702107"
                  className="text-decoration-none fw-bold"
                  style={{ color: " #796204" }}
                >
                  +971-589702107

                </a>
              </div>
            </div>
          </Container>

          {/* Mobile Menu */}
          <Navbar.Collapse id="navbar-nav">
            <Nav
              className="flex-column p-3 d-lg-none mt-4 " 
              style={{ backgroundColor: "#d4b849" }}
            >
              <Nav.Link as={Link} to="/" onClick={handleNavClick} className="text-white mb-2">
                HOME
              </Nav.Link>
              <Nav.Link as={Link} to="/About-Us" onClick={handleNavClick} className="text-white mb-2">
                ABOUT US
              </Nav.Link>

              {/* ✅ Products Dropdown (Mobile) */}
              <Dropdown>
                <Dropdown.Toggle
                  as={Nav.Link}
                  className="text-white fs-6 custom-dropdown-toggle"
                >
                  PRODUCTS
                </Dropdown.Toggle>
                <Dropdown.Menu className="custom-dropdown-menu">
                  <Dropdown.Item as={Link} to="/Our-products" onClick={handleNavClick}>
                    All Products
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/product/1" onClick={handleNavClick}>
                    BB Cream
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/product/2" onClick={handleNavClick}>
                    Cleansing Foam
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/product/3" onClick={handleNavClick}>
                    Whitening Toner
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/product/4" onClick={handleNavClick}>
                    Whitening Cream
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/product/5" onClick={handleNavClick}>
                    Wrinkle Spot Cream
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/product/6" onClick={handleNavClick}>
                    Wrinkle Sheet Mask
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              <Nav.Link
                as={Link}
                to="/Contact-Us"
                onClick={handleNavClick}
                className="text-white mt-2"
              >
                CONTACT US
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Navbar>

        {/* Bottom Navbar (Desktop) */}
        <div className="d-none d-lg-block" style={{ backgroundColor: "#98c5fe" }}>
          <Navbar expand="lg" className=" py-1">
            <Container>
              <Navbar.Collapse id="navbar-nav-bottom">
                <Nav className="fs-6 w-100 justify-content-center">
                  <Nav.Link as={Link} to="/" className="text-light mx-4 nav-link-hover" onClick={scrollToTop}>
                    HOME
                  </Nav.Link>
                  <Nav.Link as={Link} to="/About-Us" className="text-light mx-4 nav-link-hover" onClick={scrollToTop}>
                    ABOUT US
                  </Nav.Link>

                  {/* ✅ Desktop PRODUCTS Dropdown - Simplified */}
                  <div
                    className="nav-item dropdown custom-fullscreen-dropdown"
                    onMouseEnter={() => setShowDropdown(true)}
                    onMouseLeave={() => setShowDropdown(false)}
                  >
                    <Link 
                      to="/Our-products" 
                      className="nav-link text-light mx-4 nav-link-hover"
                      style={{ cursor: "pointer", textDecoration: 'none' }}
                      onClick={scrollToTop}
                    >
                      PRODUCTS
                    </Link>

                    {showDropdown && (
                      <div className="dropdown-menu-fullscreen mt-1">
                        <div className="dropdown-columns">
                          {/* Left Side: Categories */}
                          <div className="category-section">
                            <h4 className="category-title">Skincare Collections</h4>
                            <ul className="category-list">
                              <li 
                                className={activeCategory === "bb" ? "category-active" : ""}
                                onMouseEnter={() => setActiveCategory("bb")}
                              >
                                <Link to="/product/1" className="category-link">
                                  BB Cream 
                                </Link>
                              </li>
                              <li 
                                className={activeCategory === "foam" ? "category-active" : ""}
                                onMouseEnter={() => setActiveCategory("foam")}
                              >
                                <Link to="/product/2" className="category-link">
                                  Cleansing Foam
                                </Link>
                              </li>
                              <li 
                                className={activeCategory === "toner" ? "category-active" : ""}
                                onMouseEnter={() => setActiveCategory("toner")}
                              >
                                <Link to="/product/3" className="category-link">
                                  Whitening Toner
                                </Link>
                              </li>
                              <li 
                                className={activeCategory === "cream" ? "category-active" : ""}
                                onMouseEnter={() => setActiveCategory("cream")}
                              >
                                <Link to="/product/4" className="category-link">
                                  Whitening Cream
                                </Link>
                              </li>
                              <li 
                                className={activeCategory === "wrinkle" ? "category-active" : ""}
                                onMouseEnter={() => setActiveCategory("wrinkle")}
                              >
                                <Link to="/product/5" className="category-link">
                                  Wrinkle Cream
                                </Link>
                              </li>
                              <li 
                                className={activeCategory === "mask" ? "category-active" : ""}
                                onMouseEnter={() => setActiveCategory("mask")}
                              >
                                <Link to="/product/6" className="category-link">
                                  Sheet Mask
                                </Link>
                              </li>
                            </ul>
                          </div>

                          {/* Right Side: Product Names */}
                          <div className="product-showcase">
                            <div className="product-header">
                              <h3 className="product-title">
                                {activeCategory === "bb" && "BB Cream Collection"}
                                {activeCategory === "foam" && "Cleansing Essentials"}
                                {activeCategory === "toner" && "Whitening Toners"}
                                {activeCategory === "cream" && "Whitening Creams"}
                                {activeCategory === "wrinkle" && "Anti-Wrinkle Solutions"}
                                {activeCategory === "mask" && "Sheet Masks"}
                              </h3>
                            </div>

                            <div className="product-list">
                              {activeCategory === "bb" && (
                                <div className="product-items">
                                  <Link to="/product/1" className="product-image-link">
                                    <img className="dropdowmimg" src={whiteningToner} alt="BB Cream" />
                                  </Link>
                                  <div className="product-info"></div>
                                </div>
                              )}
                              
                              {activeCategory === "foam" && (
                                <div className="product-items">
                                  <Link to="/product/2" className="product-image-link">
                                    <img className="dropdowmimg" src={foamCleansing} alt="Cleansing Foam" />
                                  </Link>
                                  <div className="product-info"></div>
                                </div>
                              )}
                              
                              {activeCategory === "toner" && (
                                <div className="product-items">
                                  <Link to="/product/3" className="product-image-link">
                                    <img className="dropdowmimg" src={whitening} alt="Whitening Toner"/>
                                  </Link>
                                  <div className="product-info"></div>
                                </div>
                              )}
                              
                              {activeCategory === "cream" && (
                                <div className="product-items">
                                  <Link to="/product/4" className="product-image-link">
                                    <img className="dropdowmimg" src={bbCream} alt="Whitening Cream" />
                                  </Link>
                                  <div className="product-info"></div>
                                </div>
                              )}
                              
                              {activeCategory === "wrinkle" && (
                                <div className="product-items">
                                  <Link to="/product/5" className="product-image-link">
                                    <img className="dropdowmimg" src={cream} alt="Wrinkle Cream" />
                                  </Link>
                                  <div className="product-info"></div>
                                </div>
                              )}
                              
                              {activeCategory === "mask" && (
                                <div className="product-items">
                                  <Link to="/product/6" className="product-image-link">
                                    <img className="dropdowmimg" src={mask} alt="Sheet Mask" />
                                  </Link>
                                  <div className="product-info"></div>
                                </div>
                              )}
                            </div>
                            <div className="view-all">
                              <Link to="/Our-products" className="view-all-link">
                                View All Products →
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <Nav.Link
                    as={Link}
                    to="/Contact-Us"
                    className="text-light mx-4 nav-link-hover"
                    onClick={scrollToTop}
                  >
                    CONTACT US
                  </Nav.Link>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar>
        </div>
      </header>
    </>
  );
};

export default CustomNavbar;