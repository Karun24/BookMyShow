import React, { useState, useEffect } from "react";
import { createHall, getAllHalls } from "../api/hallApi";
import { getAllTheaters } from "../api/theaterApi";
import { useNavigate } from "react-router-dom";

const AddHall = () => {
  const navigate = useNavigate();
  const [theaters, setTheaters] = useState([]);
  const [formData, setFormData] = useState({
    hallName: "",
    capacity: "",
    theaterId: "",
  });

  useEffect(() => {
    getAllTheaters().then((res) => setTheaters(res.data)).catch(console.error);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        capacity: parseInt(formData.capacity),
      };
      await createHall(data);
      alert("Hall added successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      alert("Failed to add hall: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="admin-page">
      <h2>Add New Hall</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <input type="text" name="hallName" placeholder="Hall Name" onChange={handleChange} required />
        <input type="number" name="capacity" placeholder="Capacity" onChange={handleChange} required />
        <select name="theaterId" onChange={handleChange} required>
          <option value="">Select Theater</option>
          {theaters.map((t) => (
            <option key={t.id} value={t.id}>{t.theaterName}</option>
          ))}
        </select>
        <button type="submit">Add Hall</button>
        <button type="button" onClick={() => navigate("/admin/dashboard")} className="cancel-btn">Cancel</button>
      </form>
    </div>
  );
};

export default AddHall;
