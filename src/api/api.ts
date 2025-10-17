


// // Use VITE_API_URL from environment variables

// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001/api", // fallback to localhost:3001
//   headers: {
//     "Content-Type": "application/json",
//   },
// });




// // ✅ Automatically attach token
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;

// // ===================== //
// // 🔹 Auth functions
// // ===================== //
// export const loginAdmin = async (credentials: { username: string; password: string }) => {
//   const res = await api.post("/admin/login", credentials);
//   return res.data;
// };

// // User Auth
// export const registerUser = async (userData: { name: string; email: string; password: string }) => {
//   const res = await api.post("/auth/register", userData);
//   return res.data;
// };

// export const loginUser = async (credentials: { email: string; password: string }) => {
//   const res = await api.post("/auth/login", credentials);
//   return res.data;
// };





// api.ts

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + "/api",
  headers: {
    "Content-Type": "application/json",
  },
  
});

// // ✅ Automatically attach token
// api.interceptors.request.use((config) => {
//   // Always look for "token"
//   const token = localStorage.getItem("token");  
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
   
  } else {
    console.warn("⚠️ No token found in localStorage!");
  }
  return config;
});


export default api;

// ===================== //
// 🔹 Auth functions
// ===================== //
export const loginAdmin = async (credentials: { email: string; password: string }) => {
  const res = await api.post("/admin/login", credentials);
  return res.data;
};
