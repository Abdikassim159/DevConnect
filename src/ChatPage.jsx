import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

export default function ChatPage() {
  const { id } = useParams();
  const chatEndRef = useRef(null);

  const [developer, setDeveloper] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [lastMessage, setLastMessage] = useState("");

  const API_URL = "http://localhost:3000";

  // Auto scroll to bottom
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Format time HH:MM
  const formatTime = (date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    return `${hours < 10 ? "0"+hours : hours}:${minutes < 10 ? "0"+minutes : minutes}`;
  };

  // Fetch developer data
  useEffect(() => {
    fetch(`${"  http://localhost:3000"}/developers/${id}`)
      .then((res) => res.json())
      .then((data) => setDeveloper(data));
  }, [id]);

  // Fetch messages for this developer
  useEffect(() => {
    fetch(`${"  http://localhost:3000"}/messages?developerId=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMessages(data);
        if (data.length > 0) setLastMessage(data[data.length - 1].text);
      });
  }, [id]);

  // Scroll to bottom whenever messages update
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Send message
  const handleSend = () => {
    if (message.trim() === "") return;

    const newMessage = {
      developerId: parseInt(id),
      sender: "user",
      text: message,
      time: formatTime(new Date()),
    };

    // POST user message
    fetch(`${"  http://localhost:3000"}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMessage),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessages([...messages, data]);
        setLastMessage(data.text);
        setMessage("");

        // Simulate developer reply
        simulateDeveloperReply();
      });
  };

  // Simulate developer reply
  const simulateDeveloperReply = () => {
    const replies = [
      "Thanks for your message! 👋",
      "I’ll check and get back to you.",
      "Sounds great! 👍",
      "Can you explain more?",
      "I’m on it! 🚀"
    ];

    const randomReply = replies[Math.floor(Math.random() * replies.length)];

    const devMessage = {
      developerId: parseInt(id),
      sender: "developer",
      text: randomReply,
      time: formatTime(new Date())
    };

    // Add delay to simulate typing
    setTimeout(() => {
      fetch(`${"  http://localhost:3000"}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(devMessage)
      })
        .then(res => res.json())
        .then(data => {
          setMessages(prev => [...prev, data]);
          setLastMessage(data.text);
        });
    }, 1500); // 1.5 seconds delay
  };

  // Delete message
  const handleDelete = (msgId) => {
    fetch(`${"  http://localhost:3000"}/messages/${msgId}`, { method: "DELETE" })
      .then(() => {
        setMessages(messages.filter(msg => msg.id !== msgId));
      });
  };

  // Edit message
  const handleEdit = (msgId, oldText) => {
    const newText = prompt("Edit your message:", oldText);
    if (!newText || newText.trim() === "") return;

    fetch(`${"  http://localhost:3000"}/messages/${msgId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newText })
    })
      .then(res => res.json())
      .then(updatedMsg => {
        setMessages(messages.map(msg => msg.id === updatedMsg.id ? updatedMsg : msg));
        if (messages[messages.length - 1].id === updatedMsg.id) {
          setLastMessage(updatedMsg.text);
        }
      });
  };

  if (!developer) return <div className="text-white p-10">Loading...</div>;

  return (
    <div className="flex h-screen bg-black text-white">

      {/* SIDEBAR */}
      <div className="w-80 bg-black border-r border-gray-700 cursor-pointer">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold">Messages</h2>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg cursor-pointer">
            <img src={developer.avatar} className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold">{developer.name}</p>
              <p className="text-sm text-gray-400">
                {lastMessage || "No messages yet"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex flex-col flex-1 bg-black">

        {/* HEADER */}
        <div className="flex items-center gap-4 p-4 border-b border-gray-700 bg-black">
          <img src={developer.image} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-bold">{developer.name}</p>
            <p className="text-sm text-green-400">Online</p>
          </div>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 p-6 space-y-4 overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`px-4 py-2 rounded-lg relative ${msg.sender === "user" ? "bg-indigo-600" : "bg-gray-700"}`}>

                <div className="flex items-end gap-2">
                  <span>{msg.text}</span>
                  <span className="text-xs text-gray-300">{msg.time}</span>
                </div>

                {/* Edit & Delete buttons */}
                {msg.sender === "user" && (
                  <div className="absolute top-0 right-0 flex gap-1">
                    <button
                      onClick={() => handleEdit(msg.id, msg.text)}
                      className="text-xs text-gray-200 hover:text-white"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="text-xs text-red-400 hover:text-red-600"
                    >
                      🗑️
                    </button>
                  </div>
                )}

              </div>
            </div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        {/* INPUT */}
        <div className="p-4 border-t border-gray-700 bg-gray-800 flex gap-4">
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 bg-gray-700 rounded-lg px-4 py-2 outline-none"
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="bg-indigo-600 px-6 py-2 rounded-lg hover:bg-indigo-700"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}