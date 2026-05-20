import { useState } from "react";
import "./App.css";

// Date & Time
let today = new Date().toLocaleDateString();
let timenow = new Date().toLocaleTimeString();

// Random titles
const title = ["My React App", "Welcome Back", "UwU"];

// Random title function
function titleRandom() {
  const randomIndex = Math.floor(Math.random() * title.length);
  return title[randomIndex];
}

// Header Component
function Header() {
  const name = "Pika";
  const check = false;

  const items = ["Item 1", "Item 2", "Item 3"];

  return (
    <>
      <h1 style={{ color: "red", fontSize: "40px" }}>{titleRandom()}</h1>

      <p>Simple React</p>

      <p>Created by {name}</p>

      <p>
        Today is {today} | Now is {timenow}
      </p>

      <h2>{2 + 3}</h2>

      <p>{check ? "Welcome back!" : "Please login"}</p>

      <img
        src="/src/assets/fabio-fistarol-h_EHvGqt9dQ-unsplash.jpg"
        alt="Ocean"
        width="300px"
      />

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
}

function Button() {
  const [follow, setFollow] = useState(0);

  function handleFollow() {
    setFollow(!follow);
  }

  return (
    <>
      <button onClick={handleFollow}>
        {follow ? "Following" : "Follow me"}
      </button>
    </>
  );
}

function Count() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}> Increase</button>
      <button onClick={() => setCount(count - 1)}> Decrease</button>
    </div>
  );
}

// Main App
function App() {
  return (
    <>
      <Header />
      <Button />
      <Count />
    </>
  );
}

export default App;
