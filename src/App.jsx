import { useEffect, useState } from "react";

import TheFooter from "./components/TheFooter/TheFooter";
import TheHeader from "./components/TheHeader/TheHeader";

import "./App.css";

const headerLinks = [
  { title: "Home", path: "/" },
  { title: "Shop", path: "/shop" },
  { title: "On Sale", path: "/on-sale" },
  { title: "New Arrivals", path: "/new-arrivals" },
  { title: "Brands", path: "/brands" },
  { title: "White Friday", path: "/white-friday" },
];
function App() {
  // 1- useState Hook
  const [counter, setCounter] = useState(0);
  const [showHeader, setShowHeader] = useState(true);
  console.log("🚀 ~ App ~ showHeader:", showHeader);
  let notState = 0;

  const handleCounterButton = (type, value = 0) => {
    if (type === "increase") {
      setCounter((preValue) => preValue + value);
    } else if (type === "decrease") {
      setCounter((preValue) => preValue - value);
    } else if (type === "reset") {
      setCounter(0);
    }
  };
  console.log("BEFORE useEffect inside App");

  // fire everytime when change in state
  useEffect(() => {
    console.log("useEffect inside App EVERYTIME");
  });

  // fire once when component App Mounted 'Created'
  useEffect(() => {
    console.log("useEffect inside App ONCE");
  }, []);

  // fire everytime counter changed
  useEffect(() => {
    console.log("useEffect inside App track var counter");
  }, [counter]);

  console.log("After useEffect inside App");
  return (
    <div className="app">
      <h1>Shanab React Header</h1>
      <button onClick={() => setShowHeader((prev) => !prev)}>
        Toggle Shanab React Header
      </button>

      {showHeader && <TheHeader headerLinks={headerLinks} />}

      <section>
        <h2>Shanab React</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae
          tenetur maiores repellat doloribus ex dignissimos, enim explicabo
          officiis recusandae itaque aliquam veritatis esse, fuga aliquid qui
          soluta? Neque, incidunt architecto.
        </p>
      </section>

      <section>
        <h2>Counter</h2>
        <p>{notState}</p>
        <p>{counter}</p>
        <div className="buttons-wrapper">
          <button onClick={() => handleCounterButton("increase", 5)}>
            increase
          </button>
          <button onClick={() => handleCounterButton("decrease", 5)}>
            decrease
          </button>
          <button onClick={() => handleCounterButton("reset")}>reset</button>
          <button
            onClick={() => {
              notState += 1;
              console.log(notState);
            }}
          >
            Increase Not State
          </button>
        </div>
      </section>
      <TheFooter />
    </div>
  );
}

export default App;
