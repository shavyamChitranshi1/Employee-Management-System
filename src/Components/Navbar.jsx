import { NavLink, useNavigate } from "react-router-dom";
import "../style/Navbar.css"
function Navbar() {
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const role = localStorage.getItem("role");

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <h3 className="logo">Employee Dashboard</h3>

            <div className="nav-links">

                {isLoggedIn && role === "employee" && (
                    <NavLink to="/employee-dashboard" className="nav-link">
                        My Dashboard
                    </NavLink>
                )}

                {isLoggedIn && role === "admin" && (
                    <>
                        <NavLink to="/employees" className="nav-link">
                            Employees
                        </NavLink>

                        <NavLink to="/add-employee" className="nav-link">
                            Add Employee
                        </NavLink>
                    </>
                )}

                {isLoggedIn && (
                    <button className="btn secondary" onClick={handleLogout}>
                        Logout
                    </button>
                )}

            </div>
        </nav>
    );
}

export default Navbar;
