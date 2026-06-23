import React from "react";

const ManageCourses = () => {
  const courses = [
    { id: 1, title: "Mathematics" },
    { id: 2, title: "Physics" },
    { id: 3, title: "Computer Science" },
    { id: 4, title: "History" },
  ];

  return (
    <div className="container">
      <h2>Manage Courses</h2>
      <div className="card">
        <ul className="list">
          {courses.map((c) => (
            <li key={c.id}>{c.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ManageCourses;
