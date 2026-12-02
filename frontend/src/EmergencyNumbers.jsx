
import { useEffect, useState } from "react";
import axios from "axios";

function EmergencyNumbers() {
  const [emergencyNumbers, setEmergencyNumbers] = useState([]);

  useEffect(() => {
    const fetchEmergencyNumbers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/directory/emergency-numbers"
        );

        setEmergencyNumbers(response.data.emergencyNumbers);
      } catch (error) {
        console.log(error);
      }
    };

    fetchEmergencyNumbers();
  }, []);

  return (
    <div>
      <h1>Emergency Numbers</h1>

      {emergencyNumbers.map((item) => (
        <div key={item._id}>
          <h3>{item.name}</h3>
          <p>Number: {item.number}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default EmergencyNumbers;
