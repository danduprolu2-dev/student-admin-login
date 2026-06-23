import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const StudentDashboard = () => {
  const { currentUser } = useAuth();
  const recent = ["Mathematics", "Physics", "Computer Science"];

  return (
    <div className="dashboard">
      <h2>Welcome Student</h2>
      <div>
        <Link to={`/student/profile/${currentUser?.id}`}>
          View dynamic profile route
        </Link>
      </div>
      <div className="card-grid">
        <div className="card">
          <h3>{currentUser?.name}</h3>
          <p>Student Name</p>
        </div>
        <div className="card">
          <h3>Recent Courses</h3>
          <ul>
            {recent.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Attendance</h3>
          <p>Attendance: 92%</p>
        </div>
        <div className="card">
          <h3>Marks</h3>
          <p>Avg: 88%</p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
