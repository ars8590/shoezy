
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Offcanvas } from "react-bootstrap";

import SideNav from "../admin/components/SIdeNav.jsx";
import Footer from "../components/Footer.jsx";
import MainNav from "../admin/components/MainNav.jsx";

import "./AdminLayout.css";

function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [show, setShow] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen((prev) => !prev);
    };

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <div className="admin-layout">

            {/* Desktop Sidebar */}
            {sidebarOpen && (
                <div className="admin-sidebar-slot d-none d-lg-block">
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
            <div className="admin-main">

                <MainNav
                    toggleSidebar={toggleSidebar}
                    handleShow={handleShow}
                />

                <main className="admin-page">
                    <Outlet />
                </main>

                <Footer />

            </div>

        </div>
    );
}

export default AdminLayout;
