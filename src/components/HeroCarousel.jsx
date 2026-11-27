import Carousel from 'react-bootstrap/Carousel';

import { Image } from 'react-bootstrap';
import slide1 from '../assets/slides/slide1.png';
import slide2 from '../assets/slides/slide2.png';
import slide3 from '../assets/slides/slide3.png';
import slide4 from '../assets/slides/slide4.png';
function HeroCarousel() {
  return (
    <Carousel interval={4000} className="hero-carousel">
      <Carousel.Item>
       <Image src={slide1} className= "w-100"/>
   
      </Carousel.Item>
      <Carousel.Item>
      <Image src={slide2} className= "w-100"/>
     
      </Carousel.Item>
      <Carousel.Item>
      <Image src={slide3} className= "w-100"/>
      
      </Carousel.Item>
       <Carousel.Item>
      <Image src={slide4} className= "w-100"/>
    
      </Carousel.Item>
    </Carousel>
  );
}

export default HeroCarousel;