import React, { useState } from "react";

export default function SecretMessage(){
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        Show Secret Message
      </label>

      {isChecked && (
        <p style={{ marginTop: "20px", color: "green" }}>
             This is a secret message!
        </p>
      )}
    </div>
  )
}