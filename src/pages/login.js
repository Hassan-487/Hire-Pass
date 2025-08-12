import { useState } from "react";
import { loginUser } from "../API/authapi";
import { FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import AuthLayout from "../components/authcomponent";
import { Link } from "react-router-dom";
import "./login.css";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const navigate=useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser(email, password);
      console.log("Login successful:", data);
      alert("Login successful!");
      navigate('/');
      
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <AuthLayout
      title="Login to your account"
      description="Welcome to HirePass developer portal."
    >
      <form onSubmit={handleLogin}>
        <div className="tag">Email</div>
        <div className="input-wrapper">
          <MdEmail className="input-icon" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="tag">Password</div>
        <div className="input-wrapper">
          <FaLock className="input-icon" />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <p style={{ padding: "3px", textAlign: "right" }}>
          <Link to="/forgetpassword">Forgot password?</Link>
        </p>

        <button type="submit">Login</button>
      </form>

      <p>
        Don’t have an account? <Link to="/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
