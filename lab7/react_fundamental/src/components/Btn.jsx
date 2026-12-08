import React from "react";

const Btn = ({ onIncrement }) => {
  return (
    <div>
      <button onClick={onIncrement}>+</button>
    </div>
  );
};

export default Btn;