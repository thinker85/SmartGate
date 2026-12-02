import { useState, useEffect } from "react";
import axios from "axios";

function LocalDirectory() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const [contacts, setContacts] = useState([]);

  // Fetch all contacts
  const fetchContacts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/local-directory"
      );

      setContacts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch data when component loads
  useEffect(() => {
    fetchContacts();
  }, []);

  // Save Contact
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/local-directory/add",
        {
          category,
          name,
          mobile,
        }
      );

      console.log(response.data);

      alert("Contact Added Successfully");

      // Refresh the list
      await fetchContacts();

      // Clear form
      setCategory("");
      setName("");
      setMobile("");

      // Hide form
      setShowForm(false);
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div>
      <h1>Local Directory</h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button>Search</button>

      <button onClick={() => setShowForm(true)}>
        Add Contact
      </button>

      <hr />

      {showForm && (
        <form onSubmit={handleSubmit}>
          <h2>Add Contact</h2>

          <div>
            <label>Category</label>
            <br />
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <br />

          <div>
            <label>Name</label>
            <br />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <br />

          <div>
            <label>Mobile Number</label>
            <br />
            <input
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          <br />

          <button type="submit">Save</button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>
        </form>
      )}

      <hr />

      <h2>Contacts</h2>

      {contacts.length === 0 ? (
        <p>No Contacts Found</p>
      ) : (
        contacts.map((contact) => (
          <div key={contact._id}>
            <h3>{contact.name}</h3>

            <p>Category : {contact.category}</p>

            <p>Mobile : {contact.mobile}</p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default LocalDirectory;