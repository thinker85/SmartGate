
import { useEffect, useState } from "react";
import axios from "axios";

function DailyHelp() {
  const [dailyHelps, setDailyHelps] = useState([]);

  useEffect(() => {
    const fetchDailyHelps = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/directory/daily-help"
        );

        setDailyHelps(response.data.dailyHelps);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDailyHelps();
  }, []);

  return (
    <div>
      <h1>Daily Help</h1>

      {dailyHelps.map((person) => (
        <div key={person._id}>
          <h3>{person.name}</h3>
          <p>Type: {person.type}</p>
          <p>Phone: {person.phone}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default DailyHelp;
