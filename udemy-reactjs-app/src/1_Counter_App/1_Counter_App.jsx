import React, { useState } from "react";

const P1_Counter_App=()=>{

    const [number, setNumber] = useState(0);  // Using useState Hook

    const handleAddNo=()=>{
        setNumber(number + 100);
    }

    const handleSubstractNo=()=>{
        setNumber(number - 100);
    }

    return(
        <div className="OuterContainer">
                <h3>Project 1 - Counter App</h3>
                <div className="container">
                    <ul>
                        <li><button onClick={handleAddNo}>Add</button></li>
                        <li>{number}</li>
                        <li><button onClick={handleSubstractNo}>Substract</button></li>
                    </ul>
                </div>
        </div>
    )
}

export default P1_Counter_App;
