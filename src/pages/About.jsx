
import {
    Container,
    Row,
    Col,
    Card,
    Button
} from "react-bootstrap";
import { Link } from "react-router-dom";

function About() {
    return (
        <Container className="py-5">

            {/* Hero Section */}
            <Row className="align-items-center mb-5">
                <Col md={6}>
                    <h1 className="fw-bold mb-3">
                        About Shoezy
                    </h1>

                    <h5 className="text-secondary mb-3">
                        Step Into Style, Walk With Confidence.
                    </h5>

                    <p>
                        Welcome to Shoezy, your destination for
                        stylish, comfortable and quality footwear.
                        We believe that the right pair of shoes
                        makes every step special.
                    </p>

                    <p>
                        From everyday casual shoes to sports
                        footwear, we bring together style,
                        comfort and quality at affordable prices.
                    </p>

                    <Button as={Link} to="/list" variant="dark">
                        Explore Products
                    </Button>
                </Col>

                <Col md={6} className="mt-4 mt-md-0">
                    <img
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900"
                        alt="Shoezy footwear collection"
                        className="img-fluid rounded shadow"
                        style={{
                            width: "100%",
                            height: "350px",
                            objectFit: "cover"
                        }}
                    />
                </Col>
            </Row>

            {/* Our Story */}
            <Row className="text-center mb-5">
                <Col>
                    <h2 className="fw-bold mb-3">Our Story</h2>
                    <p className="text-secondary mx-auto"
                        style={{ maxWidth: "750px" }}>
                        Shoezy was created with a simple idea:
                        making quality footwear accessible to everyone.
                        Our goal is to help customers find shoes that
                        match their personality, lifestyle and needs.
                    </p>
                </Col>
            </Row>

            {/* Mission and Vision */}
            <Row className="g-4 mb-5">

                <Col md={6}>
                    <Card className="h-100 shadow-sm border-0">
                        <Card.Body className="p-4 text-center">
                            <h3 className="fw-bold">Our Mission</h3>
                            <p className="text-secondary">
                                To provide stylish, comfortable and
                                affordable footwear while delivering
                                a great shopping experience.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="h-100 shadow-sm border-0">
                        <Card.Body className="p-4 text-center">
                            <h3 className="fw-bold">Our Vision</h3>
                            <p className="text-secondary">
                                To become a trusted footwear destination
                                where everyone can find the perfect
                                pair for every occasion.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>

            {/* Why Choose Us */}
            <div className="text-center mb-4">
                <h2 className="fw-bold">Why Choose Shoezy?</h2>
                <p className="text-secondary">
                    What makes shopping with us special?
                </p>
            </div>

            <Row className="g-4 text-center">

                <Col md={4}>
                    <Card className="h-100 shadow-sm border-0">
                        <Card.Body className="p-4">
                            <h5 className="fw-bold">
                                Quality Products
                            </h5>
                            <p className="text-secondary">
                                Carefully selected footwear
                                for everyday use.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="h-100 shadow-sm border-0">
                        <Card.Body className="p-4">
                            <h5 className="fw-bold">
                                Affordable Prices
                            </h5>
                            <p className="text-secondary">
                                Great styles at prices
                                that fit your budget.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="h-100 shadow-sm border-0">
                        <Card.Body className="p-4">
                            <h5 className="fw-bold">
                                Customer Satisfaction
                            </h5>
                            <p className="text-secondary">
                                We aim to make every
                                shopping experience better.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>

        </Container>
    );
}

export default About;
