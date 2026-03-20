import React from "react";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: 24, fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", background: "white", borderRadius: 24, padding: 24, boxShadow: "0 10px 24px rgba(15,23,42,.08)" }}>
        <h1 style={{ marginTop: 0 }}>Event Attendee Tracker Starter</h1>
        <p>This starter package includes the standalone HTML version of your tracker.</p>
        <p><strong>Fastest way to use it:</strong> open the HTML file directly from the public folder, or click the button below.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
          <a href="/event_attendee_tracker_v2.html" target="_blank" rel="noreferrer" style={{ background: "#be185d", color: "white", padding: "12px 16px", borderRadius: 16, textDecoration: "none", fontWeight: 700 }}>
            Open Tracker
          </a>
        </div>
        <div style={{ marginTop: 24, padding: 16, background: "#f8fafc", borderRadius: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Commands</div>
          <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>{`npm install\nnpm run dev`}</pre>
        </div>
      </div>
    </div>
  );
}
