
import 'bootstrap/dist/css/bootstrap.min.css';

import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { ToastContainer } from 'react-toastify';

import { addToCart } from './redux/productSlice';

import ProductDetails from './pages/ProductDetails';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Products from "./pages/Products";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyAccount from './pages/MyAccount.jsx';
import Unauthorized from './pages/Unauthorized.jsx';

import Protect from './utils/Protect.jsx';

import ListProduct from './admin/ListProduct.jsx';
import AddProduct from './admin/AddProduct.jsx';
import EditProduct from './admin/EditProduct.jsx';
import ListUsers from './admin/Listusers.jsx';
import Dashboard from "./admin/Dashboard.jsx";

import PublicLayout from './layout/PublicLayout.jsx';
import AdminLayout from './layout/AdminLayout.jsx';

function App() {

    const dispatch = useDispatch();

    const { user } = useSelector(
        (state) => state.userState
    );

    const [theme, setTheme] = useState("light");

    // ADD TO CART USING CURRENT USER ID
    const handleAddToCart = (product) => {

        dispatch(addToCart({
            userId: user?.id || "guest",
            product
        }));

    };

    // THEME TOGGLE
    const toggleTheme = () => {

        if (theme === "light") {
            setTheme("dark");
        } else {
            setTheme("light");
        }

    };

    // PRODUCTS
    const products = [
        {
            id: 1,
            name: "Nike Air Max",
            brand: "Nike",
            category: "Sneakers",
            price: 8999,
            rating: 4.8,
            stock: 15,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
        },
        {
            id: 2,
            name: "Adidas Ultraboost",
            brand: "Adidas",
            category: "Running Shoes",
            price: 10999,
            rating: 4.7,
            stock: 20,
            image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500"
        },
        {
            id: 3,
            name: "Classic White Sneakers",
            brand: "Puma",
            category: "Sneakers",
            price: 3499,
            rating: 4.5,
            stock: 30,
            image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
        },
        {
            id: 4,
            name: "Air Jordan High",
            brand: "Jordan",
            category: "Basketball Shoes",
            price: 12999,
            rating: 4.9,
            stock: 10,
            image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500"
        },
        {
            id: 5,
            name: "Nike Running Shoes",
            brand: "Nike",
            category: "Running Shoes",
            price: 5999,
            rating: 4.6,
            stock: 25,
            image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500"
        },
        {
            id: 6,
            name: "Canvas Casual Shoes",
            brand: "Converse",
            category: "Casual Shoes",
            price: 2999,
            rating: 4.4,
            stock: 18,
            image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500"
        },
        {
            id: 7,
            name: "New Balance 574",
            brand: "New Balance",
            category: "Sneakers",
            price: 7499,
            rating: 4.7,
            stock: 12,
            image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500"
        },
        {
            id: 8,
            name: "Puma Sports Shoes",
            brand: "Puma",
            category: "Sports Shoes",
            price: 4599,
            rating: 4.3,
            stock: 22,
            image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
        },
        {
            id: 9,
            name: "High Top Sneakers",
            brand: "Converse",
            category: "Sneakers",
            price: 3999,
            rating: 4.5,
            stock: 16,
            image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500"
        },
        {
            id: 10,
            name: "Adidas Street Shoes",
            brand: "Adidas",
            category: "Casual Shoes",
            price: 5499,
            rating: 4.6,
            stock: 14,
            image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500"
        }
    ];

    return (

        <BrowserRouter>

            <Routes>

                {/* PUBLIC ROUTES */}

                <Route element={<PublicLayout />}>

                    <Route
                        path="/"
                        element={
                            <Home
                                handleAddToCart={handleAddToCart}
                            />
                        }
                    />

                    <Route
                        path="/details/:productId"
                        element={
                            <ProductDetails
                                products={products}
                                handleAddToCart={handleAddToCart}
                            />
                        }
                    />

                    <Route path="/about" element={<About />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="/cart" element={<Cart />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/register" element={<Register />} />

                    <Route path="/list" element={<Products />} />

                    {/* PROTECTED PUBLIC ROUTES */}

                    <Route element={<Protect />}>

                        <Route path="/checkout" element={<Checkout />} />

                        <Route
                            path="/order-success"
                            element={<OrderSuccess />}
                        />

                        <Route path="/myaccount" element={<MyAccount />} />

                    </Route>

                </Route>

                {/* ADMIN AND SELLER PRODUCT ROUTES */}

                <Route element={<Protect allowedRoles={["admin", "seller"]} />}>

                    <Route path="/products/" element={<AdminLayout />}>

                        <Route path="list" element={<ListProduct />} />

                        <Route path="add" element={<AddProduct />} />

                        <Route path="edit/:id" element={<EditProduct />} />

                    </Route>

                </Route>

                {/* ADMIN ROUTES */}

                <Route element={<Protect allowedRoles={["admin"]} />}>

                    <Route path="/admin/" element={<AdminLayout />}>

                        <Route path="users" element={<ListUsers />} />

                    </Route>

                </Route>

                {/* DASHBOARD */}

                <Route
                    element={
                        <Protect allowedRoles={["admin", "seller", "user"]} />
                    }
                >

                    <Route element={<AdminLayout />}>

                        <Route path="/dashboard" element={<Dashboard />} />

                    </Route>

                </Route>

                {/* UNAUTHORIZED */}

                <Route element={<Protect />}>

                    <Route
                        path="/unauthorized"
                        element={<Unauthorized />}
                    />

                </Route>

            </Routes>

            <ToastContainer />

        </BrowserRouter>

    );
}

export default App;
