import React from "react";
import LoginForm from "../components/LoginForm.jsx";

const Login = () => (
  <div className="login-page">
    <div className="login-wrap">
      <div className="hero">
        <h1>Welcome to Student Admin Portal</h1>
        <p>Sign in to continue to your dashboard</p>
      </div>
      <LoginForm />
    </div>
  </div>
);

export default Login;
