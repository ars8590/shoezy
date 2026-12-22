import { Container, Row, Col, Card } from "react-bootstrap";
import { useSelector } from "react-redux";

function AdminDashboard() {

    const { products } = useSelector(
        (state) => state.productState
    );

    const { users } = useSelector(
        (state) => state.userState
    );

    const activeUsers = users.filter(
        (u) => u.status !== false
    );

    return (
        <Container fluid className="mt-4">

            <h4 className="mb-4">Admin Dashboard</h4>

            <Row className="g-3">

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>
                            <Card.Title>Total Products</Card.Title>
                            <h2>{products.length}</h2>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>
                            <Card.Title>Total Users</Card.Title>
                            <h2>{users.length}</h2>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>
                            <Card.Title>Active Users</Card.Title>
                            <h2 className="text-success">
                                {activeUsers.length}
                            </h2>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>

        </Container>
    );
}

export default AdminDashboard;