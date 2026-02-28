import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getShowsByMovie } from "../api/showApi";

function MovieDetails() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShows();
  }, [movieId]);

  const fetchShows = async () => {
    try {
      const data = await getShowsByMovie(movieId);
      console.log("Shows Response:", data); // ← IMPORTANT DEBUG
      setShows(data);
    } catch (error) {
      console.error("Error fetching shows:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading shows...</p>;

  return (
    <div className="container">
      <h2>Select Show</h2>

      {shows.length === 0 ? (
        <p>No shows available</p>
      ) : (
        <div className="show-grid">
          {shows.map((show) => (
            <div key={show.id} className="show-card">
              <h4>{show.showName}</h4>
              <p>{new Date(show.displayStartTime).toLocaleString()}</p>
              <button onClick={() => navigate(`/seat/${show.id}`)}>
                Select Seats
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MovieDetails;
