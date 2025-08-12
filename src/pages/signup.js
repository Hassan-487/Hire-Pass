import React, { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/authcomponent";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { getNames, getCode } from "country-list";
import { FaGlobe,  FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { LuUser } from "react-icons/lu";
import { signupUser } from "../API/authapi";

const SignupPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    country: "",
    phone: "",
    dob: "",
  });

  const [countryCode, setCountryCode] = useState("us");
  const countries = getNames();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCountryChange = (e) => {
    const selectedCountry = e.target.value;
    setFormData({ ...formData, country: selectedCountry });
    const isoCode = getCode(selectedCountry)?.toLowerCase();
    if (isoCode) {
      setCountryCode(isoCode);
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      alert("Please fill all fields");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setStep(2);
  };

 

const handleSignup = async (e) => {
  e.preventDefault();
  try {
    const data = await signupUser(formData);
    console.log("Signup successful:", data);
    alert("Signup successful!");
    // Navigate to dashboard or login page
  } catch (err) {
    console.error("Signup error:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Signup failed");
  }
};


  // const inputWrapperStyle = {
  //   display: "flex", alignItems: "center",border: "1px solid #ccc",borderRadius: "5px",padding: "5px 10px",marginBottom: "10px",
  // };

  // const iconStyle = {
  //   color: "#ccc",
  //   marginRight: "8px",
  //   fontSize: "18px",     
  // };

  // const inputStyle = {
  //   border: "none",outline: "none",flex: 1,fontSize: "14px",
  // };

  return (
    <AuthLayout
      title="Sign Up To Get Hired"
      description="Enter your information"
      marginTop="-40px"
    >
      {step === 1 ? (
        <form onSubmit={handleNext}>
          <div className="tag">Email</div>
          <div style={{display: "flex", alignItems: "center",border: "1px solid #ccc",borderRadius: "5px",padding: "0px 10px",marginBottom: "10px",}}>
            <MdEmail style={{color: "#ccc", marginRight: "8px",fontSize: "18px",}} />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ border: "none",outline: "none",flex: 1,fontSize: "14px",}}
            />
          </div>

          <div className="tag">Password</div>
          <div style={{display: "flex", alignItems: "center",border: "1px solid #ccc",borderRadius: "5px",padding: "0px 10px",marginBottom: "10px",}}>
            <FaLock style={{color: "#ccc", marginRight: "8px",fontSize: "18px"}} />
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ border: "none",outline: "none",flex: 1,fontSize: "14px",}}
            />
          </div>

          <div className="tag">Confirm Password</div>
          <div style={{display: "flex", alignItems: "center",border: "1px solid #ccc",borderRadius: "5px",padding: "0px 10px",marginBottom: "10px"}}>
            <FaLock style={{color: "#ccc", marginRight: "8px",fontSize: "18px",}} />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              style={{ border: "none",outline: "none",flex: 1,fontSize: "14px",}}
            />
          </div>

          <button style={{ marginTop: "20px" }} type="submit">
            Next
          </button>

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      ) : (
        <form onSubmit={handleSignup}>
          <div className="tag">Full name</div>
          <div style={{display: "flex", alignItems: "center",border: "1px solid #ccc",borderRadius: "5px",padding: "0px 10px",marginBottom: "10px",}}>
            <LuUser style={{color: "#ccc", marginRight: "8px",fontSize: "18px",}} />
            <input
              type="text"
              name="fullName"
              placeholder="Enter your name"
              value={formData.fullName}
              onChange={handleChange}
              required
              style={{ border: "none",outline: "none",flex: 1,fontSize: "14px",}}
            />
          </div>

          <div className="tag">Which country are you based in?</div>
          <div style={{display: "flex", alignItems: "center",border: "1px solid #ccc",borderRadius: "5px",padding: "0px 10px",marginBottom: "10px"}}>
            <FaGlobe style={{color: "#ccc", marginRight: "8px",fontSize: "18px",}} />
            <select
              name="country"
              value={formData.country}
              onChange={handleCountryChange}
              required
              style={{ border: "none",outline: "none",flex: 1,fontSize: "14px",}}
            >
              <option value="">Select your country</option>
              {countries.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <div style={{ flex: 1 }}>
              <div className="tag">Add your mobile number</div>
              <PhoneInput
                country={countryCode}
                value={formData.phone}
                onChange={(value) =>
                  setFormData({ ...formData, phone: value })
                }
                disableDropdown={true}
                inputStyle={{ width: "100%" }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div className="tag">Date of birth</div>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
                style={{ width: "100%" }}
              />
            </div>
          </div>

          <button style={{ marginTop: "20px" }} type="submit">
            Sign Up
          </button>
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
};

export default SignupPage;
