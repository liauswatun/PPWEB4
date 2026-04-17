import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      padding: "20px 60px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "white",
      borderBottom: "1px solid #eee"
    }}>
      <h3 style={{ margin: 0 }}>QuizApp</h3>

      <div style={{ display: "flex", gap: "25px" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#333" }}>Home</Link>
        <Link to="/quiz" style={{ textDecoration: "none", color: "#333" }}>Quiz</Link>
        <Link to="/about" style={{ textDecoration: "none", color: "#333" }}>About</Link>
      </div>
    </nav>
  );
}

export default Navbar;