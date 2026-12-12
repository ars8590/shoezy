import { Container, Row, Col, Card } from "react-bootstrap";
import { useSelector } from "react-redux";

import {
    MdInventory,
    MdPeople,
    MdPerson,
    MdShoppingCart,
    MdRemoveShoppingCart
} from "react-icons/md";

function Dashboard({ cartItems = [] }) {

    const { user, users } = useSelector(
        (state) => state.userState
    );

    const { products } = useSelector(
        (state) => state.productState
    );

    // Admin counts

    const totalProducts = products.length;

    const totalUsers = users.length;

    const activeUsers = users.filter(
        (u) => u.status !== false
    ).length;


    // Seller counts

    const sellerProducts = products.filter(
        (p) => p.sellerId === user?.id
    );

    const sellerProductCount = sellerProducts.length;

    const outOfStock = sellerProducts.filter(
        (p) => Number(p.stock) === 0
    ).length;


    // Normal user counts

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity, 0
    );

    const availableProducts = products.filter(
        (p) => Number(p.stock) > 0
    ).length;


    // Role-based cards

    let cards = [];
    let heading = "";

    if (user?.role === "admin") {

        heading = "Admin Dashboard";

        cards = [
            {
                title: "Total Products",
                count: totalProducts,
                color: "primary",
                icon: <MdInventory size={35} />
            },
            {
                title: "Total Users",
                count: totalUsers,
                color: "secondary",
                icon: <MdPeople size={35} />
            },
            {
                title: "Active Users",
                count: activeUsers,
                color: "success",
                icon: <MdPerson size={35} />
            }
        ];

    } else if (user?.role === "seller") {

        heading = "Seller Dashboard";

        cards = [
            {
                title: "My Products",
                count: sellerProductCount,
                color: "primary",
                icon: <MdInventory size={35} />
            },
            {
                title: "Out of Stock",
                count: outOfStock,
                color: "danger",
                icon: <MdRemoveShoppingCart size={35} />
            }
        ];

    } else if (user?.role === "user") {

        heading = "User Dashboard";

        cards = [
            {
                title: "Cart Items",
                count: cartCount,
                color: "primary",
                icon: <MdShoppingCart size={35} />
            },
            {
                title: "Available Products",
                count: availableProducts,
                color: "secondary",
                icon: <MdInventory size={35} />
            },
            {
                title: "Account Status",
                count: user.status !== false ? "Active" : "Inactive",
                color: user.status !== false ? "success" : "danger",
                icon: <MdPerson size={35} />
            }
        ];
    }

    return (
        <Container fluid className="p-4">

            <h3>{heading}</h3>

            <p className="text-muted">
                Welcome back, {user?.fullName || user?.fullname}
            </p>

            <Row className="g-3">

                {cards.map((card) => (

                    <Col xs={12} sm={6} lg={4} key={card.title}>

                        <Card className="shadow-sm h-100">

                            <Card.Body>

                                <div className={`text-${card.color} mb-3`}>
                                    {card.icon}
                                </div>

                                <Card.Title>
                                    {card.title}
                                </Card.Title>

                                <h2 className={`text-${card.color}`}>
                                    {card.count}
                                </h2>

                            </Card.Body>

                        </Card>

                    </Col>

                ))}

            </Row>

        </Container>
    );
}

export default Dashboard;