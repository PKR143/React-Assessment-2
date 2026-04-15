import React, { useRef, useEffect } from "react";

export default function AutoFocusForm(){
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus(); // focus when component mounts
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Signup Form</h2>

      <form>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter your name"
          style={{ padding: "8px", marginBottom: "10px" }}
        />

        <br />

        <input
          type="email"
          placeholder="Enter your email"
          style={{ padding: "8px" }}
        />
      </form>
    </div>
  )
}