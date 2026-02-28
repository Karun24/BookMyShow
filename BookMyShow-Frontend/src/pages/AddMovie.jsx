import React, { useState } from "react";
import { createMovie } from "../api/movieApi";
import { useNavigate } from "react-router-dom";

const AddMovie = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    movieName: "",
    movieOwnerUserId: "",
    launchDate: "",
    movieDurationInHours: "",
    genre: "",
    artists: "",
    director: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userId = localStorage.getItem("userId");
      const data = {
        ...formData,
        movieOwnerUserId: userId,
        artists: formData.artists.split(",").map((a) => a.trim()),
        movieDurationInHours: parseFloat(formData.movieDurationInHours),
      };
      await createMovie(data);
      alert("Movie added successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      alert("Failed to add movie: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="admin-page">
      <h2>Add New Movie</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <input type="text" name="movieName" placeholder="Movie Name" onChange={handleChange} required />
        <input type="date" name="launchDate" placeholder="Launch Date" onChange={handleChange} required />
        <input type="number" step="0.1" name="movieDurationInHours" placeholder="Duration (hours)" onChange={handleChange} required />
        <input type="text" name="genre" placeholder="Genre" onChange={handleChange} required />
        <input type="text" name="director" placeholder="Director" onChange={handleChange} required />
        <input type="text" name="artists" placeholder="Artists (comma separated)" onChange={handleChange} required />
        <button type="submit">Add Movie</button>
        <button type="button" onClick={() => navigate("/admin/dashboard")} className="cancel-btn">Cancel</button>
      </form>
    </div>
  );
};

export default AddMovie;
