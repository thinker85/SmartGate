
import { useEffect, useState } from "react";
import axios from "axios";
import socket from "./socket";

function VisitorNotifications() {
  const [visitor, setVisitor] = useState(null);

  useEffect(() => {
    function handleVisitorRequest(data) {
      console.log("Visitor request received:", data);
      console.log(data);
      setVisitor(data);
    }

    socket.on("visitor-request", handleVisitorRequest);

    return () => {
      socket.off("visitor-request", handleVisitorRequest);
    };
  }, []);

  async function handleDecision(status) {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.patch(
        `http://localhost:5000/api/visitor/${visitor.visitorId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data.message);
      setVisitor(null);
    } catch (error) {
      console.error(
        "Visitor decision error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to update visitor status"
      );
    }
  }

  if (!visitor) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 9999,
        width: "320px",
        padding: "20px",
        backgroundColor: "white",
        color: "#222",
        border: "1px solid #ddd",
        borderRadius: "12px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
      }}
    >
      <h3>Visitor Request</h3>

      <p>
        <strong>Name:</strong> {visitor.visitorName}
      </p>

      <p>
        <strong>Phone:</strong> {visitor.visitorPhone}
      </p>

      <p>
        <strong>Flat:</strong> {visitor.tower} - {visitor.flatNumber}
      </p>

      <p>
        <strong>Purpose:</strong> {visitor.purpose}
      </p>

      <p>
        <strong>Status:</strong> {visitor.status}
      </p>

      <button onClick={() => handleDecision("approved")}>
        Approve
      </button>

      <button onClick={() => handleDecision("rejected")}>
        Reject
      </button>
    </div>
  );
}

export default VisitorNotifications;
