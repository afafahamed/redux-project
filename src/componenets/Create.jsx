import React, { useState } from "react";
import { useDispatch } from "react-redux"; // 1. Dispatcher import cheyyuka
import { createUser } from "../features/userDetailSlice"; // 2. Nammal ezhuthiya action import cheyyuka
import { useNavigate } from "react-router-dom"; // Navigation-u vendi

const Create = () => {
  const [users, setUsers] = useState({});
  const dispatch = useDispatch(); // 3. Dispatcher initialize cheyyuka
  const navigate = useNavigate();

  const getUserData = (e) => {
    setUsers({ ...users, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Form reload aakunnath thadeyaan
    console.log("Users data...", users);
    if (!users.name || users.name.trim() === "") {
    alert("Please enter a valid name. Spaces only are not allowed!");
    return; // Ivide submit stop cheyyunnu
  }
    
    // 4. Redux-lekk data ayakkunnu
    dispatch(createUser(users)); 
    
    // Submit kazhinjal namukku 'Read' pagilekk pokanam 
    navigate("/read"); 
  };

  return (
  <div className="container mt-5">
    <div className="row justify-content-center">
      <div className="col-md-6 shadow p-5 bg-white rounded text-center"> {/* Container center aakki */}
        <h2 className="mb-4">Fill the Data</h2>
        
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="mb-3">
            <label className="form-label fw-bold">Name</label>
            <input 
              type="text" 
              name="name" 
              className="form-control text-center" // Text box-ile text center aakki
              value={users.name || ""} 
              onChange={getUserData} 
              required 
            />
          </div>

          {/* Email Field */}
          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input 
              type="email" 
              name="email" 
              className="form-control text-center" 
              value={users.email || ""} 
              onChange={getUserData} 
              required 
            />
          </div>

          {/* Age Field */}
          <div className="mb-3">
            <label className="form-label fw-bold">Age</label>
            <input 
              type="number" 
              name="age" 
              className="form-control text-center" 
              value={users.age || ""} 
              onChange={getUserData} 
              required 
            />
          </div>

          {/* Gender Field - Radio buttons horizontal aayi center-il varaan */}
          <div className="mb-4">
            <label className="form-label fw-bold d-block">Gender</label>
            <div className="d-flex justify-content-center gap-4">
              <div className="form-check">
                <input 
                  className="form-check-input" 
                  type="radio" 
                  name="gender" 
                  value="Male" 
                  onChange={getUserData} 
                  required 
                />
                <label className="form-check-label">Male</label>
              </div>
              <div className="form-check">
                <input 
                  className="form-check-input" 
                  type="radio" 
                  name="gender" 
                  value="Female" 
                  onChange={getUserData} 
                />
                <label className="form-check-label">Female</label>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary px-5 w-100">Submit</button>
        </form>
      </div>
    </div>
  </div>
);
};

export default Create;