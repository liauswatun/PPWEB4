function About() {
  return (
    <div style={{
      textAlign: "center",
      padding: "60px 20px",
      maxWidth: "700px",
      margin: "auto"
    }}>
      <h1>About</h1>

      <p style={{ marginTop: "20px", color: "#555" }}>
        Website ini dibuat menggunakan React untuk mengetahui kepribadian seseorang 
        melalui quiz sederhana.
      </p>

      {/* TAMBAHAN */}
      <p style={{ marginTop: "15px", color: "#666" }}>
        Quiz ini dirancang untuk memberikan gambaran umum mengenai apakah seseorang 
        memiliki kecenderungan introvert atau extrovert berdasarkan pilihan yang diambil.
      </p>

      <p style={{ marginTop: "15px", color: "#666" }}>
        Meskipun sederhana, hasil dari quiz ini dapat membantu kamu lebih memahami 
        cara kamu berinteraksi dengan lingkungan sekitar.
      </p>

      {/* BOX INFO */}
      <div style={{
        marginTop: "30px",
        padding: "20px",
        background: "white",
        borderRadius: "10px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
      }}>
        <h3>📌 Fitur Website</h3>
        <p style={{ fontSize: "14px", color: "#666" }}>
          • Quiz interaktif <br />
          • Hasil langsung muncul <br />
          • Tampilan sederhana & mudah digunakan
        </p>
      </div>

    </div>
  );
}

export default About;