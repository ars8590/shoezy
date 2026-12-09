import { Container, Table, Button } from 'react-bootstrap';

function ListProduct({ products }) {

    return (
        <Container className="mt-4">

            <h4>List Products</h4>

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
                    {products.map((product, i) => (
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
                                <Button variant="warning">
                                    Edit
                                </Button>

                                <Button variant="danger" className="ms-2">
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </Table>

        </Container>
    );
}

export default ListProduct;