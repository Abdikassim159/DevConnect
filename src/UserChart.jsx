import { useState, useEffect, useRef } from "react";

export default function UserChat() {
  const chatEndRef = useRef(null);

  const [developers, setDevelopers] = useState([]);
  const [selectedDev, setSelectedDev] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [lastMessage, setLastMessage] = useState("");

  const API_URL = "http://localhost:3000";

  const scrollToBottom = () =>
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });

  const formatTime = (date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    return `${hours < 10 ? "0" + hours : hours}:${
      minutes < 10 ? "0" + minutes : minutes
    }`;
  };

  // 🔥 GET ONLY DEVELOPERS USER HAS CHATTED WITH
  useEffect(() => {
    const fetchData = async () => {
      const devRes = await fetch(`${API_URL}/developers`);
      const msgRes = await fetch(`${API_URL}/messages`);

      const devs = await devRes.json();
      const msgs = await msgRes.json();

      const devIds = [...new Set(msgs.map((msg) => msg.developerId))];
      const filteredDevs = devs.filter((dev) =>
        devIds.includes(dev.id)
      );

      setDevelopers(filteredDevs);
    };

    fetchData();
  }, []);

  // 🔁 FETCH MESSAGES
  useEffect(() => {
    if (!selectedDev) return;

    const fetchMessages = () => {
      fetch(`${API_URL}/messages?developerId=${selectedDev.id}`)
        .then((res) => res.json())
        .then((data) => {
          setMessages(data);
          if (data.length > 0)
            setLastMessage(data[data.length - 1].text);
        });
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 2000);
    return () => clearInterval(interval);
  }, [selectedDev]);

  useEffect(() => scrollToBottom(), [messages]);

  // ✉️ SEND MESSAGE
  const handleSend = () => {
    if (!message.trim() || !selectedDev) return;

    const newMsg = {
      developerId: selectedDev.id,
      sender: "user",
      text: message,
      time: formatTime(new Date()),
    };

    fetch(`${API_URL}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMsg),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessages((prev) => [...prev, data]);
        setLastMessage(data.text);
        setMessage("");
      });
  };

  // ✏️ EDIT
  const handleEdit = (msgId, oldText) => {
    const newText = prompt("Edit your message:", oldText);
    if (!newText || !newText.trim()) return;

    fetch(`${API_URL}/messages/${msgId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newText }),
    })
      .then((res) => res.json())
      .then((updatedMsg) => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === updatedMsg.id ? updatedMsg : msg
          )
        );
      });
  };

  // 🗑 DELETE
  const handleDelete = (msgId) => {
    fetch(`${API_URL}/messages/${msgId}`, {
      method: "DELETE",
    }).then(() =>
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== msgId)
      )
    );
  };

  return (
    <div className="flex h-screen bg-black text-white">

      {/* SIDEBAR */}
      <div className="w-80 bg-gradient-to-b from-gray-900 to-black border-r border-gray-800 shadow-xl">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-xl font-bold">Chats</h2>
        </div>

        <div className="p-4 space-y-3">
          {developers.length > 0 ? (
            developers.map((dev) => (
              <div
                key={dev.id}
                onClick={() => setSelectedDev(dev)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${
                  selectedDev?.id === dev.id
                    ? "bg-indigo-600/20 border border-indigo-500"
                    : "hover:bg-gray-800"
                }`}
              >
                <div className="relative">
                  <img
                    src={dev.avatar}
                    alt={dev.name}
                    className="w-12 h-12 rounded-full border-2 border-indigo-500"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-brown-500 rounded-full border-2 border-black"></span>
                </div>

                <div>
                  <p className="font-semibold">{dev.name}</p>
                  <p className="text-xs text-gray-400 truncate w-40">
                    {lastMessage || "Start conversation..."}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center mt-10">
              No chats yet
            </p>
          )}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex flex-col flex-1 bg-gradient-to-b from-gray-900 to-black">

        {selectedDev ? (
          <>
            {/* HEADER */}
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <img
                  src={selectedDev.image}
                  alt={selectedDev.name}
                  className="w-12 h-12 rounded-full border-2 border-indigo-500"
                />
                <div>
                  <p className="font-bold text-lg">
                    {selectedDev.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    Offline
                  </p>
                </div>
              </div>
            </div>

            {/* MESSAGES */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`px-4 py-3 rounded-2xl max-w-xs shadow relative ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-indigo-500 to-purple-600"
                        : "bg-gray-800"
                    }`}
                  >
                    <div className="flex items-end gap-2">
                      <span>{msg.text}</span>
                      <span className="text-[10px] text-gray-300">
                        {msg.time}
                      </span>
                    </div>

                    {msg.sender === "user" && (
                      <div className="absolute top-1 right-2 flex gap-1">
                        <button
                          onClick={() =>
                            handleEdit(msg.id, msg.text)
                          }
                          className="text-xs text-white/70 hover:text-white"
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
            <div className="p-4 border-t border-gray-800 flex gap-3">
              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSend()
                }
                className="flex-1 bg-gray-800 rounded-full px-5 py-3 outline-none placeholder-gray-400 focus:ring-2 focus:ring-indigo-500"
              />

              <button
                onClick={handleSend}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
              >
                🚀
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-lg">
            Select a developer to start chatting
          </div>
        )}
      </div>
    </div>
  );
}