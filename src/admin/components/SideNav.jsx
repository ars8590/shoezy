import Nav from "react-bootstrap/Nav";
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";


import {
    MdDashboard,
    MdInventory,
    MdAddBox,
    MdPeople,
    MdStorefront,
    
} from "react-icons/md";

import { IoBagOutline } from "react-icons/io5";
import "./SideNav.css";

function SideNav({ onNavigate })  {


    const { user } = useSelector(
        (state) => state.userState
    );

    const isAdmin = user?.role === "admin";

    const isAdminOrSeller =
        user?.role === "admin" || user?.role === "seller";



    return (
        <div className="admin-sidebar d-flex flex-column p-3">

            <Link to="/" className="sidebar-brand">
                <IoBagOutline size={28} />
                <span>Shoezy</span>
            </Link>

            <small className="sidebar-subtitle">
                {isAdmin ? "ADMIN PANEL" : "SELLER PANEL"}
            </small>

            <hr />

            <Nav className="flex-column gap-2">

                <small className="sidebar-heading">
                    OVERVIEW
                </small>

             <Nav.Link
    as={NavLink}
    to="/dashboard"
    onClick={onNavigate}
>
    <MdDashboard size={22} />
    Dashboard
</Nav.Link>

                {isAdminOrSeller && (
                    <>
                        <small className="sidebar-heading">
                            PRODUCT MANAGEMENT
                        </small>

                        <Nav.Link
                            as={NavLink}
                            to="/products/list"
                               onClick={onNavigate}
                        >
                            <MdInventory size={22} />
                            List Products
                        </Nav.Link>

                        <Nav.Link
                            as={NavLink}
                            to="/products/add"
                               onClick={onNavigate}
                        >
                            <MdAddBox size={22} />
                            Add Product
                        </Nav.Link>
                    </>
                )}

                {isAdmin && (
                    <>
                        <small className="sidebar-heading">
                            USER MANAGEMENT
                        </small>

                        <Nav.Link
                            as={NavLink}
                            to="/admin/users"
                               onClick={onNavigate}
                        >
                            <MdPeople size={22} />
                            List Users
                        </Nav.Link>
                    </>
                )}

                <hr />

                <Nav.Link as={Link} to="/"
                   onClick={onNavigate}>
                    <MdStorefront size={22} />
                    View Website
                </Nav.Link>

    

            </Nav>

            <div className="mt-auto pt-4 text-center">
                <small className="sidebar-subtitle">
                    © 2026 Shoezy
                </small>
            </div>

        </div>
    );
}

export default SideNav;