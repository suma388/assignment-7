import React, { useState } from "react";
const Defult = ({ story }) => {
  const [isTrue, SetIstrue] = useState(true);
  if (!isTrue) {
    SetIstrue(false);
  }
  return (
    <div>
      <div className={`defult-text ${isTrue ? "hidden" : "block"}`}>
        {" "}
        <h2 className="text-2xl font-medium mb-3.5">No Favorite yet</h2>
        <p className="text-lg">
          Click the heart icon on any item to add it to your favorites
        </p>
      </div>
    </div>
  );
};

export default Defult;
