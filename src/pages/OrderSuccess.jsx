import { Container, Card, Button } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

function OrderSuccess() {
    return (
        <Container className="py-5">
            <Card className="shadow-sm text-center mx-auto p-4" style={{ maxWidth: "550px" }}>
                <Card.Body>

                    <FaCheckCircle
                        className="text-success mb-3"
                        size={70}
                    />

                    <h2 className="text-success mb-3">
                        Order Placed Successfully!
                    </h2>

                    <p className="text-muted">
                        Thank you for shopping with Shoezy.
                        Your order has been placed successfully.
                    </p>

                    <h5 className="mt-4">
                        Happy Shopping!
                    </h5>

                    <div className="d-flex justify-content-center gap-3 mt-4">

                        <Button
                            as={Link}
                            to="/products"
                            variant="dark"
                        >
                            Continue Shopping
                        </Button>

                        <Button
                            as={Link}
                            to="/myaccount"
                            variant="outline-success"
                        >
                            My Account
                        </Button>

                    </div>

                </Card.Body>
            </Card>
        </Container>
    );
}

export default OrderSuccess;