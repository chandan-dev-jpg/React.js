
import { useState } from "react";
import "./App.css";

function App() {

  const [counter, setCounter] = useState(15);

  const addValue = () => {
    if(counter<=20)
    {
      setCounter(counter + 1);
    }else{
      console.log("not allowed ");
     
    }
  };

  const removeValue = () => {
    if(counter>0)
    {

      setCounter(counter - 1);
    }else
    {
      console.log(" Not Allowed");
    }
  };

  return (
    <>
      <h1>Hello Guys</h1>

      <h2>Counter Value: {counter}</h2>
{counter < 0 && <h3>Warning! value is less than zero</h3>}
{counter >=20 && <h3>Warning! value is less than zero</h3>}
      <button onClick={addValue}>Add Value</button>
      <br /><br />

      <button onClick={removeValue}>Remove Value</button>
    </>
  );
}

export default App;
