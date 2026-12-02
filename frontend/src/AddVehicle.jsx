
import { useState } from "react";
import axios from "axios";

function AddVehicle() {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("Car");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/vehicle/register",
        {
          vehicleNumber,
          vehicleType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);
      setVehicleNumber("");
      setVehicleType("Car");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to register vehicle"
      );
    }
  }

  return (
    <div>
      <h2>Add Vehicle</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Vehicle Number</label>
          <input
            type="text"
            value={vehicleNumber}
            onChange={(e) => setVehicleNumber(e.target.value)}
            placeholder="e.g. PB10AB1234"
            required
          />
        </div>

        <div>
          <label>Vehicle Type</label>
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
          >
            <option value="Car">Car</option>
            <option value="Bike">Bike</option>
            <option value="Scooter">Scooter</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button type="submit">Register Vehicle</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default AddVehicle;
