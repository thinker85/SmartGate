
import { useState } from "react";
import axios from "axios";

function SearchVehicle() {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicle, setVehicle] = useState(null);

  const handleSearch = async () => {
    setVehicle(null);

    const response = await axios.get(
      `http://localhost:5000/api/directory/vehicle/${encodeURIComponent(vehicleNumber.trim())}`
    );

    setVehicle(response.data.vehicle);
  };

  return (
    <div>
      <h1>Search Vehicle</h1>

      <p>Enter the vehicle number to search.</p>

      <input
        type="text"
        placeholder="Enter Vehicle Number"
        value={vehicleNumber}
        onChange={(e) => setVehicleNumber(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleSearch}>
        Search
      </button>

      {vehicle && (
        <div>
          <h2>Vehicle Details</h2>
          <p>Vehicle Number: {vehicle.vehicleNumber}</p>
          <p>Type: {vehicle.type}</p>
          <p>Owner: {vehicle.ownerName}</p>
        </div>
      )}
    </div>
  );
}

export default SearchVehicle;
