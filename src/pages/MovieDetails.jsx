import { useParams, useNavigate } from "react-router-dom";
import CinemaLayout from "../components/CinemaLayout";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <CinemaLayout>
      <h1>Movie Details</h1>
      <h3>Movie ID: {id}</h3>

      <button
        style={{ padding: "12px 25px", marginTop: "15px", cursor: "pointer" }}
        onClick={() => navigate("/book")}
      >
        Book Seat
      </button>
    </CinemaLayout>
  );
}

export default MovieDetails;