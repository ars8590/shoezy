import { useSelector } from "react-redux";
import AdminDashboard from "./components/AdminDashboard";
import SellerDashboard from "./components/SellerDashboard";
import UserDashboard from "./components/UserDashboard";

function Dashboard() {

    const { user } = useSelector(
        (state) => state.userState
    );

    if (user?.role === "admin") {
        return <AdminDashboard />;
    }

    else if (user?.role === "seller") {
        return <SellerDashboard />;
    }

    else if (user?.role === "user") {
        return <UserDashboard />;
    }

    return <h4>Unauthorized</h4>;
}

export default Dashboard;