import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const numbers = [1, 2, 3, 4, 5];
  console.log(count);
  return (
    <>
      <h1>hi</h1>
      <button
        onClick={() => {
          console.log("clicked", count);
          setCount(count + 1);
        }}
      >
        click me {count}
      </button>
      <h1>{count}</h1>
      {numbers.map((number) => {
        return <h1>{number}</h1>;
      })}
    </>
  );
}

export default App;
