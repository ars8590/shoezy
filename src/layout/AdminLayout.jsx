import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Offcanvas } from "react-bootstrap";
import { IoMenu } from "react-icons/io5";

import SideNav from "../admin/components/SideNav.jsx";
import Footer from "../components/Footer.jsx";
import MainNav from "../admin/components/MainNav.jsx";
import Dashboard from "../admin/Dashboard.jsx";
function AdminLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(true);

    const [show, setShow] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const handleClose = () => setShow(false);

    const handleShow = () => setShow(true);

    return (
        <div className="min-vh-100 d-flex flex-column">

            <div className="d-flex flex-grow-1">

                {/* Desktop Sidebar */}

                {sidebarOpen && (
                    <div className="d-none d-lg-block">
                        <SideNav />
                    </div>
                )}

                {/* Mobile Sidebar */}

                <Offcanvas
                    show={show}
                    onHide={handleClose}
                    placement="start"
                    className="d-lg-none"
                    style={{ width: "280px", maxWidth: "85vw" }}
                >
                    <Offcanvas.Header closeButton>
                        <Offcanvas.Title>Menu</Offcanvas.Title>
                    </Offcanvas.Header>

                    <Offcanvas.Body className="p-0">
                        <SideNav onNavigate={handleClose} />
                    </Offcanvas.Body>
                </Offcanvas>

                {/* Main Content */}

                <div
                    className="flex-grow-1"
                    style={{ minWidth: 0 }}
                >
<MainNav
    toggleSidebar={toggleSidebar}
    handleShow={handleShow}
/>
                    <Outlet />

                </div>

            </div>

            <Footer />

        </div>
    );
}

export default AdminLayout;