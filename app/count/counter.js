'use client';

import {useState} from "react";

export default function Counter({step, color}) {
  const [count, setCount] = useState(0);

  function handleClick() {
    const newCount = count + step;

    if (newCount > 10) {
      setCount(0);
    } else {
      setCount(newCount);

    }
} 


  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick} style={{backgroundColor: color}} >Add {step}</button>
    </div> 

  );



}
