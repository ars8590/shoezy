import { Container, Row, Col, Card, ListGroup, Badge } from "react-bootstrap";
import { useSelector } from "react-redux";

const MyAccount = () => {

    const { user } = useSelector(
        (state) => state.userState
    );

    if (!user) {
        return (
            <Container className="mt-4">
                <h5>Please login to view your account.</h5>
            </Container>
        );
    }

    return (
        <Container className="mt-4 mb-5">

            <h4 className="mb-4">My Account</h4>

           <Row className="justify-content-center">
                <Col md={6} lg={5}>

                    <Card className="shadow-sm">

                        <Card.Body className="text-center">

                            <div
                                className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    fontSize: "30px"
                                }}
                            >
                                {user.fullName?.charAt(0).toUpperCase()}
                            </div>

                            <h5>{user.fullName}</h5>

                            <Badge bg={user.status ? "success" : "danger"}>
                                {user.status ? "Active" : "Inactive"}
                            </Badge>

                        </Card.Body>

                        <ListGroup variant="flush">

                            <ListGroup.Item>
                                <strong>Full Name:</strong>
                                <span className="float-end">
                                    {user.fullName}
                                </span>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>Email:</strong>
                                <span className="float-end">
                                    {user.email}
                                </span>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>User Role:</strong>
                                <span className="float-end">
                                    {user.role || "Customer"}
                                </span>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>Account Status:</strong>
                                <span className="float-end">
                                    {user.status ? "Active" : "Inactive"}
                                </span>
                            </ListGroup.Item>

                        </ListGroup>

                    </Card>

                </Col>
            </Row>

        </Container>
    );
};

export default MyAccount;