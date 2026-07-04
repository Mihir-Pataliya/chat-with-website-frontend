import React, { useState } from "react";
import "./App.css";

import CrawlForm from "./components/CrawlForm";
import ChatBox from "./components/ChatBox";
import Answer from "./components/Answer";

function App() {

  const [websiteReady, setWebsiteReady] = useState(false);
  const [answerData, setAnswerData] = useState(null);

  const handleCrawlSuccess = () => {
    setWebsiteReady(true);
    setAnswerData(null);
  };

  const handleAnswerReceived = (data) => {
    setAnswerData(data);
  };

  return (
    <div className="container">

      <h1>Chat With Website</h1>

      <CrawlForm onCrawlSuccess={handleCrawlSuccess} />

      <hr />

      {websiteReady && (
        <>
          <ChatBox onAnswerReceived={handleAnswerReceived} />

          <hr />

          <Answer data={answerData} />
        </>
      )}

    </div>
  );
}

export default App;