import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{movie.movieName}</h3>

      <p>
        <strong>Genre:</strong> {movie.genre}
      </p>
      <p>
        <strong>Duration:</strong> {movie.movieDurationInHours} hrs
      </p>
      <p>
        <strong>Release:</strong> {movie.launchDate}
      </p>
      <p>
        <strong>Rating:</strong> ⭐ {movie.rating}
      </p>

      <button onClick={() => navigate(`/movie/${movie.id}`)}>Book Now</button>
    </div>
  );
};

const styles = {
  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
  title: {
    marginBottom: "10px",
  },
  button: {
    marginTop: "10px",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#e11d48",
    color: "#fff",
    cursor: "pointer",
  },
};

export default MovieCard;
