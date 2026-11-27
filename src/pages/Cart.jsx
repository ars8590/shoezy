import { Container, Row, Col, Image, Button } from 'react-bootstrap';
import { MdDeleteOutline } from "react-icons/md";
import Table from 'react-bootstrap/Table';

function Cart({ cartItems }) {
    return (
        <Container className="mt-4">

            <Row>
                <Col>
                    <h4>Cart List</h4>
                </Col>
            </Row>

            <Row>
                <Col>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Photo</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Remove</th>
                            </tr>
                        </thead>

                        <tbody>
                            {cartItems.map((item, i) => (
                                <tr key={i}>
                                    <td>{i + 1}</td>

                                    <td>
                                        <Image
                                            src={item.image}
                                            width={100}
                                            alt={item.name}
                                        />
                                    </td>

                                    <td>{item.name}</td>

                                    <td>₹{item.price}</td>

                                    <td>{item.quantity}</td>

                                    <td>
                                        <Button variant="danger">
                                           <MdDeleteOutline />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Col>
            </Row>

        </Container>
    );
}

export default Cart;