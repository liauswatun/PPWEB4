import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      position: "relative",
      background: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
      overflow: "hidden"
    }}>

      {/* 🔥 BACKGROUND GLOW */}
      <div style={{
        position: "absolute",
        width: "300px",
        height: "300px",
        background: "rgba(16,185,129,0.25)",
        borderRadius: "50%",
        top: "-60px",
        left: "-60px",
        filter: "blur(100px)"
      }}></div>

      <div style={{
        position: "absolute",
        width: "250px",
        height: "250px",
        background: "rgba(59,130,246,0.2)",
        borderRadius: "50%",
        bottom: "-60px",
        right: "-60px",
        filter: "blur(100px)"
      }}></div>

      {/* 🔥 CONTENT */}
      <div style={{
        textAlign: "center",
        zIndex: 1
      }}>

        <h1 style={{
          fontSize: "48px",
          marginBottom: "10px",
          fontWeight: "700",
          color: "#1f2937"
        }}>
          Personality Quiz
        </h1>

        <p style={{
          color: "#4b5563",
          marginBottom: "40px",
          fontSize: "18px"
        }}>
          Cari tahu kepribadian kamu dengan cepat dan simpel.
        </p>

        {/* 🔥 CARD */}
        <div
          style={{
            background: "rgba(255,255,255,0.7)",
            backdropFilter: "blur(15px)",
            padding: "30px",
            borderRadius: "20px",
            width: "320px",
            margin: "auto",
            boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
            border: "1px solid rgba(255,255,255,0.3)",
            transition: "0.3s"
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <h2 style={{ marginBottom: "10px" }}>✨ Siap mencoba?</h2>

          <p style={{ color: "#6b7280", marginBottom: "20px" }}>
            Cuma butuh 1 menit
          </p>

          <Link to="/quiz">
            <button
              style={{
                padding: "12px 30px",
                borderRadius: "30px",
                border: "none",
                background: "linear-gradient(90deg,#10b981,#059669)",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
                transition: "0.3s",
                boxShadow: "0 5px 15px rgba(16,185,129,0.4)"
              }}
              onMouseOver={(e) => {
                e.target.style.transform = "scale(1.08)";
                e.target.style.boxShadow = "0 10px 25px rgba(16,185,129,0.6)";
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = "0 5px 15px rgba(16,185,129,0.4)";
              }}
            >
              🚀 Start Quiz
            </button>
          </Link>

        </div>
      </div>

      {/* 🔥 ANIMATION */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}

export default Home;