import "../pages/Form.css";

function EmployeeForm({
  title,
  name,
  age,
  position,
  setName,
  setAge,
  setPosition,
  onSubmit,
  onCancel,
  submitText,
}) {
  return (
    <div className="page-container">
      <div className="card">
        <h2>{title}</h2>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            placeholder="Enter age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Position</label>
          <input
            type="text"
            placeholder="Enter position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
          />
        </div>

        <div className="button-group">
          <button className="btn primary" onClick={onSubmit}>
            {submitText}
          </button>

          <button className="btn secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeForm;
