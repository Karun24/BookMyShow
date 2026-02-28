const SeatGrid = ({ seats, selectedSeats, setSelectedSeats }) => {
  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      {seats.map((seat) => (
        <button
          key={seat.seatId}
          disabled={!seat.status}
          onClick={() => toggleSeat(seat.seatId)}
          style={{
            backgroundColor: selectedSeats.includes(seat.seatId)
              ? "green"
              : seat.status
                ? "lightgray"
                : "red",
            padding: "10px",
          }}
        >
          {seat.seatId}
        </button>
      ))}
    </div>
  );
};

export default SeatGrid;
