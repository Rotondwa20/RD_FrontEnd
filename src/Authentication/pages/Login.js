import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../pagescss/Login.css';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      // Send email and password as query params
      const response = await axios.post(
        "http://localhost:8080/rideloopdb/users/login",
        null, // no body needed
        { params: { email, password } } // backend reads @RequestParam
      );

      const user = response.data;

      if (!user) {
        setMessage("User not found");
        return;
      }

      // Save logged-in user in localStorage
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      console.log(`${user.username} (ID: ${user.userID}) login successful`);

      const role = user.role?.toUpperCase() || "CUSTOMER";
      setMessage(`Logged in as ${role}`);

      // Redirect based on role
      if (role === "ADMIN") {
        navigate("/AdminDashboard");
      } else {
        navigate("/Profile", { state: { userID: user.userID, username: user.username } });
      }

    } catch (error) {
      console.error("Login error:", error);

      // Show backend message if available
      if (error.response && error.response.data) {
        setMessage(error.response.data);
      } else {
        setMessage("Server error. Try again later.");
      }
    }
  };

  return (
    <div className="App">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Login</h2>

        <div>
          <label className="login-label">Email</label>
          <input
            type="email"
            className="login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label className="login-label">Password</label>
          <input
            type="password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit" className="login-button">Login</button>

        {message && <p className="login-error">{message}</p>}
      </form>
    </div>
  );
}

export default Login;
