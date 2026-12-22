import { Container, Row, Col, Card } from "react-bootstrap";
import { useSelector } from "react-redux";

function SellerDashboard() {

    const { user } = useSelector(
        (state) => state.userState
    );

    const { products } = useSelector(
        (state) => state.productState
    );

    const sellerProducts = products.filter(
        (p) => p.sellerId === user.id
    );

    const outOfStock = sellerProducts.filter(
        (p) => Number(p.stock) === 0
    );

    return (
        <Container fluid className="mt-4">

            <h4 className="mb-4">Seller Dashboard</h4>

            <Row className="g-3">

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>

                            <Card.Title>My Products</Card.Title>

                            <h2>{sellerProducts.length}</h2>

                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>

                            <Card.Title>Out of Stock</Card.Title>

                            <h2 className="text-danger">
                                {outOfStock.length}
                            </h2>

                        </Card.Body>
                    </Card>
                </Col>

            </Row>

        </Container>
    );
}

export default SellerDashboard;