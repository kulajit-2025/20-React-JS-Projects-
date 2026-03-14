// Go to Google -->> RestCountries.api
import React, { useState, useEffect } from "react";

const P2_0_useEffect_Hook = () => {
  // Declare useState Hook here
  const [countries, setCountries] = useState([]);

  const [text, setText] = useState(""); // ("Ajit Kulkarni");

  async function getCountries() {
    const res = await fetch("https://restcountries.com/v3.1/all");
    const data = await res.json();
    setCountries(data);
    //const FilteredCountries = data.filter(con => con.startsWith("I"));
    //setCountries(FilteredCountries);
    //
    //console.log(data);
  }
  // OnChange ~ Filter list of Countries
  const handleCountryFilter = (e) => {
    setText(e.target.value);
    getCountries();
    // const FilteredCountries = countries.filter(con=>con.startsWith('J'));
    // const FilteredFlowers = flowers.filter(flw=>flw.startsWith('J'));
    // setCountries(FilteredCountries);
  };

  // To clear Text
  const handleClearList = () => {
    setText("");
  };

  useEffect(() => {
    // document.title = "This is the Effect Hook.";
    getCountries();
  }, []);

  return (
    <div className="AnotherContainer">
      <label className="todo-label">
        2.0 useEffect Hook - Get Country List
      </label>
      <div>
        <div>
          <input
            type="text"
            name="myText"
            id="myText"
            placeholder="Enter some text here"
            required
            value={text}
            onChange={handleCountryFilter}
          ></input>
          {/* onChange={(e) => setText(e.target.value)} */}
          <button onClick={handleClearList}>Clear Text</button>
          <p>{text}</p>
        </div>
        {countries.map((country) => (
          <article key={country.name.common}>
            <h2>
              {country.name.common} - {country.name.official}
            </h2>
          </article>
        ))}
      </div>
    </div>
  );
};

export default P2_0_useEffect_Hook;
