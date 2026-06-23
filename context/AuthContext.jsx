import React, { createContext, useContext, useState, useEffect } from "react";
import usersDb from "../data/users";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem("currentUser");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  const isLoggedIn = !!currentUser;

  useEffect(() => {
    if (currentUser)
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    else localStorage.removeItem("currentUser");
  }, [currentUser]);

  const login = (username, password) => {
    const user = usersDb.find(
      (u) => u.username === username && u.password === password,
    );
    if (user) {
      setCurrentUser({
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role,
      });
      return { success: true, user };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role: currentUser?.role || null,
        login,
        logout,
        isLoggedIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
