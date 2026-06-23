import React from "react";

const StudentMarks = () => {
  const marks = [
    { id: 1, subject: "Mathematics", mark: 90 },
    { id: 2, subject: "Physics", mark: 85 },
    { id: 3, subject: "Computer Science", mark: 88 },
  ];

  return (
    <div className="container">
      <h2>Marks</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((m) => (
              <tr key={m.id}>
                <td>{m.subject}</td>
                <td>{m.mark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentMarks;
