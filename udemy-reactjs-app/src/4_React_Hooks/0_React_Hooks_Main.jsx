import React from "react";
import P1_useState_Hook from "./1_useState_Hook";
import P2_useEffect_Hook from "./2_0_useEffect_Hook";
import P2_1_useEffect_Hook from "./2_1_useEffect_Hook";
import P2_2_useEffect_Hook from "./2_2_useEffect_Hook";

const P4_React_Hooks_Main = () => {
  return (
    <div className="OuterContainer">
      <div className="cards">
        <h3 className="title">Project 4 - React_Hooks_Main</h3>
        <P1_useState_Hook />
        {/* <P2_useEffect_Hook /> */}
        {/* <P2_1_useEffect_Hook /> */}
        <P2_2_useEffect_Hook />
      </div>
    </div>
  );
};

export default P4_React_Hooks_Main;
