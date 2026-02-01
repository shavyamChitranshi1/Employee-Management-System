import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import RoleProtectedRoute from "./Components/RoleProtectedRoute";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import EmployeeDetails from "./pages/EmployeeDetails";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        <Route path="/login" element={<Login />} />


        <Route
          path="/employees"
          element={<RoleProtectedRoute allowedRoles={["admin"]}> <Employees /> </RoleProtectedRoute>}
        />

        <Route
          path="/add-employee"
          element={
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <AddEmployee />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/employee/:id"
          element={
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <EmployeeDetails />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/employee-dashboard"
          element={
            <RoleProtectedRoute allowedRoles={["employee"]}>
              <EmployeeDashboard />
            </RoleProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
