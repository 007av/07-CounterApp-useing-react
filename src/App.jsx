import { useState } from "react";
import "./App.css";

function App() {

  let [Counter, setCounter] = useState(0)

  // let counter = 0
 
  function addValue(){
    console.log("Clicked... "+ Counter)
    setCounter(Counter + 1)
    
  }
  function deleteValue(){
    console.log("Clicked... "+ Counter)
    if(Counter > 0){
      setCounter(Counter - 1)
    }
  
    

  }
  return (
    <>
      <div className="counterapp">
        <h2>Counter Application</h2>
        <h3>Counter Value : {Counter}</h3>

        <div className="btn">
          <button onClick={
             addValue
          } className="Increse">Add Value</button>
          <br />
          <button onClick={deleteValue} className="Decrese">Remove Value</button>
        </div>

      </div>
    </>
  );
}

export default App;
