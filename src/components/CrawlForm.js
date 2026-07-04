import React, { useState } from "react";
import API from "../service/api";

function CrawlForm({ onCrawlSuccess }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCrawl = async () => {
    if (!url) {
      alert("Please enter a website URL");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/crawl", {
        url,
      });

      alert(response.data.message);

      onCrawlSuccess();

    } catch (error) {
      alert("Failed to crawl website");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Crawl Website</h2>

      <input
        type="text"
        placeholder="Enter Website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={handleCrawl}>
        {loading ? "Crawling..." : "Crawl Website"}
      </button>
    </div>
  );
}

export default CrawlForm;