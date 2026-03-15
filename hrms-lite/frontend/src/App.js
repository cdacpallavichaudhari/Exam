import React from "react";
import EmployeePage from "./components/EmployeePage";
import AttendancePage from "./components/AttendancePage";

function App() {

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>

      <h1>HRMS Lite</h1>

      <EmployeePage />

      <hr />

      <AttendancePage />

    </div>
  );
}

export default App;