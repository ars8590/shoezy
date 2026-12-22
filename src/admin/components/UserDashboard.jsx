import { Container, Row, Col, Card } from "react-bootstrap";
import { useSelector } from "react-redux";

function UserDashboard() {

    const { user } = useSelector(
        (state) => state.userState
    );

    const { products, cartItems = [] } = useSelector(
        (state) => state.productState
    );
    const { orders = [] } = useSelector(
        (state) => state.orderState
    );
    const availableProducts = products.filter(
        (p) => Number(p.stock) > 0
    );

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity, 0
    );
    const userOrders = orders.filter(
        (order) => order.userId === user.id
    );

    const totalOrders = userOrders.length;

    const pendingOrders = userOrders.filter(
        (order) => order.orderStatus === "PLACED" ||
            order.orderStatus === "PENDING"
    ).length;

    const cancelledOrders = userOrders.filter(
        (order) => order.orderStatus === "CANCELLED"
    ).length;

    let accountStatus;

    if (user.status === false) {
        accountStatus = "Inactive";
    } else {
        accountStatus = "Active";
    }

    return (
        <Container fluid className="mt-4">

            <h4 className="mb-4">User Dashboard</h4>

            <Row className="g-3">

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>

                            <Card.Title>Cart Items</Card.Title>

                            <h2>{cartCount}</h2>

                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>

                            <Card.Title>Available Products</Card.Title>

                            <h2>{availableProducts.length}</h2>

                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>

                            <Card.Title>Account Status</Card.Title>

                            <h2 className="text-success">
                                {accountStatus}
                            </h2>

                        </Card.Body>
                    </Card>
                </Col>
                {/* Total Orders */}
                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>
                            <Card.Title>Total Orders</Card.Title>
                            <h2>{totalOrders}</h2>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Pending Orders */}
                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>
                            <Card.Title>Pending Orders</Card.Title>
                            <h2 className="text-warning">
                                {pendingOrders}
                            </h2>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Cancelled Orders */}
                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>
                            <Card.Title>Cancelled Orders</Card.Title>
                            <h2 className="text-danger">
                                {cancelledOrders}
                            </h2>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>

        </Container>
    );
}

export default UserDashboard;