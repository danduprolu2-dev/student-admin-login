import React from "react";
import users from "../../data/users";

const AdminDashboard = () => {
  const totalStudents = users.filter((u) => u.role === "student").length;
  const totalCourses = 12; // dummy

  return (
    <div className="dashboard">
      <h2>Welcome Admin</h2>
      <div className="card-grid">
        <div className="card">
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>
        <div className="card">
          <h3>Total Courses</h3>
          <p>{totalCourses}</p>
        </div>
        <div className="card">
          <h3>Reports</h3>
          <p>Monthly and term reports</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
