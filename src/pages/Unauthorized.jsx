import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Unauthorized() {
    return (
        <Container className="text-center mt-5">

            <h1>403</h1>

            <h3>Unauthorized Access</h3>

            <p>You do not have permission to access this page.</p>

            <Button as={Link} to="/" variant="dark">
                Go to Home
            </Button>

        </Container>
    );
}

export default Unauthorized;