import { Col, Container, Form, Row, Pagination, InputGroup, Button } from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import { useSelector } from "react-redux";
import { useState, useMemo, useEffect, useRef } from "react";

function Products() {

    const { products } = useSelector(
        (state) => state.productState
    );

    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [currentPageNumber, setCurrentPageNumber] = useState(1);

const [productsPerPage, setProductsPerPage] = useState(1);
const searchRef = useRef(null);

  const filteredProducts = useMemo(() => {

    return products
        .filter((pr) =>
            pr.name.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {

            switch (sortBy) {

                case "high-low":
                    return b.price - a.price;

                case "low-high":
                    return a.price - b.price;

                case "name-asc":
                    return a.name.localeCompare(b.name);

                case "name-desc":
                    return b.name.localeCompare(a.name);

                default:
                    return 0;
            }

        });

}, [search, sortBy, products]);
const totalProducts = filteredProducts.length;
const totalPages = Math.ceil(totalProducts / productsPerPage);
const indexOfLastProduct = (currentPageNumber * productsPerPage) - 1;
const indexOfFirstProduct = indexOfLastProduct - productsPerPage + 1;
const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct + 1
);
useEffect(() => {

    setCurrentPageNumber(1);

}, [search, sortBy, productsPerPage]);
useEffect(() => {
    searchRef.current.focus();
}, []);
const handleClearSearch = () => {

    searchRef.current.value = "";

    setSearch("");
     searchRef.current.focus();

};

    return (
        <Container>

            <Row className="mt-4">

                <Col md={6}>
                    <h4>Products</h4>
                </Col>

           <Col md={4}>

    <InputGroup className="mb-3">

        <Form.Control
            ref={searchRef}
            type="text"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
        />

        <Button
            variant="outline-secondary"
            onClick={handleClearSearch}
        >
            Clear
        </Button>

    </InputGroup>

</Col>

                <Col md={2}>
                    <Form.Select
                        onChange={(e) => setSortBy(e.target.value)}
                    >

                        <option value="">Sort By</option>

                        <option value="high-low">
                            Price: High to Low
                        </option>

                        <option value="low-high">
                            Price: Low to High
                        </option>

                        <option value="name-asc">
                            Name: A to Z
                        </option>

                        <option value="name-desc">
                            Name: Z to A
                        </option>

                    </Form.Select>
                </Col>

            </Row>

            {currentProducts.length > 0 ? (

                <Row>

                    {currentProducts.map((product) => (

                        <ProductCard
                            key={product.id}
                            singleProduct={product}
                        />

                    ))}

                </Row>

            ) : (

                <Row>
                    <Col>
                        <h4 className="text-center mt-5">
                            Products not found!
                        </h4>
                    </Col>
                </Row>

            )}
{totalPages > 1 && (

    <Row className="my-4">

        <Col className="d-flex justify-content-end">

            <Pagination>

                <Pagination.First
                    disabled={currentPageNumber === 1}
                />

              <Pagination.Prev
    disabled={currentPageNumber === 1}
    onClick={() => setCurrentPageNumber(currentPageNumber - 1)}
/>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .map((page) => (

                        <Pagination.Item 
                        active={currentPageNumber===page}
                        onClick={() => setCurrentPageNumber(page)}
                        key={page}>
                            {page}
                        </Pagination.Item>

                    ))
                }
<Pagination.Next
    disabled={currentPageNumber === totalPages}
    onClick={() => setCurrentPageNumber(currentPageNumber + 1)}
/>

                <Pagination.Last
                    disabled={currentPageNumber === totalPages}
                />

            </Pagination>

        </Col>

    </Row>

)}

        </Container>
    );
}

export default Products;