import React, { useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

function AttendancePage() {

  const [form, setForm] = useState({
    employee_id: "",
    date: "",
    status: "Present"
  });

  const [records, setRecords] = useState([]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const markAttendance = async () => {
    try {
      await axios.post(`${API}/attendance`, form);
      alert("Attendance marked");
    } catch (error) {
      alert("Error marking attendance");
    }
  };

  const getAttendance = async () => {
    try {
      const res = await axios.get(`${API}/attendance/${form.employee_id}`);
      setRecords(res.data);
    } catch (error) {
      alert("Error fetching attendance");
    }
  };

  return (
    <div>

      <h2>Attendance Management</h2>

      <input
        name="employee_id"
        placeholder="Employee ID"
        value={form.employee_id}
        onChange={handleChange}
      />

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button onClick={markAttendance}>Mark Attendance</button>

      <button onClick={getAttendance}>View Attendance</button>

      <hr />

      <h3>Attendance Records</h3>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {records.length === 0 ? (
            <tr>
              <td colSpan="3">No records</td>
            </tr>
          ) : (
            records.map((rec, index) => (
              <tr key={index}>
                <td>{rec.employee_id}</td>
                <td>{rec.date}</td>
                <td>{rec.status}</td>
              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default AttendancePage;