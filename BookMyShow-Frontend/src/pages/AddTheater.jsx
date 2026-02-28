import React, { useState } from "react";
import { createTheater } from "../api/theaterApi";
import { useNavigate } from "react-router-dom";

const AddTheater = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    theaterName: "",
    address: "",
    pincode: "",
    city: "",
    country: "India",
    state: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        pincode: parseInt(formData.pincode),
      };
      await createTheater(data);
      alert("Theater added successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      alert("Failed to add theater: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="admin-page">
      <h2>Add New Theater</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <input type="text" name="theaterName" placeholder="Theater Name" onChange={handleChange} required />
        <input type="text" name="address" placeholder="Address" onChange={handleChange} required />
        <input type="number" name="pincode" placeholder="Pincode" onChange={handleChange} required />
        <input type="text" name="city" placeholder="City" onChange={handleChange} required />
        <input type="text" name="state" placeholder="State" onChange={handleChange} required />
        <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} required />
        <button type="submit">Add Theater</button>
        <button type="button" onClick={() => navigate("/admin/dashboard")} className="cancel-btn">Cancel</button>
      </form>
    </div>
  );
};

export default AddTheater;
