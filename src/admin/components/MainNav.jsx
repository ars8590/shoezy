import { Navbar, Nav, NavDropdown, Container, Button } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { userLogout } from "../../redux/userSlice";
import { toast } from "react-toastify";

import { IoMenu, IoPersonCircleOutline } from "react-icons/io5";
import { MdLogout } from "react-icons/md";

function MainNav({ toggleSidebar, handleShow }) {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user = useSelector(
        (state) => state.userState.user
    );

    const handleLogout = () => {

        dispatch(userLogout());

        toast.success("User logged out successfully!");

        navigate("/login", { replace: true });
    };

    return (
        <Navbar className="bg-body border-bottom py-3">

            <Container fluid>

                {/* Desktop Sidebar Toggle */}

                <Button
                    variant="outline-secondary"
                    className="d-none d-lg-block"
                    onClick={toggleSidebar}
                    aria-label="Toggle sidebar"
                >
                    <IoMenu size={24} />
                </Button>

                {/* Mobile Sidebar Toggle */}

                <Button
                    variant="outline-secondary"
                    className="d-lg-none"
                    onClick={handleShow}
                    aria-label="Open menu"
                >
                    <IoMenu size={24} />
                </Button>

                <Navbar.Brand className="ms-3 d-none d-sm-block">
                    Shoezy Panel
                </Navbar.Brand>

                <Nav className="ms-auto">

                    <NavDropdown
                        align="end"
                        id="admin-profile"
                        title={
                            <>
                                <IoPersonCircleOutline size={26} />

                                <span className="ms-2">
                                    {user?.fullName || user?.fullname || "Profile"}
                                </span>
                            </>
                        }
                    >

                        <NavDropdown.Header>
                            Role: {user?.role}
                        </NavDropdown.Header>

                        <NavDropdown.Divider />

                        <NavDropdown.Item
                            as={Link}
                            to="/myaccount"
                        >
                            My Account
                        </NavDropdown.Item>

                        <NavDropdown.Divider />

                        <NavDropdown.Item
                            onClick={handleLogout}
                            className="text-danger"
                        >
                            <MdLogout size={18} className="me-2" />
                            Logout
                        </NavDropdown.Item>

                    </NavDropdown>

                </Nav>

            </Container>

        </Navbar>
    );
}

export default MainNav;