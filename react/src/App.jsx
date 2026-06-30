import { useState } from "react";
import "./App.css";

function App() {
  const [employee, setEmployee] = useState("");
  const [reason, setReason] = useState("");
  const [filter, setFilter] = useState("");

  const [leaves, setLeaves] = useState([
    {
      id: 1,
      employee: "yuvasri m",
      reason: "Medical Leave",
      status: "Pending",
    },
  ]);

  const applyLeave = () => {
    if (employee === "" || reason === "") {
      alert("Please fill all fields");
      return;
    }

    setLeaves([
      ...leaves,
      {
        id: Date.now(),
        employee,
        reason,
        status: "Pending",
      },
    ]);

    setEmployee("");
    setReason("");
  };

  const updateStatus = (id, status) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id ? { ...leave, status } : leave
      )
    );
  };

  const filteredLeaves = leaves.filter((leave) =>
    leave.employee.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h1>HR Employee Leave Management Tool</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Employee Name"
          value={employee}
          onChange={(e) => setEmployee(e.target.value)}
        />

        <input
          type="text"
          placeholder="Leave Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <button onClick={applyLeave}>Apply Leave</button>
      </div>

      <input
        className="filter"
        type="text"
        placeholder="Filter by Employee"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.employee}</td>
              <td>{leave.reason}</td>
              <td>{leave.status}</td>
              <td>
                <button onClick={() => updateStatus(leave.id, "Approved")}>
                  Approve
                </button>

                <button onClick={() => updateStatus(leave.id, "Rejected")}>
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;