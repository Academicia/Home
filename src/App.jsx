function App() {
  return (
    <div>

      {/* HERO */}
      <section className="hero">
        <h1 style={{ fontSize: "50px" }}>Academicia</h1>
        <p style={{ fontSize: "20px" }}>
          Transforming Traditional Campuses into Smart Digital Institutions
        </p>
        <button className="btn">Book a Demo</button>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Academicia</h2>
        <p>
          Academicia provides digital solutions for colleges including document authentication,
          attendance systems, CO-PO attainment, and more.
        </p>
      </section>

      {/* SERVICES */}
      <section className="section" style={{ background: "#eef2ff" }}>
        <h2>Our Solutions</h2>

        <div className="grid">
          {[
            "Document Authentication",
            "Digital Attendance",
            "CO-PO Attainment",
            "Faculty Analyzer",
            "Exam System",
            "ERP Solutions"
          ].map((item, index) => (
            <div key={index} className="card">
              <h3>{item}</h3>
              <p style={{ fontSize: "14px", color: "gray" }}>
                Smart automation for institutions
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <h2>How It Works</h2>
        <div className="steps">
          {["Consult", "Setup", "Deploy", "Train", "Support"].map((step, i) => (
            <div key={i} className="step">{step}</div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section">
        <h2>Request Demo</h2>
        <input placeholder="Name" />
        <input placeholder="College" />
        <br />
        <button className="btn">Submit</button>
      </section>

      {/* FOOTER */}
      <footer>
        © 2026 Academicia | Smart Campus Solutions
      </footer>

    </div>
  );
}

export default App;