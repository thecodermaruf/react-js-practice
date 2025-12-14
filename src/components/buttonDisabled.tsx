import { useState } from "react";

function ButtonDisabled() {
  const [disabled, setDisaled] = useState(false);
  return (
    <button
      disabled={disabled}
      onClick={() => setDisaled(true)}
      className="text-white"
    >
      Click once
    </button>
  );
}

export default ButtonDisabled;
