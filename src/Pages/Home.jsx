import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Slider from '../Components/Slider'

import Highlights from '../Components/Highlights'
import BeautyBanner from '../Components/HomeCarousal'
import AboutUs1 from '../Components/Fruits'







function Home() {
  return (
  <>
  <div style={{marginTop:"140px"}}> <BeautyBanner/></div>

  
 <AboutUs1/>
   <div className='mt-5'> 
 <Slider/>
 
 </div>


 
<div className='mt-5'> 
 <Highlights/></div>
 </>
  )
}

export default Home