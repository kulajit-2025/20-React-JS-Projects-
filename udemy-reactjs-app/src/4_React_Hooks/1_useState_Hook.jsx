import React, { useState } from "react";

const P1_useState_Hook = () => {
  // Declare useState Hook here
  const [people, setPeople] = useState("");
  const [text, setText] = useState(""); // ("Ajit Kulkarni");

  console.log(typeof people);
  console.log(text);

  // To clear Text
  const handleClearList = () => {
    setText("");
  };

  return (
    <div className="container">
      <label className="todo-label">1 useState Hook</label>
      <div>
        <input
          type="text"
          name="myText"
          id="myText"
          placeholder="Enter some text here"
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></input>
        <button onClick={handleClearList}>Clear Text</button>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default P1_useState_Hook;
