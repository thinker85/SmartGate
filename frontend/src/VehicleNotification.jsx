
import { useEffect, useState } from "react";
import socket from "./socket";

function VehicleNotifications() {
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    function handleVehicleAlert(data) {
      console.log("Vehicle alert received:", data);
      setAlert(data);
    }

    socket.on("vehicle-alert", handleVehicleAlert);

    return () => {
      socket.off("vehicle-alert", handleVehicleAlert);
    };
  }, []);

  if (!alert) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 10000,
        width: "320px",
        padding: "20px",
        backgroundColor: "white",
        color: "#222",
        border: "1px solid #ddd",
        borderRadius: "12px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
      }}
    >
      <h3>Vehicle Alert</h3>

      <p>
        <strong>Vehicle Number:</strong> {alert.vehicleNumber}
      </p>

      <p>
        <strong>Message:</strong> {alert.message}
      </p>

      <button onClick={() => setAlert(null)}>
        Dismiss
      </button>
    </div>
  );
}

export default VehicleNotifications;
