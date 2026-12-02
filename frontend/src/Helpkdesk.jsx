import { useState, useEffect } from "react";
import axios from "axios";

function HelpDesk() {
  const [showForm, setShowForm] = useState(false);

  const [tickets, setTickets] = useState([]);

  const [title, setTitle] = useState("");
  const [requestType, setRequestType] = useState("");
  const [unit, setUnit] = useState("");
  const [community, setCommunity] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);

   

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
            const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/ticket",
         {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
      


      setTickets(response.data.tickets);
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/ticket/create-ticket",
        {
          title,
          requestType,
          unit,
          community,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Ticket Created Successfully!");

      setTitle("");
      setRequestType("");
      setUnit("");
      setCommunity("");
      setDescription("");
      setPhoto(null);

      await fetchTickets();

      setShowForm(false);
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Failed to create ticket");
    }
  };

  return (
    <div>
      <h1>Help Desk</h1>

      <h2>Facing an issue?</h2>

      <p>
        You can raise complaints and track their resolution by your society
        office.
      </p>

      {!showForm ? (
        <div>
          <button onClick={() => setShowForm(true)}>
            Raise Ticket
          </button>

          <hr />

          <h2>My Tickets</h2>

          {tickets.length === 0 ? (
            <p>No tickets found.</p>
          ) : (
            tickets.map((ticket) => (
              <div
                key={ticket._id}
                style={{
                  border: "1px solid gray",
                  padding: "10px",
                  marginBottom: "10px",
                }}
              >
                <h3>{ticket.title}</h3>

                <p>
                  <strong>Type:</strong> {ticket.requestType}
                </p>

                <p>
                  <strong>Unit:</strong> {ticket.unit}
                </p>

                <p>
                  <strong>Community:</strong> {ticket.community}
                </p>

                <p>
                  <strong>Description:</strong> {ticket.description}
                </p>

                <p>
                  <strong>Status:</strong> {ticket.status}

                  <button onClick={async function updateStatus()
                    {
                      console.log(ticket._id);
                      console.log(ticket.title);
                     const token = localStorage.getItem("token");

const response = await axios.patch(
  `http://localhost:5000/api/ticket/update-status/${ticket._id}`,
  {
    status: "Closed",
  },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

console.log(response.data);



                    }
                  }>resolved</button>
                </p>

                <p>
                  <strong>Priority:</strong> {ticket.priority}
                </p>
              </div>
            ))
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Title</label>
            <br />
            <input
              type="text"
              placeholder="Enter complaint title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <br />

          <div>
            <label>Request Type</label>
            <br />
            <select
              value={requestType}
              onChange={(e) => setRequestType(e.target.value)}
            >
              <option value="">Select Request Type</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Electricity">Electricity</option>
              <option value="Security">Security</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Parking">Parking</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <br />

          <div>
            <label>Unit</label>
            <br />
            <input
              type="text"
              placeholder="e.g. A-302"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            />
          </div>

          <br />

          <div>
            <label>Community</label>
            <br />
            <select
              value={community}
              onChange={(e) => setCommunity(e.target.value)}
            >
              <option value="">Select Community</option>
              <option value="Sunrise Residency">Sunrise Residency</option>
              <option value="Green Valley">Green Valley</option>
              <option value="Royal Heights">Royal Heights</option>
            </select>
          </div>

          <br />

          <div>
            <label>Description</label>
            <br />
            <textarea
              rows="5"
              placeholder="Describe your issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <br />

          <div>
            <label>Attach Photo (Coming Soon)</label>
            <br />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files[0])}
            />
            {photo && <p>Selected: {photo.name}</p>}
          </div>

          <br />

          <button type="submit">Submit Ticket</button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}

export default HelpDesk;