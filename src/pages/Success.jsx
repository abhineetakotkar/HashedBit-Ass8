import { useLocation } from "react-router-dom";

function Success() {
  const location = useLocation();
  const data = location.state;

  const bookingId = Math.floor(Math.random() * 1000000);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Seat Booked Successfully 🎉</h1>

      <h3>Booking ID: {bookingId}</h3>

      <p>Name: {data?.name}</p>
      <p>Email: {data?.email}</p>
      <p>Mobile: {data?.mobile}</p>
    </div>
  );
}

export default Success;