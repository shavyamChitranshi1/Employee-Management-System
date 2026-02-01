import {Navigate} from "react-router-dom";

function RoleProtecedRoute({children,allowedRoles}){
    const isLoggedIn =localStorage.getItem("isLoggedIn");
    const role = localStorage.getItem("role");
    if(!isLoggedIn)
    {
        return <Navigate to="/login" replace />;
    }
    if(!allowedRoles.includes(role))
    {
        return <Navigate to="/employees" replace />
    }
    return children;
}
export default RoleProtecedRoute;