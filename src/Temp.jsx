import React from 'react';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Home from './Pages/Home';
import Contactus from './Pages/Contactus';
import AboutUs from './Pages/Aboutus';  // Ensure file name matches import

import CustomNavbar from './Components/Navbar';
import Footer from './Components/Footer';
import MainBanner from './Components/MainBanner';
import FruitDetail from './Pages/ProductDetails';

import Products from './Pages/Productspage';
import ProductDetail from './Pages/ProductDetails';



function Temp() {
  return (
    <>
      <Router>
        <CustomNavbar />
        
        <div style={{marginTop:"132px"}}>
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/Contact-Us" element={
              <>
                <MainBanner 
                  pageTitle="Contact Us"
                  breadcrumbs={[
                    { label: 'Home', path: '/' },
                    
                  ]}
                />
                <Contactus />
              </>
            } />
            
            <Route path="/About-Us" element={
              <>
                <MainBanner 
                  pageTitle="About Us"
                  breadcrumbs={[
                    { label: 'Home', path: '/' },
                   
                  ]}
                />
                <AboutUs />
              </>
            } />
             <Route path="/Our-products" element={
              <>
                <MainBanner 
                  pageTitle="Our Products"
                  breadcrumbs={[
                    { label: 'Home', path: '/' },
                   
                  ]}
                />
                <Products />
              </>
            } />
            
          
                 <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </div>
        
        <Footer />
      </Router>
    </>
  );
}

export default Temp;
