import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [botTyping, setBotTyping] = useState(false);
  const [alertIssue, setAlertIssue] = useState(false);
  const [alertMaintenance, setAlertMaintenance] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    document.title = "Vehicle Assistant";

    // Simulate conditions (replace with your actual data)
    const hasIssue = Math.random() > 0.5; // e.g. true when sensors detect an issue
    const needsMaintenance = Math.random() > 0.5; // e.g. true when service due

    setTimeout(() => {
      setAlertIssue(hasIssue);
      setAlertMaintenance(needsMaintenance);
    }, 1000);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, botTyping]);

  const openChat = (type) => {
    setAlertIssue(false);
    setAlertMaintenance(false);
    setChatOpen(true);

    if (type === "issue") {
      setMessages([
        { text: "⚠️ Hi there! I’ve detected an issue with your brakes.", sender: "bot" },
        { text: "Would you like me to help you schedule a service?", sender: "bot", showYesNo: true },
      ]);
    } else if (type === "maintenance") {
      setMessages([
        { text: "🧾 Hey! It’s time for your yearly maintenance.", sender: "bot" },
        { text: "Shall I schedule an appointment for you?", sender: "bot", showYesNo: true },
      ]);
    }
  };

  const addUserMessage = (text) => {
    setMessages((prev) => [...prev, { text, sender: "user" }]);
  };

  const botRespond = (text, type = null) => {
    setBotTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text, sender: "bot", showHelp: type === "help" },
      ]);
      setBotTyping(false);
    }, 800);
  };

  const handleYes = () => {
    addUserMessage("✅ Yes, please schedule it.");
    botRespond(
      "Great! You can either call our helpline or find the nearest service center 👇",
      "help"
    );
    hideYesNo();
  };

  const handleNo = () => {
    addUserMessage("❌ No, I’ll do it later.");
    botRespond("Alright, make sure to keep your vehicle in good condition 🚗");
    hideYesNo();
  };

  const hideYesNo = () => {
    setMessages((prev) =>
      prev.map((msg) => ({ ...msg, showYesNo: false }))
    );
  };

  const handleCall = () => window.open("tel:+911234567890");
  const handleLocation = () =>
    window.open("https://www.google.com/maps/search/car+repair+center+near+me", "_blank");

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const userMessage = inputText.trim();
    addUserMessage(userMessage);
    setInputText("");
    botRespond(getBotReply(userMessage));
  };

  const getBotReply = (msg) => {
    msg = msg.toLowerCase();
    if (msg.includes("hi") || msg.includes("hello")) return "Hey there 👋 How can I assist you today?";
    if (msg.includes("thanks")) return "You’re welcome! 😊";
    if (msg.includes("help")) return "Sure! You can call or find a service center below 👇";
    return "Got it! I'll note that for future monitoring. 🔧";
  };

  return (
    <div className="app-container">
      {/* Multiple Alerts */}
      <div className="alert-stack">
        {alertIssue && (
          <div className="alert-popup alert-red" onClick={() => openChat("issue")}>
            ⚠️ “Hey! I’ve detected an issue with your brakes. They might need inspection soon.”
          </div>
        )}
        {alertMaintenance && (
          <div className="alert-popup alert-blue" onClick={() => openChat("maintenance")}>
            🧾 “Hey! It’s time for your yearly maintenance. Shall I schedule an appointment for you?”
          </div>
        )}
      </div>

      {/* Chatbox */}
      {chatOpen && (
        <div className="chat-box centered">
          <div className="chat-header">
            Vehicle Assistant 🤖
            <button className="close-btn" onClick={() => setChatOpen(false)}>✕</button>
          </div>

          <div className="chat-body">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <div className="bubble">{msg.text}</div>

                {msg.showYesNo && (
                  <div className="quick-replies colorful">
                    <button onClick={handleYes}>✅ Yes</button>
                    <button onClick={handleNo}>❌ No</button>
                  </div>
                )}

                {msg.showHelp && (
                  <div className="quick-replies colorful">
                    <button onClick={handleCall}>📞 Call Helpline</button>
                    <button onClick={handleLocation}>📍 Find Center</button>
                  </div>
                )}
              </div>
            ))}
            {botTyping && <div className="typing">🤖 Assistant is typing...</div>}
            <div ref={chatEndRef} />
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Type a message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

