
import {
    Button,
    Col,
    Container,
    Image,
    ListGroup,
    Row
} from 'react-bootstrap';

import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

function ProductDetails({ handleAddToCart }) {

    const { products } = useSelector(
        (state) => state.productState
    );

    const { productId } = useParams();

    const product = products.find(
        (pr) => pr.id === Number(productId)
    );

    if (!product) {
        return (
            <h4 className="my-4 text-center">
                Product Not Found!
            </h4>
        );
    }

    const handleClick = () => {

        handleAddToCart(product);

        toast.success("Item added to cart!");

    };

    return (

        <Container className="mt-4">

            <Row>

                <Col md={5}>

                    <Image
                        className="w-100"
                        src={product.image}
                        alt={product.name}
                    />

                </Col>

                <Col md={7}>

                    <ListGroup>

                        <ListGroup.Item>
                            <h3>{product.name}</h3>
                        </ListGroup.Item>

                        <ListGroup.Item>
                            <h4>₹{product.price}</h4>
                        </ListGroup.Item>

                        <ListGroup.Item>
                            {product.rating}
                        </ListGroup.Item>

                        <ListGroup.Item>
                            {product.category}
                        </ListGroup.Item>

                        <ListGroup.Item>

                            <Button
                                variant="dark"
                                onClick={handleClick}
                            >
                                Add To Cart
                            </Button>

                        </ListGroup.Item>

                    </ListGroup>

                </Col>

            </Row>

        </Container>

    );
}

export default ProductDetails;
