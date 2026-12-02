
import { useEffect, useState } from "react";
import axios from "axios";
import socket from "./socket";

function Chat() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(false);
  const [message, setMessage] = useState("");
  const [reciverid, setReciverid] = useState("");
  const [chats, setChats] = useState([]);

  async function formsumbit(e) {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/message/messages",
        {
          receiverId: reciverid,
          message: message,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setChats((prevChats) => [...prevChats, response.data]);
      setMessage("");
    } catch (error) {
      console.log(error);
    }
  }

  const openChat = async (user) => {
    try {
      setForm(true);
      setReciverid(user._id);

      const response = await axios.get(
        `http://localhost:5000/api/message/messages/${user._id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setChats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/user/users",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setUsers(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUsers();
  }, []);

  // Listen for chat messages and visitor requests
  useEffect(() => {
    function handleNewMessage(newMessage) {
      console.log("New message received:", newMessage);
      setChats((prevChats) => [...prevChats, newMessage]);
    }

    function handleVisitorRequest(data) {
      console.log("Visitor request received:", data);

      alert(
        `Visitor: ${data.visitorName}\n` +
        `Flat: ${data.tower} - ${data.flatNumber}\n` +
        `Purpose: ${data.purpose}`
      );
    }

    socket.on("new-message", handleNewMessage);
    socket.on("visitor-request", handleVisitorRequest);

    return () => {
      socket.off("new-message", handleNewMessage);
      socket.off("visitor-request", handleVisitorRequest);
    };
  }, []);

  return (
    <div>
      {!form && (
        <>
          <h2>Users</h2>

          {users.map((user) => (
            <div key={user._id}>
              <span>{user.fullName}</span>
              <button onClick={() => openChat(user)}>Chat</button>
            </div>
          ))}
        </>
      )}

      {form && (
        <div>
          <h2>Chat</h2>

          <div>
            {chats.map((chat) => (
              <div key={chat._id}>
                <p>{chat.message}</p>
              </div>
            ))}
          </div>

          <form onSubmit={formsumbit}>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message"
            />

            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Chat;
// Working on chat feature branch

