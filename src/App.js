import React, {useState} from "react";
import Clock from "./Clock";

function App() {
  const [showClock, setShowClock] = useState(true); // create a piece of state in App component called showClock, along with its updater function, of course, with the initial value of true.
  return (
    <div className="App">
      { showClock && <Clock /> }
      <button className="clock-toggle" onClick={() => setShowClock(!showClock)}>
        {showClock ? "Hide Clock" : "Show clock"}
      </button> 
    </div>
  );
}

export default App;
