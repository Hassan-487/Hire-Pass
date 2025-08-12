import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove token from sessionStorage
    sessionStorage.removeItem("token");

    // Redirect to login
    navigate("/login");
  };

  return (
    <div>
      <h1>Welcome to HirePass</h1>
      <p>Your journey to finding the perfect job starts here.</p>
      
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Home;
