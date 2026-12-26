import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import Dashboard from "./Dashboard";

function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");  // stores the email input value
  const [password, setPassword] = useState("");  // stores the password input value

  const [error, setError] = useState(""); // stores any error messages
  const [loading, setLoading] = useState(false); // indicates whether the login request is in progress
  const [message, setMessage] = useState("");  // stores any success messages

  const navigate = useNavigate();  // moves the user to a different route after successful login

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {  // sends a POST request to the backend API for login
        email, 
        password,
        });

      
      if (!response.data.token || !response.data.user) {
         throw new Error("Invalid login response from server.");
      }

      login(response.data.user, response.data.token);
      //Redirect based on user role
      if (response.data.user.role === "recruiter") {
        navigate("/recruiter/dashboard");
      } else {
        navigate("/dashboard");
      }
      // Store the token and user data in localStorage for session persistence
      // localStorage.setItem("token", response.data.token);
      // localStorage.setItem("user", JSON.stringify(response.data.user));
      
      setMessage(response.data.message || "Login successful! Redirecting...");
      } catch (error) {
      console.error(
        "Login failed:", 
        error.response?.data || error.message
      );

      setError(error.response?.data?.message ||
         "Login failed. Please try again."
        );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back!</h1>
        <p>Login to continue your internship journey.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">

            {message && (
              <div className="success-message">
                {message}
              </div>
            )}

            {error && (
              <div className="server-error">
                {error}
              </div>
            )}

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
              type="submit"
              className="auth-btn"
              disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;