import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here, add authentication logic if needed
    navigate("/dashboard");
  };

  return (
      <div style={{ maxWidth: "300px", margin: "auto", paddingTop: "100px" }}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Username</label>
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />
          </div>
          <div style={{ marginTop: "10px" }}>
            <label>Password</label>
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
          </div>
          <button style={{ marginTop: "10px" }} type="submit">
            Login
          </button>
        </form>
      </div>
  );
};

export default Login;
