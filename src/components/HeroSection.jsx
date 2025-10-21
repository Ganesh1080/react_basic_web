import React from 'react';
import img1 from '../assets/img1.jpg'
import img2 from '../assets/img2.jpg'
import img3 from '../assets/img3.jpg'
const HeroSection = () => {
  return (
<div className="hero_images_body">
  <div className="left">
    <img src={img1} alt="Image 1" className="img1" />
    <button className='hero_button'>Shop now</button>
  </div>
    <div className="right">
        <img src={img2} alt="Image 2" className="img2" />
        <img src={img3} alt="Image 3" className="img3" />
    </div>
</div>

  );
};

export default HeroSection;
