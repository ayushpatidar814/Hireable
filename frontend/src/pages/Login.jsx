import React, { useState } from "react";
import API from "../api/axios.js";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await API.post("/users/login", form);
      localStorage.setItem("token", res.data.data.token);
      alert(res.data.data.message || "Login successfull");
      navigate("/profile");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="email" placeholder="Email" onChange={handleChange} className="p-2 border"/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} className="p-2 border"/>
        <button type="submit" className="bg-blue-600 text-white p-2 mt-2">Login</button>
      </form>
    </div>
  );
}
