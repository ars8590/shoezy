import { Container, Row } from 'react-bootstrap';

import ProductCard from '../components/ProductCard';
import HeroCarousel from '../components/HeroCarousel.jsx';
import { useSelector } from 'react-redux';
function Home({ handleAddToCart }) {

    const { products } = useSelector(
        (state) => state.productState
    );

  return (
    <>
     <HeroCarousel/>

      <Container>
        <h2 className="text-center mt-4">
          Featured Products
        </h2>

       
   <Row>
    {products.map((singleProduct, i) => (
        <ProductCard
            key={i}
            singleProduct={singleProduct}
            handleAddToCart={handleAddToCart}
        />
    ))}
</Row>
      </Container>
    </>
  );
}

export default Home;