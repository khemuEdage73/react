import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [decCount, setDecCount] = useState(0);
  let incCounter = () => {
    // setCount(count + 1);
    setCount((prev) => prev + 1);
  };

  let decCounter = () => {
    setDecCount(decCount - 1);
    // setDecCount((prev) => prev - 1);
  };

  return (
    <div>
      <div>
        <p>Count: {count}</p>
        <button onClick={incCounter}>Counter++</button>
      </div>
      <div>
        <p>Count: {decCount}</p>
        <button onClick={decCounter}>Counter--</button>
      </div>
    </div>
  );
}

export default Counter;
