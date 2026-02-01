import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../pages/Form.css";

function Login() {
  const [role, setRole] = useState("admin");
  const navigate = useNavigate();

  const handleLogin = () => {
    
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", role);

    navigate("/employee-dashboard");
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Login</h2>

        <div className="form-group">
          <label>Select Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="admin">Admin</option>
            <option value="employee">Employee</option>
          </select>
        </div>

        <button className="btn primary" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
