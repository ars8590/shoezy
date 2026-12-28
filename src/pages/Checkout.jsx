
import { Col, Container, Row, Button, Card, Form, ListGroup } from "react-bootstrap";
import * as formik from "formik";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { createOrder } from "../redux/orderSlice";
import { toast } from "react-toastify";
import { clearCart } from "../redux/productSlice";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { Formik } = formik;

    // Get current user
    const { user } = useSelector((state) => state.userState);

    // Get carts belonging to all users
    const { cartItemsByUser } = useSelector(
        (state) => state.productState
    );

    // Select only the current user's cart
    const userId = user?.id || "guest";
    const cartItems = cartItemsByUser?.[userId] || [];

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const schema = yup.object().shape({
        fullname: yup.string().required("Fullname is required"),

        phone: yup.string()
            .required("Phone number is required")
            .matches(/^[6-9]\d{9}$/, "Phone number must be exactly 10 digits"),

        address: yup.string().required("Address is required"),

        city: yup.string().required("City is required"),

        state: yup.string().required("State is required"),

        pin: yup.string()
            .required("pincode is required")
            .matches(/^[1-9]\d{5}$/, "pin must be exactly six digits and start with 1-9"),

        paymentMethod: yup.string()
            .required("Select payment method")
            .oneOf(["COD", "RAZORPAY"]),
    });

    const deliveryCharge = 0;
    const discount = 0;

    function handleCheckoutSubmission(values) {
        if (!cartItems.length) {
            toast.error("Your cart is empty");
            return;
        }

        if (!user?.id) {
            toast.error("Please login before placing an order");
            navigate("/login");
            return;
        }

        const order = {
            orderId: Date.now(),
            userId: user.id,

            customer: {
                fullname: values.fullname,
                email: user.email,
                phone: values.phone,
            },

            shippingAddress: {
                address: values.address,
                city: values.city,
                state: values.state,
                pin: values.pin,
            },

            items: cartItems.map((item) => ({
                productId: item.id,
                name: item.name,
                image: item.image,
                price: item.price,
                quantity: item.quantity,
                subtotal: item.price * item.quantity,
            })),

            pricing: {
                subTotal: totalPrice,
                deliveryCharges: deliveryCharge,
                discount: discount,
                total: (deliveryCharge + totalPrice) - discount,
            },

            orderStatus: "PLACED",

            payment: {
                method: values.paymentMethod,
                status: "PENDING",
                transactionId: null,
            },

            orderHistory: [
                {
                    status: "PLACED",
                    message: "Order placed successfully",
                    date: new Date().toISOString(),
                },
            ],

            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            cancelledAt: null,
            deliveredAt: null,
        };

        dispatch(createOrder(order));

        // Clear only the current user's cart
        dispatch(clearCart(userId));

        toast.success("Order placed successfully");
        navigate("/order-success");
    }

    return (
        <Container className="mt-4">
            <h4 className="mb-4">Checkout</h4>

            <Row>
                <Col md={8}>
                    <Card className="p-3 rounded-0 mb-3">
                        <h5 className="mb-3">Shipment Address</h5>

                        <Formik
                            validationSchema={schema}
                            onSubmit={handleCheckoutSubmission}
                            initialValues={{
                                fullname: "",
                                phone: "",
                                address: "",
                                city: "",
                                state: "",
                                pin: "",
                                paymentMethod: "COD",
                            }}
                        >
                            {({
                                handleSubmit,
                                handleChange,
                                handleBlur,
                                values,
                                touched,
                                errors,
                            }) => (
                                <Form noValidate onSubmit={handleSubmit}>
                                    <Row className="mb-3">
                                        <Form.Group as={Col} md={6} controlId="fullname">
                                            <Form.Label>Fullname</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="fullname"
                                                value={values.fullname}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                isValid={touched.fullname && !errors.fullname}
                                                isInvalid={touched.fullname && !!errors.fullname}
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                {errors.fullname}
                                            </Form.Control.Feedback>
                                        </Form.Group>

                                        <Form.Group as={Col} md={6} controlId="phone">
                                            <Form.Label>Phone</Form.Label>
                                            <Form.Control
                                                type="tel"
                                                name="phone"
                                                value={values.phone}
                                                maxLength={10}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                isValid={touched.phone && !errors.phone}
                                                isInvalid={touched.phone && !!errors.phone}
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                {errors.phone}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Row>

                                    <Row className="mb-3">
                                        <Form.Group as={Col} controlId="address">
                                            <Form.Label>Address</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                placeholder="Address"
                                                name="address"
                                                value={values.address}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                isValid={touched.address && !errors.address}
                                                isInvalid={touched.address && !!errors.address}
                                                rows={3}
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                {errors.address}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Row>

                                    <Row className="mb-3">
                                        <Form.Group as={Col} md={6} controlId="city">
                                            <Form.Label>City</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="City"
                                                name="city"
                                                value={values.city}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                isValid={touched.city && !errors.city}
                                                isInvalid={touched.city && !!errors.city}
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                {errors.city}
                                            </Form.Control.Feedback>
                                        </Form.Group>

                                        <Form.Group as={Col} md={3} controlId="state">
                                            <Form.Label>State</Form.Label>
                                            <Form.Select
                                                name="state"
                                                value={values.state}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                isValid={touched.state && !errors.state}
                                                isInvalid={touched.state && !!errors.state}
                                            >
                                                <option value="">Select State</option>
                                                <option value="Kerala">Kerala</option>
                                                <option value="Tamil Nadu">Tamil Nadu</option>
                                                <option value="Karnataka">Karnataka</option>
                                                <option value="Andhra Pradesh">Andhra Pradesh</option>
                                                <option value="Telangana">Telangana</option>
                                                <option value="Maharashtra">Maharashtra</option>
                                                <option value="Goa">Goa</option>
                                            </Form.Select>
                                            <Form.Control.Feedback type="invalid">
                                                {errors.state}
                                            </Form.Control.Feedback>
                                        </Form.Group>

                                        <Form.Group as={Col} md={3} controlId="zip">
                                            <Form.Label>Pincode</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="Pincode"
                                                name="pin"
                                                value={values.pin}
                                                maxLength={6}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                isValid={touched.pin && !errors.pin}
                                                isInvalid={touched.pin && !!errors.pin}
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                {errors.pin}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Row>

                                    <Row className="mb-3">
                                        <Col>
                                            <h6>Payment Methods:</h6>

                                            <Row>
                                                <Col md={3}>
                                                    <Form.Check
                                                        id="cod"
                                                        onChange={handleChange}
                                                        name="paymentMethod"
                                                        value="COD"
                                                        type="radio"
                                                        label="Cash on delivery"
                                                        checked={values.paymentMethod === "COD"}
                                                    />
                                                </Col>

                                                <Col md={4}>
                                                    <Form.Check
                                                        id="razorpay"
                                                        disabled
                                                        onChange={handleChange}
                                                        name="paymentMethod"
                                                        value="RAZORPAY"
                                                        type="radio"
                                                        label="Online payment (coming soon)"
                                                        checked={values.paymentMethod === "RAZORPAY"}
                                                    />
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>

                                    <Button
                                        type="submit"
                                        className="w-100"
                                        variant="success"
                                        disabled={!cartItems.length}
                                    >
                                        Place Order
                                    </Button>
                                </Form>
                            )}
                        </Formik>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="p-3">
                        <h5>Order Details</h5>

                        <ListGroup>
                            {cartItems.map((item) => (
                                <ListGroup.Item key={item.id}>
                                    <div className="d-flex justify-content-between">
                                        <span>{item.name} x</span>
                                        <span>{item.quantity}</span>
                                    </div>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>

                        <h6 className="mt-4 d-flex justify-content-between">
                            <span>Total Price:</span>
                            <span>₹{totalPrice}</span>
                        </h6>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Checkout;
