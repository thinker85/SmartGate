
import { useState } from "react";
import axios from "axios";

function Resident() {
  const [selectedBlock, setSelectedBlock] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleBlockClick = async (block) => {
    setSelectedBlock(block);
    setShowDetails(true);

    setLoading(true);
    setError("");
    setResidents([]);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `http://localhost:5000/api/directory/residents/${block}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResidents(response.data.residents);
    } catch (error) {
      console.error("Failed to fetch residents:", error);

      setError(
        error.response?.data?.message || "Failed to fetch residents"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Resident</h1>

      {!showDetails ? (
        <>
          <h3>Block B</h3>

          <button onClick={() => handleBlockClick("B1")}>B1</button>
          <button onClick={() => handleBlockClick("B2")}>B2</button>
          <button onClick={() => handleBlockClick("B3")}>B3</button>
          <button onClick={() => handleBlockClick("B4")}>B4</button>
          <button onClick={() => handleBlockClick("B5")}>B5</button>
          <button onClick={() => handleBlockClick("B6")}>B6</button>
          <button onClick={() => handleBlockClick("B7")}>B7</button>

          <br />
          <br />

          <h3>Block A</h3>

          <button onClick={() => handleBlockClick("A1")}>A1</button>
          <button onClick={() => handleBlockClick("A2")}>A2</button>
          <button onClick={() => handleBlockClick("A3")}>A3</button>
          <button onClick={() => handleBlockClick("A4")}>A4</button>
          <button onClick={() => handleBlockClick("A5")}>A5</button>
          <button onClick={() => handleBlockClick("A6")}>A6</button>
          <button onClick={() => handleBlockClick("A7")}>A7</button>
        </>
      ) : (
        <>
          <h2>Resident Details</h2>

          <p>Selected Block: {selectedBlock}</p>

          <button onClick={() => setShowDetails(false)}>
            Back
          </button>

          {loading && <p>Loading residents...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && residents.length === 0 && (
            <p>No residents found in this block.</p>
          )}

          {!loading &&
            !error &&
            residents.map((resident) => (
              <div key={resident._id}>
                <p>Name: {resident.fullName}</p>
                <p>Flat: {resident.flatNumber}</p>
                <p>Block: {resident.tower}</p>
                <hr />
              </div>
            ))}
        </>
      )}
    </div>
  );
}

export default Resident;
