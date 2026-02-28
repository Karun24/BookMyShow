import React, { useState, useEffect } from "react";
import { getAllMovies } from "../api/movieApi";
import { Link } from "react-router-dom";

const ViewMovies = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getAllMovies()
      .then((res) => setMovies(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="admin-page">
      <h2>All Movies</h2>
      <Link to="/admin/dashboard" className="back-link">← Back to Dashboard</Link>
      <div className="data-grid">
        {movies.length === 0 ? <p>No movies found</p> : movies.map((movie) => (
          <div key={movie.id} className="data-card">
            <h3>{movie.movieName}</h3>
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p><strong>Director:</strong> {movie.director}</p>
            <p><strong>Duration:</strong> {movie.movieDurationInHours} hours</p>
            <p><strong>Launch Date:</strong> {movie.launchDate}</p>
            <p><strong>Artists:</strong> {movie.artists?.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewMovies;
