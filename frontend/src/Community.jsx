import { useState, useEffect } from "react";
import axios from "axios";

function Community() {
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const [posts, setPosts] = useState([]);

  // Fetch Posts
  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/post",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPosts(response.data.posts);
    } catch (error) {
      console.log(error);
    }
  }

  function handleChange(e) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/post",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);

      alert("Post Created Successfully");

      setFormData({
        title: "",
        content: "",
      });

      setShowForm(false);

      // Refresh posts after creating a new one
      fetchPosts();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <h2>Community</h2>

      {showForm ? (
        <>
          <h3>Create Community Post</h3>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={formData.title}
              onChange={handleChange}
            />

            <br />
            <br />

            <textarea
              name="content"
              placeholder="Content"
              value={formData.content}
              onChange={handleChange}
            />

            <br />
            <br />

            <button type="submit">Create</button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </form>
        </>
      ) : (
        <>
          <button onClick={() => setShowForm(true)}>
            Create Post
          </button>

          <hr />

          {posts.map((post) => (
            <div key={post._id}>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <small>{post.author}</small>

              <hr />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default Community; 