
import { Container, Table, Button, Modal } from "react-bootstrap";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteProduct } from "../redux/productSlice";
import { toast } from "react-toastify";
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";

function ListProduct() {


    const { user } = useSelector(
        (state) => state.userState
    );

    const { products } = useSelector(
        (state) => state.productState
    );

    const dispatch = useDispatch();

    const isAdmin = user?.role === "admin";


    const displayedProducts = isAdmin
        ? products
        : products.filter(
            (p) => p.sellerId === user?.id
        );

    const [deleteProductIndex, setDeleteProductIndex] = useState(null);
    const [show, setShow] = useState(false);

    const handleClose = () => {
        setShow(false);
        setDeleteProductIndex(null);
    };

    const handleShow = () => setShow(true);

    const handleProductDelete = (productId) => {
        setDeleteProductIndex(productId);
        handleShow();
    };

    const confirmProductDelete = () => {

        if (deleteProductIndex === null) {
            return;
        }

        dispatch(deleteProduct(deleteProductIndex));

        toast.success("Product deleted!");

        handleClose();
    };

    return (
        <Container className="mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h4>
                    {isAdmin ? "All Products" : "My Products"}
                </h4>

                <Button variant="success" as={Link} to="/products/add">
                    Add Product
                </Button>

            </div>

            <Table striped bordered hover responsive>

                <thead>
                    <tr>
                        <th>#</th>
                        <th>Photo</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {displayedProducts.length > 0 ? (

                        displayedProducts.map((product, i) => (

                            <tr key={product.id}>

                                <td>{i + 1}</td>

                                <td>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        width="80"
                                    />
                                </td>

                                <td>{product.name}</td>

                                <td>₹{product.price}</td>

                                <td>{product.stock}</td>

                                <td>

                                    <Button
                                        variant="success"
                                        as={Link}
                                        to={`/products/edit/${product.id}`}
                                    >
                                        <CiEdit size={20} />
                                    </Button>

                                    <Button
                                        variant="danger"
                                        onClick={() =>
                                            handleProductDelete(product.id)
                                        }
                                        className="ms-2"
                                    >
                                        <MdDelete size={14} />
                                    </Button>

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>
                            <td colSpan="6" className="text-center">
                                No products found.
                            </td>
                        </tr>

                    )}

                </tbody>

            </Table>

       

            <Modal show={show} onHide={handleClose}>

                <Modal.Header closeButton>
                    <Modal.Title>Delete Product</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    Are you sure you want to delete this product?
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
                        onClick={confirmProductDelete}
                    >
                        Delete
                    </Button>

                </Modal.Footer>

            </Modal>

        </Container>
    );
}

export default ListProduct;
