import React from "react";

function Answer({ data }) {

  if (!data) {
    return null;
  }

  return (
    <div>

      <h2>Answer</h2>

      <p>{data.answer}</p>

      <h3>Sources</h3>

      <ul>
        {data.sources.map((source, index) => (
          <li key={index}>
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
            >
              {source.title}
            </a>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Answer;