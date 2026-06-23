import React from "react";

const Reports = () => {
  const stats = [
    { id: 1, title: "Active Students", value: 120 },
    { id: 2, title: "Open Courses", value: 12 },
    { id: 3, title: "Avg Attendance", value: "89%" },
  ];

  return (
    <div className="container">
      <h2>Reports</h2>
      <div className="card-grid">
        {stats.map((s) => (
          <div className="card" key={s.id}>
            <h3>{s.title}</h3>
            <p>{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
