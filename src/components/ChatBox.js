import React, { useState } from "react";
import API from "../service/api";

function ChatBox({ onAnswerReceived }) {

  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {

    if (!question) {
      alert("Please enter a question");
      return;
    }

    try {

      setLoading(true);

      const response = await API.post("/chat", {
        question,
      });

      onAnswerReceived(response.data);

    } catch (error) {

      alert("Failed to get answer");
      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  return (
    <div>

      <h2>Ask Question</h2>

      <input
        type="text"
        placeholder="Ask your question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={handleAsk}>
        {loading ? "Thinking..." : "Ask"}
      </button>

    </div>
  );
}

export default ChatBox;