import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex gap-1 m-8">
      <button
        onClick={() => setCount(count - 1)}
        className="text-white text-2xl"
      >
        -
      </button>
      <span className="text-2xl p-5">{count}</span>
      <button
        onClick={() => setCount(count + 1)}
        className="text-white text-2xl"
      >
        +
      </button>
    </div>
  );
}

export default Counter;
