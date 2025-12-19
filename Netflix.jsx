// src/component/Netflix.jsx

import React from "react";
import seriesData from "./seriesData";

const Netflix = () => {
  return (
    <ul style={{ listStyleType: "none", padding: 0 }}>
      {seriesData.map(({ id, name, rating, cast, genre, img_url, watch_url }) => (
        <li
          key={id}
          style={{
            marginBottom: "30px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            display: "flex",
            gap: "20px",
            backgroundColor: "#f9f9f9"
          }}
        >
          <div>
            <img
              src={img_url}
              height="300px"
              width="400px"
              alt={name}
              style={{ borderRadius: "8px", objectFit: "cover" }}
            />
          </div>
          <div>
            <h2>Name: {name}</h2>
            <h3>Rating: {rating}</h3>
            <h4>Cast: {cast}</h4>
            <h5>Genre: {genre}</h5>
            <a
              href={watch_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button
                style={{
                  backgroundColor: "blue",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginTop: "10px"
                }}
              >
                Watch Now
              </button>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Netflix;
