import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';

function Register() {
     const [validated, setValidated] = useState(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };
    const [registerData, setRegisterData] = useState({
        fullName: '',
        email: '',
        password: '',
    });
    const handleChange= (e)=>   {
        setRegisterData((prev) => {
            const updatedRegisterData = { ... prev};
updatedRegisterData[e.target.name] = e.target.value
return updatedRegisterData;
        });
    }
    console.log("registerData:", registerData);
    return (
        <Container className="mt-4">
            <Row>
                <Col>
                    <h4 className="text-center">Register</h4>
                </Col>
            </Row>

            <Row className="justify-content-center">
                <Col md={6}>
                    <Form onSubmit={handleSubmit} noValidate validated={validated}>
                               <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control type="text" name="fullName" placeholder="Enter full name" required onChange={handleChange} />
                         
                            <Form.Control.Feedback type="invalid">
                                Please enter a valid full name.
                            </Form.Control.Feedback>
                        </Form.Group>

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

       <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Confirm Password</Form.Label>
                            <Form.Control type="password" name="confirmpassword" placeholder="Confirm Password" required onChange={handleChange} />
                            <Form.Control.Feedback type="invalid">
                                Please enter a valid confirm password.
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Button variant="dark" type="submit">
                            Register
                        </Button>
                    </Form>
                </Col>
            </Row>
           
        </Container>
    );
}

export default Register;