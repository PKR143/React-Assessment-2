import React, { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />

      <p style={{ marginTop: "20px", fontWeight: "bold" }}>
        Uppercase: {query.toUpperCase()}
      </p>
    </div>
  );
};

