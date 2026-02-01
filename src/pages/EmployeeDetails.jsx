import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import EmployeeForm from "../Components/EmployeeForm";
import "./Form.css"; 

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [position, setPosition] = useState("");

 
  useEffect(() => {
    fetch(`http://localhost:3000/employees/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setAge(data.age);
        setPosition(data.position);
      })
      .catch((err) => console.error(err));
  }, [id]);

  // Update employee
  const handleUpdate = async () => {
    await fetch(`http://localhost:3000/employees/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, age, position }),
    });

    navigate("/employees");
  };

  return (
    <EmployeeForm
      title={`Edit Employee #${id}`}
      name={name}
      age={age}
      position={position}
      setName={setName}
      setAge={setAge}
      setPosition={setPosition}
      submitText="Update"
      onSubmit={handleUpdate}
      onCancel={() => navigate("/employees")}
    />
  );
}

export default EmployeeDetails;
