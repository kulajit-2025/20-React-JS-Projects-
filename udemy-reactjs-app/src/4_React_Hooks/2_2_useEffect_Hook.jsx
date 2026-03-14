// Go to Google -->> RestCountries.api
import React, { useState, useEffect } from "react";

const P2_2_useEffect_Hook = () => {
  const [seconds, setSeconds] = useState(60);

  const handleStartTimer = () => {
    setSeconds(60);
  };

  useEffect(() => {
    // document.title = "This is the Effect Hook.";
    if (seconds < 0) {
      setSeconds(60);
    }

    const timeout = setTimeout(() => {
      setSeconds(seconds - 1);
    }, 1000);
    return () => clearTimeout(timeout); // Clean=up operation after changing the URL.
  });

  return (
    <div className="AnotherContainer">
      <label className="todo-label">2.2 useEffect Hook - Timer</label>
      <div>
        {seconds} <button onClick={handleStartTimer}>Restart Timer</button>
      </div>
    </div>
  );
};

export default P2_2_useEffect_Hook;
