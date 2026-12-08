import React from "react";

const Btndec = ({ onDecrement }) => {
  return (
    <div>
      <button onClick={onDecrement}>-</button>
    </div>
  );
};

export default Btndec;