import Container from 'react-bootstrap/Container';
import { useContext } from "react";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { IoBagOutline } from "react-icons/io5";
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { UserContext } from '../context/UserContext';
import { ThemeContext } from '../context/ThemeContext';
import { useDispatch, useSelector } from 'react-redux';
import { userLogout } from '../redux/userSlice';


function Header({ cartItems }) {
  const {user}=useContext(UserContext);
   const { setUser } = useContext(UserContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isAuthenticated = useSelector((state) => state.userState.isAuthenticated);
const dispatch = useDispatch();
const navigate = useNavigate();
let buttonText;

function handleLogout() {
  dispatch(userLogout());
  setUser(null);
  navigate('/login', { replace: true });
}

if (theme === "light") {
    buttonText = "Dark Mode";
} else {
    buttonText = "Light Mode";
}
  return (
    <Navbar expand="lg" className="shoezynavbar">
      <Container>
        <Navbar.Brand href="/">Shoezy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav>
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="#link">Products</Nav.Link>
             <Nav.Link href="/about">About</Nav.Link>
              <Nav.Link href="/contact">Contact Us</Nav.Link>
            <NavDropdown title="Services" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
           <Nav className="ms-auto">
{!isAuthenticated && (
  <Nav.Link as={Link} to="/login">
    Login
</Nav.Link>
)}
{/* <Nav.Link as={Link} to = "/myaccount">user: {user?.fullname}</Nav.Link>
<Nav.Link as={Link} to ="/register">Register</Nav.Link> */}
          <Nav.Link as={Link} to="/cart" className="position-relative">
            <IoBagOutline size={20}/>
            <span className="cart-count">
    {cartItems.length}
</span>
 </Nav.Link>

          {isAuthenticated && (
  <NavDropdown title="Profile">
    <NavDropdown.Item as={Link} to="/myaccount">
      My Account
    </NavDropdown.Item>
              <NavDropdown.Item>My Orders</NavDropdown.Item>
              <NavDropdown.Divider />
       <NavDropdown.Item as="button" type="button" onClick={handleLogout}>
  Logout
</NavDropdown.Item>
            </NavDropdown>
)}
            <button onClick={toggleTheme} className="btn btn-secondary">
    {buttonText}
</button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
          );
        }


export default Header;