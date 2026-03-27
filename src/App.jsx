// ========================= App.jsx =========================
import React, { useState, useRef } from "react";
import "./App.css";

function Card({ children }) {
  return <div className="card">{children}</div>;
}

function Profile({ name, role }) {
  return (
    <div className="profile">
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

export default function App() {
  const [controlledText, setControlledText] = useState("");
  const [items, setItems] = useState([
    "Laptop",
    "Phone",
    "Headphones",
    "Keyboard",
    "Mouse",
  ]);
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const inputRef = useRef();

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(controlledText.toLowerCase())
  );

  const addItem = () => {
    if (controlledText.trim() !== "") {
      setItems([...items, controlledText]);
      setControlledText("");
    }
  };

  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  const showUncontrolledValue = () => {
    alert("Uncontrolled Input: " + inputRef.current.value);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1 className="title">Interactive React UI Demo</h1>

      <button className="btn purple" onClick={() => setDarkMode(!darkMode)}>
        Toggle Theme
      </button>

      <Card>
        <Profile name="Student Profile" role="React Learner" />
      </Card>

      <Card>
        <h3>Interactive Counter</h3>
        <p className="counter">Count: {count}</p>
        <button className="btn green" onClick={() => setCount(count + 1)}>
          +
        </button>
        <button className="btn red" onClick={() => setCount(count - 1)}>
          -
        </button>
        <button className="btn blue" onClick={() => setCount(0)}>
          Reset
        </button>
      </Card>

      <Card>
        <h3>Controlled Input (Add & Search Items)</h3>
        <input
          type="text"
          value={controlledText}
          onChange={(e) => setControlledText(e.target.value)}
          placeholder="Enter product name..."
        />
        <button className="btn green" onClick={addItem}>
          Add Item
        </button>

        <ul>
          {filteredItems.map((item, index) => (
            <li key={index} className="listItem">
              {item}
              <button
                className="btn small red"
                onClick={() => removeItem(index)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3>Uncontrolled Input</h3>
        <input
          type="text"
          ref={inputRef}
          placeholder="Type something..."
        />
        <button className="btn blue" onClick={showUncontrolledValue}>
          Show Value
        </button>
      </Card>
    </div>
  );
}