import { useState } from "react";

function Count() {
  const [count, setCount] = useState(0);
  return (
    <div className="w-full">
      <p className="bg-white p-2 items-center">Count:{count}</p>
      <button className="text-white m-auto" onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Count;
