import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { Link } from 'react-router-dom';
function Login() {
     const [validated, setValidated] = useState(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };
    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
    });
    const handleChange= (e)=>   {
        setLoginData((prev) => {
            const updatedLoginData = { ... prev};
updatedLoginData[e.target.name] = e.target.value
return updatedLoginData;
        });
    }
    console.log("loginData:", loginData);
    return (
        <Container className="mt-4">
            <Row>
                <Col>
                    <h4 className="text-center">Login</h4>
                </Col>
            </Row>

            <Row className="justify-content-center">
                <Col md={6}>
                    <Form onSubmit={handleSubmit} noValidate validated={validated}>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control type="email" name="email" placeholder="Enter email" required onChange={handleChange} />
                            <Form.Text className="text-muted">
                                We'll never share your email with anyone else.
                            </Form.Text>
                            <Form.Control.Feedback type="invalid">
                                Please enter a valid email address.
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Password</Form.Label>
                            <Form.Control type="password" name="password" placeholder="Password" required onChange={handleChange} />
                            <Form.Control.Feedback type="invalid">
                                Please enter a valid password.
                            </Form.Control.Feedback>
                        </Form.Group>


                        <Button variant="dark" type="submit">
                            Login
                        </Button>
                    </Form>
                </Col>
            </Row>
            <Row className="justify-content-center mt-3">
                <Col md={6} className="text-center">
                    <p>Don't have an account? <Link to="/register">Register here</Link></p>
                </Col>
            </Row>
        </Container>
    );
}

export default Login;