import React, { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";



function App() {
  const navigate = useNavigate();
  const [data,setData]=useState([]);
  const [name,setName]=useState("");
  const [age,setAge]=useState();
  const [position,setPosition]=useState("");
  const [isUpdate,setIsUpdate]=useState(false);
  const [id,setId]=useState();

  const handleDelete = async (id) => {
  if (!window.confirm('Are you sure you want to delete this employee?')) {
    return;
  }

  try {
    const response = await fetch(`http://localhost:3000/employees/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Failed to delete employee');
    }

    await response.json(); 
    fetchEmployees();
  } catch (error) {
    console.error('Error deleting employee:', error);
  }
};


  const handleEdit=(id)=>{
    setIsUpdate(true);
    const employeeToEdit=data.find((employee)=>employee.id===id);
    if(!employeeToEdit) return;
    setName(employeeToEdit.name);
    setAge(employeeToEdit.age);
    setPosition(employeeToEdit.position);
    setId(employeeToEdit.id);
  };
  const handleClear=()=>{
    setIsUpdate(false);
    setName("");
    setAge("");
    setPosition("");
  };
  const handleSave = async () => {
  try {
    const response = await fetch('http://localhost:3000/employees', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, age, position })
    });

    if (!response.ok) {
      throw new Error('Failed to save employee');
    }

    await response.json(); 

    handleClear();
    fetchEmployees();
  } catch (error) {
    console.error('Error saving employee:', error);
  }
};


 const handleUpdate = async () => {
  try {
    const response = await fetch(`http://localhost:3000/employees/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, age, position })
    });

    if (!response.ok) {
      throw new Error('Failed to update employee');
    }

    await response.json();

    handleClear();
    fetchEmployees();
  } catch (error) {
    console.error('Error updating employee:', error);
  }
};



  const fetchEmployees = async () => {
  try {
    const response = await fetch('http://localhost:3000/employees');

    if (!response.ok) {
      throw new Error('Failed to fetch employees');
    }

    const data = await response.json();
    setData(data);
  } catch (error) {
    console.error('Error fetching employees:', error);
  }
};


  useEffect(() => {
  fetchEmployees();
}, []);

  return (
    <div className="App">
      
      <table className='table table-hover'>
        <thead>
          <tr>
            <td>ID</td>
            <td>Name</td>
            <td>Age</td>
            <td>Position</td>
            <td>Actions</td>
          </tr>
        </thead>
        <tbody>
          {data.map((employee)=>(
            <tr>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.age}</td>
              <td>{employee.position}</td>
              <td>
                <button className='btn btn-primary' onClick={() => navigate(`/employee/${employee.id}`)}>
                  Edit
                </button>&nbsp;
                <button className='btn btn-danger' onClick={()=>handleDelete(employee.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  
}

export default App;
