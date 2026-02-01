import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Form.css";
import EmployeeForm from "../Components/EmployeeForm";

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
      });
  }, [id]);

  const handleUpdate = async () => {
    await fetch(`http://localhost:3000/employees/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, position }),
    });

    navigate("/employees");
  };
  const handleSave = async()=>{
    try{
      await fetch("https://localhost:3000/employees",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name,age,position})
      });
      navigate("/employees");
    }catch(error){
      console.error("Error:",error);
    }
  }
  return (
    <EmployeeForm
      title={"Add Employee"}
      name={name}
      age={age}
      position={position}
      setName={setName}
      setAge={setAge}
      setPosition={setPosition} 
      submitText={"Add"}
      onSubmit={handleSave}
      onCancel={() => navigate("/employees")}
    />
  );
}

export default EmployeeDetails;
