import React from "react";
import { useState } from "react";

const App = () => {
  // const [count, setcount] = useState(0);
  // const [showPass, setshowPass] = useState(false)
  const [IsLiked, setIsLiked] = useState(false)
  return (
    <>
    {/* Counter App */}
      {/* <div className="">
        <div>
          <h1>Increment :{count} </h1>
          <button onClick={() => setcount(count + 1)}>+</button>
        </div>
      </div> */}

{/* Show/Hide Password */}
      {/* <div>
        <input type={showPass ? "text" : "password"} placeholder="Password" />
        <button onClick={()=>setshowPass(!showPass)}>{showPass ? "Show" :"Hide"}</button>
      </div> */}

{/* Like/Unlike Button */}
      {/* <div>
<h2>Like Button</h2>
<button onClick={()=>setIsLiked(!IsLiked)}>{IsLiked ? "IsLiked" : "Not Liked"}</button>
      </div> */}

      {/* Toggle Dark / Light Mode  */}
    </>
  );
};

export default App;
