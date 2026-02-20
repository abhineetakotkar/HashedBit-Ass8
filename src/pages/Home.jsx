import { useNavigate } from "react-router-dom";


import d1 from "../images/d1.webp";
import r1 from "../images/r1.jpg";
import b1 from "../images/b.jpg";

const movies = [
  {
    id: 1,
    name: "RRR",
    image: "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg"
  },
  {
    id: 2,
    name: "Dhurandhar",
    image: d1
  },
  {
    id: 3,
    name: "O'Romeo",
    image: r1
  },
  {
    id: 4,
    name: "Border 2",
    image: b1
  }
];

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.7)",
          minHeight: "100vh",
          padding: "40px"
        }}
      >
        <h1 style={{ textAlign: "center", color: "white" }}>
          Movie List
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            padding: "20px"
          }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => navigate(`/movie/${movie.id}`)}
              style={{
                cursor: "pointer",
                textAlign: "center",
                color: "white",
                transition: "transform 0.3s"
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <img
                src={movie.image}
                alt={movie.name}
                style={{
                  width: "100%",
                  height: "350px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />
              <h3>{movie.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;