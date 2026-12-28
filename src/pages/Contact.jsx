
import {
    Container,
    Row,
    Col,
    Card,
    Form,
    Button
} from "react-bootstrap";
import { useState } from "react";
import { toast } from "react-toastify";

function Contact() {

    const [contactDetails, setContactDetails] = useState({
        fullname: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (event) => {
        setContactDetails({
            ...contactDetails,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log("Contact Details:", contactDetails);

        toast.success("Your message has been submitted successfully!");

        setContactDetails({
            fullname: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <Container className="py-5">

            {/* Heading */}
            <div className="text-center mb-5">
                <h2 className="fw-bold">Contact Us</h2>
                <p className="text-secondary">
                    Have a question? We'd love to hear from you.
                </p>
            </div>

            <Row className="g-4">

                {/* Contact Information */}
                <Col md={5}>
                    <Card className="bg-dark text-white h-100 shadow-sm border-0">
                        <Card.Body className="p-4">

                            <h4 className="fw-bold mb-4">
                                Get In Touch
                            </h4>

                            <p className="text-light mb-4">
                                If you have any questions about our
                                products or services, feel free to
                                send us a message.
                            </p>

                            <div className="mb-4">
                                <h6>Our Brand</h6>
                                <p className="text-light mb-0">
                                    Shoezy - The World of Shoes
                                </p>
                            </div>

                            <div className="mb-4">
                                <h6>Email</h6>
                                <p className="text-light mb-0">
                                    Contact us through the form.
                                </p>
                            </div>

                            <div>
                                <h6>Customer Support</h6>
                                <p className="text-light mb-0">
                                    We're here to help you.
                                </p>
                            </div>

                        </Card.Body>
                    </Card>
                </Col>

                {/* Contact Form */}
                <Col md={7}>
                    <Card className="shadow-sm border-0">
                        <Card.Body className="p-4">

                            <h4 className="fw-bold mb-4">
                                Send Us a Message
                            </h4>

                            <Form onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="fullname"
                                        placeholder="Enter your name"
                                        value={contactDetails.fullname}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={contactDetails.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Subject</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="subject"
                                        placeholder="Enter subject"
                                        value={contactDetails.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Message</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={5}
                                        name="message"
                                        placeholder="Write your message..."
                                        value={contactDetails.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Button
                                    type="submit"
                                    variant="dark"
                                    className="w-100"
                                >
                                    Send Message
                                </Button>

                            </Form>

                        </Card.Body>
                    </Card>
                </Col>

            </Row>

        </Container>
    );
}

export default Contact;
