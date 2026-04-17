import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result || "Tidak diketahui";

  const isIntrovert = result === "Introvert";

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
        background: "rgba(16,185,129,0.3)",
        borderRadius: "50%",
        top: "-50px",
        left: "-50px",
        filter: "blur(100px)"
      }}></div>

      <div style={{
        position: "absolute",
        width: "250px",
        height: "250px",
        background: "rgba(59,130,246,0.2)",
        borderRadius: "50%",
        bottom: "-50px",
        right: "-50px",
        filter: "blur(100px)"
      }}></div>

      {/* 🔥 CARD */}
      <div style={{
        background: "rgba(255,255,255,0.7)",
        backdropFilter: "blur(15px)",
        padding: "40px",
        borderRadius: "20px",
        textAlign: "center",
        width: "400px",
        boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
        border: "1px solid rgba(255,255,255,0.3)",
        animation: "fadeIn 0.6s ease"
      }}>

        <h2 style={{ marginBottom: "10px" }}>🎉 Hasil Kamu</h2>

        {/* 🔥 RESULT TEXT */}
        <h1 style={{
          color: isIntrovert ? "#059669" : "#2563eb",
          margin: "10px 0",
          fontSize: "36px",
          fontWeight: "bold"
        }}>
          {result}
        </h1>

        {/* 🔥 DESKRIPSI */}
        <p style={{ color: "#555", marginBottom: "30px" }}>
          {isIntrovert
            ? "Kamu lebih nyaman sendiri, suka ketenangan, dan berpikir dalam."
            : "Kamu energik, suka bersosialisasi, dan senang berada di keramaian."}
        </p>

        {/* 🔥 BUTTON */}
        <button
          onClick={() => navigate("/quiz")}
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
          🔁 Ulangi Quiz
        </button>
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

export default Result;