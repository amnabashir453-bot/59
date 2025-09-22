"use client";

import React, { useState } from "react";

export default function Page() {
  const [year, setYear] = useState(2025);
  const [forecast, setForecast] = useState("Stable with slight warming trend");

  const handleForecast = (e: React.ChangeEvent<HTMLInputElement>) => {
    const y = parseInt(e.target.value, 10);
    setYear(y);
    if (y < 2030) {
      setForecast("Mostly stable, minor temperature rise");
    } else if (y < 2050) {
      setForecast("Noticeable warming, more heatwaves");
    } else {
      setForecast("Significant climate change, urgent action needed");
    }
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
      {/* Header */}
      <header
        style={{
          background: "linear-gradient(to right, #1a2a6c, #b21f1f, #fdbb2d)",
          padding: "20px",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "2rem" }}>🌍 EcoForecast</h1>
        <p style={{ margin: 0 }}>Climate Change & Long-term Weather Insights</p>
      </header>

      {/* Hero Section */}
      <section
        style={{
          padding: "40px 20px",
          textAlign: "center",
          background: "#f4f4f9",
        }}
      >
        <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>
          Understanding Tomorrow, Today
        </h2>
        <p style={{ maxWidth: "600px", margin: "0 auto" }}>
          Explore climate predictions and long-term weather trends to prepare
          for a sustainable future.
        </p>
      </section>

      {/* Forecast Simulator */}
      <section style={{ padding: "40px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.5rem" }}>Forecast Simulator</h2>
        <input
          type="range"
          min="2025"
          max="2100"
          value={year}
          onChange={handleForecast}
          style={{ width: "80%", margin: "20px 0" }}
        />
        <p>
          <strong>Year:</strong> {year}
        </p>
        <p>
          <strong>Prediction:</strong> {forecast}
        </p>
      </section>

      {/* Info Section */}
      <section
        style={{
          padding: "40px 20px",
          background: "#e8f0fe",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Why It Matters</h2>
        <ul style={{ maxWidth: "600px", margin: "20px auto", textAlign: "left" }}>
          <li>Track global temperature rise</li>
          <li>Understand weather extremes</li>
          <li>Prepare for sustainable living</li>
          <li>Support data-driven climate action</li>
        </ul>
      </section>

      {/* FAQ */}
      <section style={{ padding: "40px 20px", background: "#f9f9f9" }}>
        <h2 style={{ textAlign: "center" }}>FAQ</h2>
        <details style={{ margin: "10px 0" }}>
          <summary>What is EcoForecast?</summary>
          <p>
            EcoForecast provides long-term climate predictions and insights into
            global weather patterns.
          </p>
        </details>
        <details style={{ margin: "10px 0" }}>
          <summary>Do I need an account?</summary>
          <p>No, this demo is free and accessible to everyone.</p>
        </details>
        <details style={{ margin: "10px 0" }}>
          <summary>Is this data accurate?</summary>
          <p>
            Predictions are simplified for demonstration. For real scientific
            data, consult official climate agencies.
          </p>
        </details>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "20px",
          textAlign: "center",
          background: "#1a2a6c",
          color: "#fff",
        }}
      >
        <p>&copy; {new Date().getFullYear()} EcoForecast. All rights reserved.</p>
      </footer>
    </div>
  );
}
