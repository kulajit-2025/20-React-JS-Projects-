// Go to Google -->> RestCountries.api
import React, { useState, useEffect } from "react";

const P2_1_useEffect_Hook = () => {
  const [countries, setCountries] = useState([]);

  async function getCountries() {
    const res = await fetch("https://restcountries.com/v3.1/all");
    const data = await res.json();
    setCountries(data);
    //console.log(data);
  }

  useEffect(() => {
    // document.title = "This is the Effect Hook.";
    // getCountries();
  }, []);

  return (
    <div className="AnotherContainer">
      <label className="todo-label">
        2.1 useEffect Hook - Get Country List on Button Click
      </label>
      <div>
        {countries.map((country) => (
          <article key={country.name.common}>
            <h2>
              {country.name.common} - {country.name.official}
            </h2>
          </article>
        ))}
        <button onClick={getCountries}>Fetch Countries</button>
      </div>
    </div>
  );
};

export default P2_1_useEffect_Hook;
