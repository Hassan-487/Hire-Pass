import axios from "axios";

// Create axios instance with base URL
const API = axios.create({
  baseURL: "http://localhost:5000/api/auth", // Change this to your backend URL
});

// Automatically attach token from sessionStorage (if exists)
API.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Signup API
export const signupUser = async (formData) => {
  const response = await API.post("/signup", {
    name: formData.fullName, // Backend expects `name`
    email: formData.email,
    password: formData.password,
    country: formData.country,
    phoneNumber: formData.phone,
    dateOfBirth: formData.dob,
    // role: "user" // Optional
  });
  
  // Store token in sessionStorage
  sessionStorage.setItem("token", response.data.token);
  
  return response.data;
};

// Login API
export const loginUser = async (email, password) => {
  const response = await API.post("/login", { email, password });

  // Store token in sessionStorage
  sessionStorage.setItem("token", response.data.token);

  return response.data;
};

// Get Profile API (Protected)
export const getHome = async () => {
  const response = await API.get("/");
  return response.data;
};
