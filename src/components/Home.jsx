import { useState } from "react";

function Home() {
    const [count, setCount] = useState(0)
  return ( <><h1>Hello world</h1>
  <div>
    <p className="text-6xl">{count}</p>
    <button onClick={() => {
      setCount(count + 1);
    }}
    className="px-2 py-1 bg-slate-400 rounded-lg ">
    Increment count 
    </button>
  </div>
  <div>  
    <button onClick={() => {
      setCount(count - 1);
    }}
    className="px-2 py-1 bg-slate-400 rounded-lg ">
    decrement count 
    </button>
  </div>
  </>
  );

}

export default Home;