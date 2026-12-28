
import {
    Container,
    Row,
    Col,
    Image,
    Button,
    Form,
    InputGroup,
    Modal,
    Table
} from "react-bootstrap";

import { MdDeleteOutline } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { toast } from "react-toastify";
import {
    incrementItemQuantity,
    decrementItemQuantity,
    deleteCartItem
} from "../redux/productSlice";
import { Link } from "react-router-dom";

function Cart() {

    const dispatch = useDispatch();

    const { user, isAuthenticated } = useSelector(
        (state) => state.userState
    );

    const { cartItemsByUser } = useSelector(
        (state) => state.productState
    );

    // Get current user's cart
    const userId = user?.id || "guest";

    const cartItems = cartItemsByUser[userId] || [];

    const [show, setShow] = useState(false);
    const [deleteCartItemId, setDeleteCartItemId] = useState(null);

    const handleClose = () => setShow(false);

    const handleShow = (id) => {
        setDeleteCartItemId(id);
        setShow(true);
    };

    // DELETE CART ITEM
    const handleDeleteCartItem = () => {

        dispatch(deleteCartItem({
            userId,
            productId: deleteCartItemId
        }));

        toast.success("Item removed from cart successfully!");

        handleClose();
    };

    // INCREMENT QUANTITY
    const handleCartItemIncrement = (id) => {

        dispatch(incrementItemQuantity({
            userId,
            productId: id
        }));

    };

    // DECREMENT QUANTITY
    const handleCartItemDecrement = (id) => {

        dispatch(decrementItemQuantity({
            userId,
            productId: id
        }));

    };

    // TOTAL PRICE
    const totalPrice = cartItems.reduce(
        (total, item) => total + (Number(item.price) * item.quantity),
        0
    );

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

                            {cartItems.length > 0 ? (

                                cartItems.map((item, i) => (

                                    <tr key={item.id}>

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

                                        <td className="cart-item-quantity">

                                            <InputGroup className="mb-3">

                                                <Button
                                                    disabled={item.quantity <= 1}
                                                    variant="outline-danger"
                                                    onClick={() =>
                                                        handleCartItemDecrement(item.id)
                                                    }
                                                >
                                                    -
                                                </Button>

                                                <Form.Control
                                                    value={item.quantity}
                                                    readOnly
                                                />

                                                <Button
                                                    variant="outline-success"
                                                    onClick={() =>
                                                        handleCartItemIncrement(item.id)
                                                    }
                                                >
                                                    +
                                                </Button>

                                            </InputGroup>

                                        </td>

                                        <td>

                                            <Button
                                                variant="danger"
                                                onClick={() => handleShow(item.id)}
                                            >
                                                <MdDeleteOutline size={22} />
                                            </Button>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="6" className="text-center py-4">
                                        Your cart is empty.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </Table>
                </Col>

                <Col md={3}>

                    <h5 className="mt-5">
                        Total Price: ₹{totalPrice}
                    </h5>

                    {isAuthenticated ? (

                        <Button
                            as={Link}
                            to="/checkout"
                            variant="success"
                            className="w-100 mt-4"
                            disabled={cartItems.length === 0}
                        >
                            Checkout
                        </Button>

                    ) : (

                        <Button
                            as={Link}
                            to="/login"
                            variant="warning"
                            className="w-100 mt-4 mb-3"
                        >
                            Login To Checkout
                        </Button>

                    )}

                </Col>

            </Row>

            {/* DELETE CONFIRMATION MODAL */}

            <Modal show={show} onHide={handleClose} centered>

                <Modal.Header closeButton>
                    <Modal.Title>Remove Cart Item</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    Are you sure you want to remove this item from your cart?
                </Modal.Body>

                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={handleClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="danger"
                        onClick={handleDeleteCartItem}
                    >
                        Delete
                    </Button>

                </Modal.Footer>

            </Modal>

        </Container>
    );
}

export default Cart;
