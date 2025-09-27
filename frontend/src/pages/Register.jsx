import React, { useState } from "react";
import API from "../api/axios.js";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", role: "candidate" });
  const navigate = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await API.post("/users/register", form);
      alert(res.data.data.message || "Registered successfully");
      navigate("/profile");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="fullName" placeholder="Full Name" onChange={handleChange} className="p-2 border"/>
        <input name="email" placeholder="Email" onChange={handleChange} className="p-2 border"/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} className="p-2 border"/>
        <select name="role" onChange={handleChange} className="p-2 border">
          <option value="candidate">Candidate</option>
          <option value="recruiter">Recruiter</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white p-2 mt-2">Register</button>
      </form>
    </div>
  );
}
