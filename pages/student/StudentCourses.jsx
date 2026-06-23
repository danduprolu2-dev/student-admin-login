import React from "react";

const StudentCourses = () => {
  const courses = [
    { id: 1, name: "Mathematics" },
    { id: 2, name: "Physics" },
    { id: 3, name: "Computer Science" },
  ];

  return (
    <div className="container">
      <h2>My Courses</h2>
      <div className="card">
        <ul className="list">
          {courses.map((c) => (
            <li key={c.id}>{c.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default StudentCourses;
