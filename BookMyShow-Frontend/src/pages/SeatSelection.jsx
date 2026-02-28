import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSeatStatus, bookSeat } from "../api/bookingApi";
import SeatGrid from "../components/SeatGrid";

const SeatSelection = () => {
  const { showId } = useParams();
  const navigate = useNavigate();

  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    fetchSeats();
  }, []);

  const fetchSeats = async () => {
    const res = await getSeatStatus(showId);
    setSeats(res.data);
  };

  const handleBook = async () => {
    const userId = localStorage.getItem("userId");

    const payload = {
      seatIds: selectedSeats,
      paymentId: "PAY123",
      paymentSource: "UPI",
    };

    await bookSeat(userId, showId, payload);

    navigate("/booking-success");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Select Seats</h2>

      <SeatGrid
        seats={seats}
        selectedSeats={selectedSeats}
        setSelectedSeats={setSelectedSeats}
      />

      <button onClick={handleBook} disabled={selectedSeats.length === 0}>
        Book Selected Seats
      </button>
    </div>
  );
};

export default SeatSelection;
