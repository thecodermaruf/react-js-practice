import { useState } from "react";

function CheckboxControl() {
  const [agree, setAgree] = useState(false);
  return (
    <div>
      <input type="checkbox" placeholder="." onClick={() => setAgree(!agree)} />
      <p>{agree ? "Agreed" : "Not agreed"}</p>
    </div>
  );
}

export default CheckboxControl;
