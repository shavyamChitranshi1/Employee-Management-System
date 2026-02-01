function EmployeeDashboard() {
  const role = localStorage.getItem("role");

  return (
    <div style={{ padding: "30px" }}>
      <h2>Employee Dashboard</h2>

      <p>
        <strong>Role:</strong> {role}
      </p>

      <div style={{ marginTop: "20px" }}>
        <h4>My Information</h4>
        <ul>
          <li>Leaves Remaining: 12</li>
          <li>Monthly Salary: ₹45,000</li>
          <li>Department: Engineering</li>
        </ul>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
