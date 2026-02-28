import React, { useState, useEffect } from "react";
import { createShow } from "../api/showApi";
import { getAllMovies } from "../api/movieApi";
import { getAllHalls } from "../api/hallApi";
import { useNavigate } from "react-router-dom";

const AddShow = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [halls, setHalls] = useState([]);
  const [formData, setFormData] = useState({
    showName: "",
    displayStartTime: "",
    displayEndTime: "",
    movieId: "",
    hallId: "",
  });

  useEffect(() => {
    getAllMovies().then((res) => setMovies(res.data)).catch(console.error);
    getAllHalls().then((res) => setHalls(res.data)).catch(console.error);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createShow(formData);
      alert("Show added successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      alert("Failed to add show: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="admin-page">
      <h2>Add New Show</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <input type="text" name="showName" placeholder="Show Name" onChange={handleChange} required />
        <input type="datetime-local" name="displayStartTime" placeholder="Start Time" onChange={handleChange} required />
        <input type="datetime-local" name="displayEndTime" placeholder="End Time" onChange={handleChange} required />
        <select name="movieId" onChange={handleChange} required>
          <option value="">Select Movie</option>
          {movies.map((m) => (
            <option key={m.id} value={m.id}>{m.movieName}</option>
          ))}
        </select>
        <select name="hallId" onChange={handleChange} required>
          <option value="">Select Hall</option>
          {halls.map((h) => (
            <option key={h.id} value={h.id}>{h.hallName}</option>
          ))}
        </select>
        <button type="submit">Add Show</button>
        <button type="button" onClick={() => navigate("/admin/dashboard")} className="cancel-btn">Cancel</button>
      </form>
    </div>
  );
};

export default AddShow;
