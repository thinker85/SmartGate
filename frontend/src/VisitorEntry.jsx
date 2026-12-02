
import { useState, useEffect } from "react";
import axios from "axios";
import socket from "./socket";

function VisitorEntry() {
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [tower, setTower] = useState("");
  const [flatNumber, setFlatNumber] = useState("");
  const [purpose, setPurpose] = useState("");

  const [decisionMessage, setDecisionMessage] = useState("");
  const [visitors, setVisitors] = useState([]);

  // Fetch visitor history when the page loads
  useEffect(() => {
    async function fetchVisitorHistory() {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/visitor/my-visitors",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setVisitors(response.data.visitors);
      } catch (error) {
        console.error(
          "Visitor history error:",
          error.response?.data || error.message
        );
      }
    }

    fetchVisitorHistory();
  }, []);

  // Listen for resident's decision
  useEffect(() => {
    function handleVisitorDecision(data) {
      console.log("Visitor decision received:", data);

      if (data.status === "approved") {
        setDecisionMessage(
          `Visitor for Block ${data.tower}, Flat ${data.flatNumber} has been approved.`
        );
      } else if (data.status === "rejected") {
        setDecisionMessage(
          `Visitor for Block ${data.tower}, Flat ${data.flatNumber} has been rejected.`
        );
      }

      // Update the matching visitor's status in the history
      setVisitors((previousVisitors) =>
        previousVisitors.map((visitor) =>
          visitor._id === data.visitorId
            ? { ...visitor, status: data.status }
            : visitor
        )
      );
    }

    socket.on("visitor-decision", handleVisitorDecision);

    return () => {
      socket.off("visitor-decision", handleVisitorDecision);
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/visitor/visitor-entry",
        { visitorName, visitorPhone, tower, flatNumber, purpose },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      setVisitorName("");
      setVisitorPhone("");
      setTower("");
      setFlatNumber("");
      setPurpose("");
      setDecisionMessage("");

      // Refresh history so the new entry appears immediately
      const historyResponse = await axios.get(
        "http://localhost:5000/api/visitor/my-visitors",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setVisitors(historyResponse.data.visitors);
    } catch (error) {
      console.error("Visitor entry error:", error);
      alert(
        error.response?.data?.message ||
          "Failed to create visitor entry"
      );
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Visitor Entry</h2>

      {decisionMessage && (
        <div
          style={{
            padding: "12px",
            marginBottom: "16px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            backgroundColor: "#f5f5f5",
            color: "#222",
          }}
        >
          {decisionMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Visitor Name"
          value={visitorName}
          onChange={(e) => setVisitorName(e.target.value)}
          required
        />

        <input
          placeholder="Visitor Phone"
          value={visitorPhone}
          onChange={(e) => setVisitorPhone(e.target.value)}
          required
        />

        <input
          placeholder="Tower"
          value={tower}
          onChange={(e) => setTower(e.target.value)}
          required
        />

        <input
          placeholder="Flat Number"
          value={flatNumber}
          onChange={(e) => setFlatNumber(e.target.value)}
          required
        />

        <input
          placeholder="Purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          required
        />

        <button type="submit">Create Visitor Entry</button>
      </form>

      <hr />

      <h2>Visitor History</h2>

      {visitors.length === 0 ? (
        <p>No visitor entries found.</p>
      ) : (
        visitors.map((visitor) => (
          <div
            key={visitor._id}
            style={{
              padding: "12px",
              marginBottom: "12px",
              border: "1px solid #ddd",
              borderRadius: "8px",
            }}
          >
            <p>
              <strong>Name:</strong> {visitor.visitorName}
            </p>

            <p>
              <strong>Phone:</strong> {visitor.visitorPhone}
            </p>

            <p>
              <strong>Flat:</strong> {visitor.tower} -{" "}
              {visitor.flatNumber}
            </p>

            <p>
              <strong>Purpose:</strong> {visitor.purpose}
            </p>

            <p>
              <strong>Status:</strong> {visitor.status}
            </p>

            {visitor.createdAt && (
              <p>
                <strong>Created:</strong>{" "}
                {new Date(visitor.createdAt).toLocaleString()}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default VisitorEntry;
