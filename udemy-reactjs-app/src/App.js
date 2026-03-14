import logo from "./logo.svg";
import "./App.css";

import P1_Counter_App from "./1_Counter_App/1_Counter_App";
import P2_List_App from "./2_List_App/2_List_App";
import P3_ToDo_List_App from "./3_ToDo_List_App/1_ToDo_List_App";
import P4_React_Hooks_Main from "./4_React_Hooks/0_React_Hooks_Main";

function App() {
  return (
    <div className="App">
      <P1_Counter_App />

      <P2_List_App />

      <P3_ToDo_List_App />

      <P4_React_Hooks_Main />
    </div>
  );
}

export default App;
