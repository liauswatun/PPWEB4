import { useState } from "react";
import { useNavigate } from "react-router-dom";

const questions = [
  {
    question: "Kamu lebih suka menghabiskan waktu di?",
    options: [
      { text: "Di rumah", score: 0 },
      { text: "Di luar bersama teman", score: 1 }
    ]
  },
  {
    question: "Saat di acara besar kamu biasanya?",
    options: [
      { text: "Lebih banyak diam", score: 0 },
      { text: "Aktif ngobrol", score: 1 }
    ]
  },
  {
    question: "Kamu merasa energi kembali saat?",
    options: [
      { text: "Sendiri", score: 0 },
      { text: "Bersosialisasi", score: 1 }
    ]
  }
];

function Quiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  const handleAnswer = (value) => {
    const newScore = score + value;

    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setScore(newScore);
    } else {
      let result = newScore >= 2 ? "Extrovert" : "Introvert";
      navigate("/result", { state: { result } });
    }
  };

  const progress = ((index + 1) / questions.length) * 100;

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
        background: "rgba(255,255,255,0.75)",
        backdropFilter: "blur(15px)",
        padding: "40px",
        borderRadius: "20px",
        width: "420px",
        textAlign: "center",
        boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
        border: "1px solid rgba(255,255,255,0.3)",
        animation: "fadeIn 0.5s ease"
      }}>

        {/* 🔥 PROGRESS */}
        <div style={{
          width: "100%",
          height: "8px",
          background: "#e5e7eb",
          borderRadius: "10px",
          marginBottom: "25px",
          overflow: "hidden"
        }}>
          <div style={{
            width: `${progress}%`,
            height: "100%",
            background: "linear-gradient(90deg,#10b981,#059669)",
            transition: "0.4s ease"
          }}></div>
        </div>

        <h2 style={{
          marginBottom: "25px",
          color: "#1f2937"
        }}>
          {questions[index].question}
        </h2>

        {/* 🔥 OPTIONS */}
        {questions[index].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(opt.score)}
            style={{
              display: "block",
              width: "100%",
              margin: "10px 0",
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              background: "white",
              cursor: "pointer",
              transition: "0.25s",
              fontSize: "15px"
            }}
            onMouseOver={(e) => {
              e.target.style.background = "#ecfdf5";
              e.target.style.transform = "scale(1.02)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "white";
              e.target.style.transform = "scale(1)";
            }}
          >
            {opt.text}
          </button>
        ))}

      </div>

      {/* 🔥 ANIMATION */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(15px);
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

export default Quiz;