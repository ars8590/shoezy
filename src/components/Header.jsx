
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import { IoBagOutline } from "react-icons/io5";
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { userLogout } from '../redux/userSlice';
import { toast } from 'react-toastify';

import './Header.css';

function Header() {

    const { user, isAuthenticated } = useSelector(
        (state) => state.userState
    );

    const { cartItemsByUser } = useSelector(
        (state) => state.productState
    );

    // Get current user's cart
    const userId = user?.id || "guest";

    const cartItems = cartItemsByUser[userId] || [];

    // Calculate total quantity
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const dispatch = useDispatch();
    const navigate = useNavigate();

    function handleLogout() {

        dispatch(userLogout());

        toast.success("User logged out successfully!");

        navigate('/login', { replace: true });
    }

    return (
        <Navbar expand="lg" className="shoezynavbar">

            <Container>

                <Navbar.Brand as={Link} to="/">
                    Shoezy
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                <Navbar.Collapse id="basic-navbar-nav">

                    <Nav>

                        <Nav.Link as={Link} to="/">
                            Home
                        </Nav.Link>

                        <Nav.Link as={Link} to="/list">
                            Products
                        </Nav.Link>

                        <Nav.Link as={Link} to="/about">
                            About
                        </Nav.Link>

                        <Nav.Link as={Link} to="/contact">
                            Contact Us
                        </Nav.Link>

                    </Nav>

                    <Nav className="ms-auto">

                        {!isAuthenticated && (
                            <Nav.Link as={Link} to="/login">
                                Login
                            </Nav.Link>
                        )}

                        <Nav.Link
                            as={Link}
                            to="/cart"
                            className="position-relative"
                        >

                            <IoBagOutline size={20} />

                            <span className="cart-count">
                                {cartCount}
                            </span>

                        </Nav.Link>

                        {isAuthenticated && (

                            <NavDropdown
                                className="ms-3"
                                title={
                                    user?.fullName?.[0]?.toUpperCase() || "Profile"
                                }
                                align="end"
                            >

                                <NavDropdown.Item
                                    as={Link}
                                    to="/dashboard"
                                >
                                    Dashboard
                                </NavDropdown.Item>

                                <NavDropdown.Item
                                    as={Link}
                                    to="/myaccount"
                                >
                                    My Account
                                </NavDropdown.Item>

                                <NavDropdown.Divider />

                                <NavDropdown.Item
                                    as="button"
                                    type="button"
                                    onClick={handleLogout}
                                    className="text-danger"
                                >
                                    Logout
                                </NavDropdown.Item>

                            </NavDropdown>

                        )}

                    </Nav>

                </Navbar.Collapse>

            </Container>

        </Navbar>
    );
}

export default Header;