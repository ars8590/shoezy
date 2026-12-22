import { Col, Card, Button } from 'react-bootstrap';
import { useState } from 'react';
import './ProductCard.css';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/productSlice";
import { toast } from "react-toastify";
function ProductCard({ singleProduct}) {
 const { cartItems } = useSelector(
    (state) => state.productState
);
const isExistingCartItem = cartItems.find(
    (item) => item.id === singleProduct.id
);
const handleAddToCart = (item) => {

    dispatch(addToCart(item));

    toast.success("Item added to cart");

};

const dispatch = useDispatch();



    return (
        <Col className="mt-3 mb-4" md={3}>

   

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

                  {isExistingCartItem ? (

    <Button
        as={Link}
        variant="primary"
        to="/cart"
    >
        Go To Cart
    </Button>

) : (

    <Button
        variant="primary"
        onClick={() => handleAddToCart(singleProduct)}
    >
        Add To Cart
    </Button>

)}
                </Card.Body>
            </Card>
        </Col>
    );
}

export default ProductCard;