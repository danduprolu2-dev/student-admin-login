import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { role } = useAuth();

  return (
    <aside className="sidebar">
      {role === "student" && (
        <nav>
          <h4>Student Menu</h4>
          <NavLink to="/student" end>
            Dashboard
          </NavLink>
          <NavLink to="/student/profile">Profile</NavLink>
          <NavLink to="/student/courses">Courses</NavLink>
          <NavLink to="/student/marks">Marks</NavLink>
        </nav>
      )}

      {role === "admin" && (
        <nav>
          <h4>Admin Menu</h4>
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <NavLink to="/admin/students">Manage Students</NavLink>
          <NavLink to="/admin/courses">Manage Courses</NavLink>
          <NavLink to="/admin/reports">Reports</NavLink>
        </nav>
      )}
    </aside>
  );
};

export default Sidebar;
