import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useParams } from "react-router-dom";

const StudentProfile = () => {
  const { currentUser } = useAuth();
  const { id } = useParams();

  if (!currentUser) return <div className="container">No user data</div>;

  const shownId = id || currentUser.id;

  return (
    <div className="container">
      <h2>Profile</h2>
      <div className="card">
        <p>
          <strong>Name:</strong> {currentUser.name}
        </p>
        <p>
          <strong>Username:</strong> {currentUser.username}
        </p>
        <p>
          <strong>Role:</strong> {currentUser.role}
        </p>
        <p>
          <strong>ID:</strong> {shownId}
        </p>
      </div>
    </div>
  );
};

export default StudentProfile;
