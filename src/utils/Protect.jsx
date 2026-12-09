import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

const Protect = ()=>{

const {isAuthenticated} = useSelector((state) => state.userState);

if(!isAuthenticated){
return <Navigate to={"/login"} />
}
return(
    <Outlet />
)
}
export default Protect;