import { useState } from "react";

function Input() {
  const [name, setName] = useState("");
  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />
      <p>Your name:{name}</p>
    </div>
  );
}

export default Input;
