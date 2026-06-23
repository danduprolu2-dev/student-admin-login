import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header>
      <div>Student Admin System</div>
      <div>
        {currentUser ? (
          <>
            <div>
              <span>{currentUser.name}</span> - <span>{currentUser.role}</span>
            </div>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <div>Not signed in</div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
