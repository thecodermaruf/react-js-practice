import { useState } from "react";

function Show() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(!show)} className="text-white m-4">
        Toggle
      </button>
      {show && <p>Hello World</p>}
    </div>
  );
}

export default Show;
