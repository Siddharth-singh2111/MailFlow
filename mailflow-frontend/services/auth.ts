import axios from "axios";

// 👇 FIX: Ensure this points to port 8080 AND includes '/api'
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";
const API_URL = `${API_BASE}/auth`;

export const registerUser = async (email: string, password: string) => {
  try {
    const res = await axios.post(`${API_URL}/register`, { email, password });
    return res.data;
  } catch (error: any) {
    // This helps us debug the REAL error instead of guessing
    console.error("Registration Error:", error.response?.data || error.message);
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    const res = await axios.post(`${API_URL}/login`, { email, password });
    if (res.data.token) {
      localStorage.setItem("token", res.data.token);
    }
    return res.data;
  } catch (error: any) {
    console.error("Login Error:", error.response?.data || error.message);
    throw error;
  }
};