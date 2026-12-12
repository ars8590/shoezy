import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import * as formik from 'formik';
import * as yup from 'yup';
import { userRegister } from '../redux/userSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Register() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { Formik } = formik;

    const schema = yup.object().shape({
        fullName: yup.string()
            .required("Please enter name  of product")
            .min(2, "Minimum 2 characters")
            .max(50, "Maximum 50 characters"),

        email: yup.string()
            .required("Please enter email")
            .email("Please enter a valid email"),

        password: yup.string()
            .required("Please enter password"),

        confirmPassword: yup.string()
            .required("Please confirm password")
            .oneOf([yup.ref("password")], "Passwords must match")

    });

    const handleRegister = (values) => {

    values.id = Date.now();
    values.role = "user";
    values.status = true;
    delete values.confirmPassword;

    dispatch(userRegister(values));

    toast.success("User registered successfully!");

    navigate("/login");
};

    return (
        <Container className="mt-4">
            <Row>
                <Col>
                    <h4 className="text-center">Register</h4>
                </Col>
            </Row>

            <Row className="justify-content-center">
                <Col md={6}>
                    <Formik
                        validationSchema={schema}
                        onSubmit={handleRegister}
                        initialValues={{
                            fullName: "",
                            email: "",
                            password: "",
                            confirmPassword: ""

                        }}
                    >
                        {({ handleSubmit,handleChange,
                            values, touched, errors }) => (

                            <Form onSubmit={handleSubmit} noValidate >
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                     type="text"
                                    name="fullName"
                                     placeholder="Enter full name"
                                      value={values.fullName}
                                      isValid={touched.fullName && !errors.fullName}
                                      isInvalid={touched.fullName && !!errors.fullName}
                                        onChange={handleChange}
                                       />

                                    <Form.Control.Feedback type="invalid">
                                       {errors.fullName}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control 
                                    type="email"
                                     name="email"
                                      placeholder="Enter email"
                                       value={values.email}
                                        isValid={touched.email && !errors.email}
                                         isInvalid={touched.email && !!errors.email}
                                         onChange={handleChange}
                                        />
                                    <Form.Text className="text-muted">
                                        We'll never share your email with anyone else.
                                    </Form.Text>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.email}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                     type="password" 
                                     name="password"
                                      placeholder="Password"
                                      value={values.password}
                                       isValid={touched.password && !errors.password}
                                        isInvalid={touched.password && !!errors.password}
                                         onChange={handleChange}
                                         required />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.password}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label>Confirm Password</Form.Label>
                                    <Form.Control
                                     type="password"
                                      name="confirmPassword"
                                       placeholder="Confirm Password"
                                        value={values.confirmPassword} 
                                        isValid={touched.confirmPassword && !errors.confirmPassword} 
                                        isInvalid={touched.confirmPassword && !!errors.confirmPassword}
                                         onChange={handleChange}
                                         />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.confirmPassword}
                                    </Form.Control.Feedback>
                                </Form.Group>
                                <Button variant="dark" type="submit">
                                    Register
                                </Button>
                            </Form>

                        )}
                    </Formik>
                </Col>
            </Row>

        </Container>
    );
}

export default Register;