import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import * as formik from 'formik';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addProduct } from '../redux/productSlice';

function AddProduct() {
    const { user } = useSelector(
    (state) => state.userState
);

    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const schema = yup.object().shape({

        name: yup.string()
            .required("Please enter name"),

        price: yup.number()
            .required("Please enter price")
            .positive("Price must be positive"),

        description: yup.string()
            .required("Please enter description"),

        image: yup.string()
            .required("Add product image"),

        stock: yup.number()
            .required("Please enter stock")
            .min(0, "Stock cannot be negative")
            .integer("Enter a whole number")
    });

    const handleAddProduct = (values) => {

        const product = { ...values, id: Date.now() };
           values.sellerId = user.role === "seller" ? user.id : null;

        dispatch(addProduct(product));

        toast.success("Product added successfully!");

        navigate("/products/list");
    };

    return (
        <Container className="mt-4">

            <Row className="justify-content-center">
                <Col md={6}>

                    <h4 className="text-center">
                        Add Product
                    </h4>

                    <Formik
                        validationSchema={schema}
                        onSubmit={handleAddProduct}
                        initialValues={{
                            name: "",
                            price: "",
                            description: "",
                            image: "",
                            stock: ""
                        }}
                    >

                        {({
                            handleSubmit,
                            handleChange,
                            handleBlur,
                            values,
                            touched,
                            errors
                        }) => (

                            <Form noValidate onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">
                                    <Form.Label>Product Name</Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="name"
                                        placeholder="Enter product name"
                                        value={values.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.name && !!errors.name}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.name}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Price</Form.Label>

                                    <Form.Control
                                        type="number"
                                        name="price"
                                        placeholder="Enter price"
                                        value={values.price}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.price && !!errors.price}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.price}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>

                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        name="description"
                                        placeholder="Enter description"
                                        value={values.description}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.description && !!errors.description}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.description}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Product Image</Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="image"
                                        placeholder="Enter image URL"
                                        value={values.image}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.image && !!errors.image}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.image}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Stock</Form.Label>

                                    <Form.Control
                                        type="number"
                                        name="stock"
                                        placeholder="Enter stock"
                                        value={values.stock}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.stock && !!errors.stock}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.stock}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Button variant="dark" type="submit">
                                    Add Product
                                </Button>

                            </Form>
                        )}

                    </Formik>
                </Col>
            </Row>
        </Container>
    );
}

export default AddProduct;