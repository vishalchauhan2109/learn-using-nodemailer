import { useState } from "react";
import "./App.css";

function App() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    setLoading(true);
    setStatus("Initiating broadcast...");

    try {
      const res = await fetch("http://localhost:5000/api/send-emails", {
        method: "GET",
      });

      let data;
      try {
        data = await res.json();
      } catch (err) {
        data = { message: await res.text() };
      }

      if (res.ok) {
        setStatus("✅ Emails dispatched successfully!");
      } else {
        setStatus("❌ Failed: " + (data?.message || "Unknown error"));
      }
    } catch (err) {
      setStatus("❌ Connection Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-wrapper">
      <div className="glass-card">
        <div className="icon-header">📧</div>
        <h1 className="title">Email Campaign Manager</h1>
        <p className="description">
          Automate your outreach with a single click. 
          <span className="hint">
            To add more recipients, simply update your <code>mailingList</code> on the backend.
          </span>
        </p>

        <div className="action-area">
          <button 
            className={`send-btn ${loading ? "loading" : ""}`} 
            onClick={handleSend}
            disabled={loading}
          >
            {loading ? <span className="loader"></span> : "Send Bulk Emails"}
          </button>
        </div>

        {status && (
          <div className={`status-badge ${status.includes("✅") ? "success" : "error"}`}>
            {status}
          </div>
        )}
      </div>
      
      {/* Background shapes for depth */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
    </div>
  );
}

export default App;