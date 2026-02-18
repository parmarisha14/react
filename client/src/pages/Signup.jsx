import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const res = await axios.post("http://localhost:3000/register", {
      fullName,
      email,
      dob,
      phone,
      password
    });

    console.log(res.data); // now res is defined
    alert("✅ Registered Successfully!");
    navigate("/login");
  } catch (err) {
    console.error(err);
    alert("❌ Registration failed!");
  }
};


  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
      <div className="card p-4" style={{ width: "800px", borderRadius: "16px" }}>
        <h3 className="text-center mb-4 fw-bold text-primary">Create Account</h3>
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <input type="text" className="form-control rounded-pill" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <input type="email" className="form-control rounded-pill" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <input type="date" className="form-control rounded-pill" value={dob} onChange={(e) => setDob(e.target.value)} />
            </div>
            <div className="col-md-6">
              <input type="text" className="form-control rounded-pill" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <input type="password" className="form-control rounded-pill" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <input type="password" className="form-control rounded-pill" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary px-4 rounded-pill fw-semibold">Sign Up</button>
          </div>
        </form>

        <p className="text-center mt-3 mb-0">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
