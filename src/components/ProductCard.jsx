import { Col, Card, Button } from 'react-bootstrap';
import { useState } from 'react';
import './ProductCard.css';
import { Link } from 'react-router-dom';
function ProductCard({ singleProduct, handleAddToCart }) {
 



    return (
        <Col className="mt-3" md={3}>

   

            <Card>
                <Link to={`/details/${singleProduct.id}`}>
                <Card.Img
                    variant="top"
                    src={singleProduct.image}
                    className="product-img"
                />
    </Link>
                <Card.Body>
                    <Card.Title>
                        {singleProduct.name}
                    </Card.Title>

                    <h5>₹{singleProduct.price}</h5>

                  <Button
    variant="dark"
    onClick={() => handleAddToCart(singleProduct)}
>
    Add to Cart
</Button>
                </Card.Body>
            </Card>
        </Col>
    );
}

export default ProductCard;